import { useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import { projects } from '../data/projects'
import { videos } from '../data/videos'

/**
 * Two frames that overlap at one corner: the shipped product and the featured film.
 * With a mouse, the pair tilts toward the pointer at two depths; hovering or focusing a frame brings it forward.
 */
export function HeroDiptych() {
  const product = projects.find(project => project.status === 'live' && project.media)
  const film = videos.find(video => video.featured && video.source === 'youtube')
  const [filmImage, setFilmImage] = useState<'max' | 'hq' | 'none'>('max')
  const stage = useRef<HTMLDivElement>(null)
  const frame = useRef(0)

  function tilt(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const element = event.currentTarget
    const rect = element.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - .5
    const y = (event.clientY - rect.top) / rect.height - .5
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      element.style.setProperty('--tilt-x', `${(-y * 6).toFixed(2)}deg`)
      element.style.setProperty('--tilt-y', `${(x * 8).toFixed(2)}deg`)
      element.style.setProperty('--glow-x', `${((x + .5) * 100).toFixed(1)}%`)
      element.style.setProperty('--glow-y', `${((y + .5) * 100).toFixed(1)}%`)
    })
  }
  function reset() {
    cancelAnimationFrame(frame.current)
    for (const name of ['--tilt-x', '--tilt-y', '--glow-x', '--glow-y']) stage.current?.style.removeProperty(name)
  }

  if (!product?.media && !film) return null
  return <div className="hero-diptych" ref={stage} onPointerMove={tilt} onPointerLeave={reset}>
    <span className="diptych-glow" aria-hidden="true" />
    {product?.media ? <a href="#work" className="diptych-frame diptych-software">
      <span className="diptych-media"><img src={product.media.src} alt="" width={800} height={578} decoding="async" fetchPriority="high" /></span>
      <span className="diptych-caption"><span>Software</span><strong>{product.name}</strong></span>
      <span className="sr-only">: see {product.name} in selected work</span>
    </a> : null}
    {film ? <a href="#films" className="diptych-frame diptych-film">
      <span className="diptych-media">{filmImage === 'none'
        ? <span className="diptych-fallback">{film.title}</span>
        : <img src={`https://i.ytimg.com/vi/${film.id}/${filmImage === 'max' ? 'maxresdefault' : 'hqdefault'}.jpg`} alt="" width={1280} height={720} decoding="async" onError={() => setFilmImage(current => current === 'max' ? 'hq' : 'none')} />}</span>
      <span className="diptych-caption"><span>Film</span><strong className="diptych-play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>Watch</strong></span>
      <span className="sr-only">: watch {film.title} in films</span>
    </a> : null}
  </div>
}
