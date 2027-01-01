package expo.modules.doomtracker

import android.graphics.Rect
import android.view.accessibility.AccessibilityNodeInfo
import expo.modules.doomtracker.ViewerProbe.Surface

internal object InstagramDetector {
  const val PACKAGE = "com.instagram.android"
  private const val PAGER = "$PACKAGE:id/clips_viewer_view_pager"
  private const val CONTAINER = "$PACKAGE:id/clips_viewer_container"
  private const val VIDEO = "$PACKAGE:id/clips_video_container"

  // Candidate IDs only. Record which fixed rules match, never arbitrary node data.
  private val commentIds = listOf("layout_comment_thread", "comment_composer_edittext", "comments_recycler_view")
  private val chatIds = listOf("direct_thread_recycler_view", "row_thread_composer_edittext")

  data class Reading(val surface: Surface, val markers: Int = 0)

  fun inspect(root: AccessibilityNodeInfo): Reading {
    if (root.packageName?.toString() != PACKAGE) return Reading(Surface.OUTSIDE)
    val window = Rect().also { root.getBoundsInScreen(it) }
    if (window.isEmpty) return Reading(Surface.UNKNOWN)
    fun visible(id: String, large: Boolean = false): Boolean {
      val nodes = root.findAccessibilityNodeInfosByViewId(id)
      try {
        return nodes.any { node ->
          val bounds = Rect().also { node.getBoundsInScreen(it) }
          node.isVisibleToUser && bounds.intersect(window) &&
            (!large || (bounds.width() >= window.width() * 0.75 &&
              bounds.height() >= window.height() * 0.55))
        }
      } finally {
        nodes.forEach { it.recycle() }
      }
    }

    var markers = 0
    if (visible(PAGER, true)) markers = markers or 1
    if (visible(CONTAINER, true)) markers = markers or 2
    if (visible(VIDEO, true)) markers = markers or 4
    if (commentIds.any { visible("$PACKAGE:id/$it") }) return Reading(Surface.COMMENTS, markers)
    if (chatIds.any { visible("$PACKAGE:id/$it") }) return Reading(Surface.OTHER, markers)
    // A lone video in a regular feed is insufficient.
    return Reading(if ((markers and 3) != 0) Surface.VIEWER else Surface.OTHER, markers)
  }

  fun isPager(source: AccessibilityNodeInfo?) = source?.viewIdResourceName == PAGER
}
