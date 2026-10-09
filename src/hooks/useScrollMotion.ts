import { useEffect } from 'react'

/** Progressive enhancement: content is visible by default and with reduced motion. */
export function useScrollMotion() {
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let observer: IntersectionObserver | undefined
    let mutation: MutationObserver | undefined
    const marked = new Set<Element>()
    function stop() {
      observer?.disconnect()
      mutation?.disconnect()
      marked.forEach(element => element.classList.remove('scroll-reveal', 'is-revealed'))
      marked.clear()
    }
    function start() {
      stop()
      if (preference.matches || !('IntersectionObserver' in window)) return
      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
            observer?.unobserve(entry.target)
          }
        })
      }, { threshold: 0.08, rootMargin: '0px 0px -18px 0px' })
      function discover() {
        document.querySelectorAll('.section-heading, .project-card, .video-item, .about-grid, .bookshelf-row, .nightstand, .atlas, .travel-content, .interest-module:not(.movie-module):not(.music-module):not(.xi-module), .football-team-card, .xi-heading, .xi-board, .movie-module .module-heading, .music-module .module-heading, .film-gallery > li, .album-gallery > li, .music-extra').forEach(element => {
          if (marked.has(element)) return
          marked.add(element)
          // Do not hide anything already visible, including anchor-linked destinations.
          if (element.getBoundingClientRect().top < window.innerHeight) return
          element.classList.add('scroll-reveal')
          observer?.observe(element)
        })
      }
      discover()
      mutation = new MutationObserver(discover)
      mutation.observe(document.querySelector('main') ?? document.body, { childList: true, subtree: true })
    }
    start()
    preference.addEventListener('change', start)
    return () => { stop(); preference.removeEventListener('change', start) }
  }, [])
}
