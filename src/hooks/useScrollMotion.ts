import { useEffect } from 'react'

const revealTargets = '.section-heading, .project-card, .video-item, .about-grid, .bookshelf-row, .nightstand, .essays-soon, .essay-list, .travel-stage, .interest-module:not(.movie-module):not(.music-module):not(.xi-module), .football-team-card, .xi-heading, .xi-board, .movie-module .module-heading, .music-module .module-heading, .film-gallery > li, .album-gallery > li, .music-extra'

/** Same test as the inline script in index.html, which sets data-motion before first paint. */
function motionAllowed() {
  return window.matchMedia('(prefers-reduced-motion: no-preference)').matches && !navigator.webdriver && 'IntersectionObserver' in window
}

/**
 * Progressive enhancement. Content is visible by default; hidden-until-revealed states apply only
 * while <html data-motion> is set. Motion is switched on once a person can see the page, and switched
 * off for good on print or a reduced-motion change, so an interruption never leaves a section blank.
 */
export function useScrollMotion() {
  useEffect(() => {
    const root = document.documentElement
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let observer: IntersectionObserver | undefined
    let mutation: MutationObserver | undefined
    const marked = new Set<Element>()

    function stop() {
      observer?.disconnect()
      mutation?.disconnect()
      observer = undefined
      mutation = undefined
      marked.forEach(element => element.classList.remove('scroll-reveal', 'is-revealed'))
      marked.clear()
    }

    function start() {
      stop()
      if (!root.hasAttribute('data-motion')) return
      const watcher = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
            watcher.unobserve(entry.target)
          }
        })
      }, { threshold: 0.08, rootMargin: '0px 0px -18px 0px' })
      observer = watcher
      function discover() {
        document.querySelectorAll(revealTargets).forEach(element => {
          if (marked.has(element)) return
          marked.add(element)
          // Do not hide anything already visible, including anchor-linked destinations.
          if (element.getBoundingClientRect().top < window.innerHeight) return
          element.classList.add('scroll-reveal')
          watcher.observe(element)
        })
      }
      discover()
      mutation = new MutationObserver(discover)
      mutation.observe(document.querySelector('main') ?? document.body, { childList: true, subtree: true })
    }

    function disable() {
      root.removeAttribute('data-motion')
      stop()
    }

    /** A page first opened in a background tab or preview starts static and gains motion when shown. */
    function enableWhenSeen() {
      if (root.hasAttribute('data-motion') || document.visibilityState !== 'visible' || !motionAllowed()) return
      root.setAttribute('data-motion', '')
      start()
    }

    function onPreferenceChange() {
      if (preference.matches) disable()
      else enableWhenSeen()
    }

    start()
    document.addEventListener('visibilitychange', enableWhenSeen)
    preference.addEventListener('change', onPreferenceChange)
    window.addEventListener('beforeprint', disable)
    return () => {
      stop()
      document.removeEventListener('visibilitychange', enableWhenSeen)
      preference.removeEventListener('change', onPreferenceChange)
      window.removeEventListener('beforeprint', disable)
    }
  }, [])
}
