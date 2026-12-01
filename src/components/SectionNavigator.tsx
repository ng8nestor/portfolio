import { useEffect, useState } from 'react'
import { sectionLinks } from '../data/navigation'

/** Sections drawn on a dark band; the navigator switches to light marks over them. */
const darkSections = new Set(['films'])

export function SectionNavigator() {
  const [activeId, setActiveId] = useState('top')

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 701px)')
    let stopTracking = () => {}

    function trackWhenVisible() {
      stopTracking()
      if (!desktop.matches) return
      let frame = 0
      function measure() {
        frame = 0
        const readingLine = window.innerHeight * .3
        let current = sectionLinks[0].id
        for (const link of sectionLinks) {
          const section = document.getElementById(link.id)
          if (section && section.getBoundingClientRect().top <= readingLine) current = link.id
        }
        if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) {
          current = sectionLinks[sectionLinks.length - 1].id
        }
        setActiveId(current)
      }
      function schedule() {
        if (!frame) frame = window.requestAnimationFrame(measure)
      }
      window.addEventListener('scroll', schedule, { passive: true })
      window.addEventListener('resize', schedule)
      const layout = new ResizeObserver(schedule)
      layout.observe(document.body)
      schedule()
      stopTracking = () => {
        window.removeEventListener('scroll', schedule)
        window.removeEventListener('resize', schedule)
        layout.disconnect()
        window.cancelAnimationFrame(frame)
      }
    }

    trackWhenVisible()
    desktop.addEventListener('change', trackWhenVisible)
    return () => {
      stopTracking()
      desktop.removeEventListener('change', trackWhenVisible)
    }
  }, [])

  return <nav className={`section-navigator ${darkSections.has(activeId) ? 'is-on-dark' : ''}`} aria-label="Page sections">
    <ol>{sectionLinks.map(link => <li key={link.id}>
      <a href={`#${link.id}`} aria-label={link.label} aria-current={activeId === link.id ? 'location' : undefined}>
        <span className="navigator-label" aria-hidden="true">{link.label}</span>
        <span className="navigator-mark" aria-hidden="true" />
      </a>
    </li>)}</ol>
  </nav>
}
