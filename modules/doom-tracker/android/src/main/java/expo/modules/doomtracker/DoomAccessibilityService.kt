package expo.modules.doomtracker

import android.accessibilityservice.AccessibilityService
import android.content.Intent
import android.view.accessibility.AccessibilityEvent

class DoomAccessibilityService : AccessibilityService() {
  companion object {
    @Volatile
    var connected = false
      private set
  }

  override fun onServiceConnected() {
    super.onServiceConnected()
    connected = true
  }

  override fun onUnbind(intent: Intent): Boolean {
    connected = false
    return super.onUnbind(intent)
  }

  override fun onDestroy() {
    connected = false
    super.onDestroy()
  }

  override fun onAccessibilityEvent(event: AccessibilityEvent?) = Unit
  override fun onInterrupt() = Unit
}
