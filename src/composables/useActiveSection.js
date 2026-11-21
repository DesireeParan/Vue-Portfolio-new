/**
 * Tracks which section is currently in view so the navbar can highlight it.
 *
 * Uses IntersectionObserver with a band near the top of the viewport, so a
 * section becomes "active" as its heading area reaches the reading position
 * rather than when its last pixel leaves the screen.
 */
import { ref, onMounted, onUnmounted } from 'vue'

export function useActiveSection(ids) {
  const activeId = ref('')
  let observer = null
  let onScroll = null
  let domWatcher = null

  function start() {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (!sections.length) return false
    if (!('IntersectionObserver' in window)) return true

    // Track how much of each section is in the band, pick the strongest.
    const ratios = new Map()

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => ratios.set(e.target.id, e.intersectionRatio))

        let best = ''
        let bestRatio = 0
        ratios.forEach((ratio, id) => {
          if (ratio > bestRatio) {
            bestRatio = ratio
            best = id
          }
        })
        if (best) activeId.value = best
      },
      {
        // Band roughly from under the navbar to the middle of the viewport.
        rootMargin: '-70px 0px -55% 0px',
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      }
    )

    sections.forEach((el) => observer.observe(el))

    // At the very bottom the last section can never fill the band, so pin it.
    onScroll = () => {
      const atBottom =
        window.innerHeight + window.scrollY >= document.body.scrollHeight - 2
      if (atBottom) activeId.value = ids[ids.length - 1]
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return true
  }

  onMounted(() => {
    // The sections mount behind a loading screen, so they may not exist yet.
    // Watch the DOM until they appear, then start observing.
    if (start()) return

    if (typeof MutationObserver !== 'function') return

    domWatcher = new MutationObserver(() => {
      if (start()) {
        domWatcher.disconnect()
        domWatcher = null
      }
    })
    domWatcher.observe(document.body, { childList: true, subtree: true })
  })

  onUnmounted(() => {
    if (observer) observer.disconnect()
    if (domWatcher) domWatcher.disconnect()
    if (onScroll) window.removeEventListener('scroll', onScroll)
  })

  return { activeId }
}
