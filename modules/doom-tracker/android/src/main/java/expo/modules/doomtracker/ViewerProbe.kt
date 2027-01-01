package expo.modules.doomtracker

/** One explicit, in-memory diagnostic run. Never receives text or raw Android events. */
internal class ViewerProbe {
  companion object {
    const val QUALIFY_MS = 500L
  }

  enum class Surface { OUTSIDE, UNKNOWN, OTHER, COMMENTS, VIEWER }

  var surface = Surface.OUTSIDE
    private set
  private var since: Long? = null
  private var position: Int? = null
  private var counted = false
  private var inViewer = false
  private var entries = 0
  private var exits = 0
  private var comments = 0
  private var changes = 0
  private var repeats = 0
  private var ambiguous = 0
  private var views = 0
  private var scrolls = 0
  private var indexed = 0
  private var gaps = 0
  private var sampled = 0
  private var seenMarkers = 0

  fun sample(next: Surface, now: Long, markers: Int = 0) {
    seenMarkers = seenMarkers or markers
    if (next != Surface.OUTSIDE && next != Surface.UNKNOWN) sampled++
    if (next == Surface.UNKNOWN && surface != next) gaps++
    if (next == Surface.COMMENTS && surface != next) comments++
    surface = next
    when (next) {
      Surface.OUTSIDE, Surface.OTHER -> {
        if (inViewer) exits++
        inViewer = false
        position = null
        counted = false
        since = null
      }
      Surface.UNKNOWN, Surface.COMMENTS -> since = null
      Surface.VIEWER -> {
        if (!inViewer) entries++
        inViewer = true
        val start = since ?: now
        since = start
        if (!counted && now - start >= QUALIFY_MS) {
          views++
          counted = true
        }
      }
    }
  }

  // The first index establishes a baseline. A swipe alone never proves a new reel.
  fun scroll(pager: Boolean, index: Int?, now: Long) {
    scrolls++
    if (!pager || surface != Surface.VIEWER) return
    if (index == null) {
      ambiguous++
      since = null
      return
    }
    indexed++
    when (position) {
      null -> since = now
      index -> repeats++
      else -> {
        changes++
        counted = false
        since = now
      }
    }
    position = index
  }

  fun stats() = mapOf(
    "qualified" to views, "entries" to entries, "exits" to exits,
    "changes" to changes, "repeats" to repeats, "ambiguous" to ambiguous,
    "scrolls" to scrolls, "indexed" to indexed, "comments" to comments,
    "gaps" to gaps, "samples" to sampled, "markers" to seenMarkers
  )
}
