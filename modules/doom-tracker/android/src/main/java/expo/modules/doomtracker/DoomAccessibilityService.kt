package expo.modules.doomtracker

import android.accessibilityservice.AccessibilityService
import android.app.KeyguardManager
import android.content.Intent
import android.os.Handler
import android.os.Looper
import android.os.PowerManager
import android.os.SystemClock
import android.view.accessibility.AccessibilityEvent
import expo.modules.doomtracker.ViewerProbe.Surface

class DoomAccessibilityService : AccessibilityService() {
  companion object {
    private const val LIMIT_MS = 300_000L
    private const val INTERVAL_MS = 125L
    private var current: DoomAccessibilityService? = null
    private var probe = ViewerProbe()
    val connected get() = current != null

    fun command(action: String) {
      when (action) {
        "start" -> checkNotNull(current).startProbe()
        "stop" -> current?.stopProbe()
        "reset" -> probe = ViewerProbe()
        else -> error("Unknown diagnostic action")
      }
    }

    fun snapshot(): Map<String, Any> = probe.stats() + mapOf("running" to (current?.running == true))
  }

  private val handler = Handler(Looper.getMainLooper())
  private var deadline = 0L
  private val running get() = deadline != 0L
  private var lastRead = 0L
  private var unknownRetries = 0
  private var scheduled = false
  private val tick = Runnable {
    scheduled = false
    sample()
  }
  private val timeout = Runnable { stopProbe() }

  private fun subscribe(enabled: Boolean) {
    val info = checkNotNull(serviceInfo)
    info.packageNames = arrayOf(InstagramDetector.PACKAGE)
    info.eventTypes = if (enabled) {
      AccessibilityEvent.TYPE_VIEW_SCROLLED or AccessibilityEvent.TYPE_WINDOW_STATE_CHANGED or
        AccessibilityEvent.TYPE_WINDOW_CONTENT_CHANGED or AccessibilityEvent.TYPE_VIEW_SELECTED
    } else 0
    serviceInfo = info
  }

  private fun startProbe() {
    if (running) return
    subscribe(true)
    probe = ViewerProbe()
    deadline = SystemClock.elapsedRealtime() + LIMIT_MS
    handler.postDelayed(timeout, LIMIT_MS)
  }

  private fun stopProbe() {
    if (!running) return
    deadline = 0L
    handler.removeCallbacksAndMessages(null)
    scheduled = false
    unknownRetries = 0
    probe.sample(Surface.OUTSIDE, SystemClock.elapsedRealtime())
    runCatching { subscribe(false) }
  }

  override fun onServiceConnected() {
    super.onServiceConnected()
    current = this
  }

  private fun disconnect() {
    stopProbe()
    if (current === this) current = null
  }

  override fun onUnbind(intent: Intent): Boolean {
    disconnect()
    return super.onUnbind(intent)
  }

  override fun onDestroy() {
    disconnect()
    super.onDestroy()
  }

  override fun onAccessibilityEvent(event: AccessibilityEvent?) {
    if (!running || event == null || event.packageName?.toString() != InstagramDetector.PACKAGE) return
    val now = SystemClock.elapsedRealtime()
    if (now >= deadline) return stopProbe()
    if (event.eventType == AccessibilityEvent.TYPE_VIEW_SCROLLED) {
      val pager = runCatching {
        val source = event.source
        try { InstagramDetector.isPager(source) } finally { source?.recycle() }
      }.getOrDefault(false)
      val index = event.fromIndex.takeIf { it >= 0 && it < event.itemCount && event.itemCount > 1 }
      probe.scroll(pager, index, now)
    }
    // Coalesce content churn. A silent viewer still needs a delayed visibility check.
    if (!scheduled) {
      scheduled = true
      handler.postDelayed(tick, (lastRead + INTERVAL_MS - now).coerceAtLeast(0L))
    }
  }

  private fun sample() {
    if (!running) return
    val now = SystemClock.elapsedRealtime()
    if (now >= deadline) return stopProbe()
    // A delayed callback after sleep cannot prove uninterrupted visibility.
    if (now - lastRead > ViewerProbe.QUALIFY_MS && probe.surface == Surface.VIEWER) {
      probe.sample(Surface.UNKNOWN, now)
    }
    lastRead = now
    val reading = runCatching {
      if (getSystemService(PowerManager::class.java)?.isInteractive != true ||
        getSystemService(KeyguardManager::class.java)?.isKeyguardLocked != false) {
        return@runCatching InstagramDetector.Reading(Surface.OUTSIDE)
      }
      val root = rootInActiveWindow ?: return@runCatching InstagramDetector.Reading(Surface.UNKNOWN)
      try { InstagramDetector.inspect(root) } finally { root.recycle() }
    }.getOrElse { InstagramDetector.Reading(Surface.UNKNOWN) }
    probe.sample(reading.surface, now, reading.markers)
    if (reading.surface == Surface.VIEWER || reading.surface == Surface.COMMENTS ||
      (reading.surface == Surface.UNKNOWN && unknownRetries++ < 3)) {
      scheduled = true
      handler.postDelayed(tick, INTERVAL_MS)
    }
    if (reading.surface != Surface.UNKNOWN) unknownRetries = 0
  }

  override fun onInterrupt() {
    if (running) probe.sample(Surface.UNKNOWN, SystemClock.elapsedRealtime())
  }
}
