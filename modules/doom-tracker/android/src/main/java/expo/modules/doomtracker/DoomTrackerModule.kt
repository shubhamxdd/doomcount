package expo.modules.doomtracker

import android.accessibilityservice.AccessibilityServiceInfo
import android.content.ComponentName
import android.view.accessibility.AccessibilityManager
import expo.modules.kotlin.functions.Queues
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

class DoomTrackerModule : Module() {
  override fun definition() = ModuleDefinition {
    Name("DoomTracker")

    AsyncFunction("controlProbe") { action: String ->
      DoomAccessibilityService.command(action)
    }.runOnQueue(Queues.MAIN)

    AsyncFunction("getStatus") {
      val context = checkNotNull(appContext.reactContext)
      val manager = checkNotNull(context.getSystemService(AccessibilityManager::class.java))
      val service = ComponentName(context, DoomAccessibilityService::class.java)
      val enabled = manager
        .getEnabledAccessibilityServiceList(AccessibilityServiceInfo.FEEDBACK_ALL_MASK)
        .any { ComponentName.unflattenFromString(it.id) == service }

      mapOf(
        "enabled" to enabled,
        "probe" to DoomAccessibilityService.snapshot(),
        "connected" to (enabled && DoomAccessibilityService.connected)
      )
    }.runOnQueue(Queues.MAIN)
  }
}
