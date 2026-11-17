import { useEffect, useMemo, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { cities, origin } from '../data/travel'
import { fanMarkers, flightTo, mapSize, projection, rasterizeWorld } from '../lib/travelGeometry'
import { SectionHeading } from './SectionHeading'
import { DestinationCard } from './DestinationCard'

export default function TravelMap() {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [focusId, setFocusId] = useState(cities[0]?.id)
  const [width, setWidth] = useState(1000)
  const canvas = useRef<HTMLDivElement>(null)
  const markerRefs = useRef(new Map<string, SVGGElement>())
  const cityRefs = useRef(new Map<string, HTMLButtonElement>())
  useEffect(() => {
    if (!canvas.current) return
    const observer = new ResizeObserver(entries => setWidth(entries[0].contentRect.width))
    observer.observe(canvas.current)
    return () => observer.disconnect()
  }, [])
  const atlas = useMemo(() => rasterizeWorld(), [])
  const markers = useMemo(() => fanMarkers(width), [width])
  const activeId = hoveredId ?? selectedId
  const active = cities.find(city => city.id === activeId)
  const selected = cities.find(city => city.id === selectedId)
  const shown = active ?? selected
  const unit = mapSize.width / Math.max(width, 280)
  const countryPaths = [...atlas.countries]
  const visits = cities.reduce((total, city) => total + city.years.length, 0)
  const years = cities.flatMap(city => city.years)
  const countries = new Set(cities.map(city => city.countryCode)).size
  const originPoint = projection(origin.coordinates) ?? [0, 0]
  const flight = active ? flightTo(active.coordinates) : null
  const activePoint = markers.find(point => point.id === activeId)
  const labelWidth = ((active?.name.length ?? 0) * 7.2 + 22) * unit
  const labelX = activePoint ? Math.max(labelWidth / 2 + 4 * unit, Math.min(mapSize.width - labelWidth / 2 - 4 * unit, activePoint.x)) : 0
  const labelY = activePoint ? Math.max(18 * unit, activePoint.y - 25 * unit) : 0

  function select(id: string) { setSelectedId(id); setFocusId(id) }
  function navigate(event: KeyboardEvent, id: string, surface: 'map' | 'list') {
    const index = cities.findIndex(city => city.id === id)
    let next: number
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % cities.length
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + cities.length) % cities.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = cities.length - 1
    else if (event.key === 'Escape') { setSelectedId(null); setHoveredId(null); return }
    else if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); select(id); return }
    else return
    event.preventDefault()
    const nextId = cities[next].id
    select(nextId)
    setHoveredId(null)
    if (surface === 'map') markerRefs.current.get(nextId)?.focus()
    else cityRefs.current.get(nextId)?.focus()
  }

  return <section id="travel" className="section travel-section" aria-labelledby="travel-title">
    <SectionHeading number="05" title="Travel."><p><strong>{cities.length} cities.</strong> {visits} visits.</p></SectionHeading>
    <h3 id="travel-title" className="sr-only">Places I’ve visited</h3>
    <div className="atlas dot-atlas">
      <div className="map-top"><span>Visited cities</span><span className="map-origin-label"><span aria-hidden="true">◆</span> NJ/NY</span></div>
      <div className="map-canvas" ref={canvas}>
        <svg viewBox={`0 0 ${mapSize.width} ${mapSize.height}`} role="group" aria-label="World map of visited cities. Use arrow keys to move between cities. Enter selects; Escape clears." className="world-map dot-world" data-dot-count={atlas.count}>
          <g className="dot-land" aria-hidden="true">
            <path className="dots-unvisited" d={atlas.land} />
            <path className="dots-visited" d={countryPaths.filter(([id]) => id !== active?.countryId).map(([, dots]) => dots).join('')} />
            <path className="dots-active" d={active ? atlas.countries.get(active.countryId) ?? '' : ''} />
          </g>
          {flight ? <path key={activeId} className="flight-route" d={flight.route} pathLength="1" fill="none" aria-hidden="true" /> : null}
          <g transform={`translate(${originPoint[0]} ${originPoint[1]}) scale(${unit})`} aria-label={origin.label} role="img"><title>{origin.label}</title><path className="origin-diamond" d="M0,-5L5,0L0,5L-5,0Z" /></g>
          {markers.map(point => {
            const city = cities.find(item => item.id === point.id)!
            const activeMarker = activeId === city.id
            return <g className={`flight-marker ${activeMarker ? 'is-active' : ''}`} key={city.id}>
              <line className="marker-leader" x1={point.trueX} y1={point.trueY} x2={point.x} y2={point.y} aria-hidden="true" />
              <circle className="true-location" cx={point.trueX} cy={point.trueY} r={1.3 * unit} aria-hidden="true" />
              <g role="button" ref={element => { if (element) markerRefs.current.set(city.id, element); else markerRefs.current.delete(city.id) }} tabIndex={focusId === city.id ? 0 : -1} aria-label={`Select ${city.name}, ${city.country}`} aria-pressed={selectedId === city.id} onClick={() => select(city.id)} onPointerEnter={() => setHoveredId(city.id)} onPointerLeave={() => setHoveredId(null)} onFocus={() => { setFocusId(city.id); setHoveredId(city.id) }} onBlur={() => setHoveredId(null)} onKeyDown={event => navigate(event, city.id, 'map')} transform={`translate(${point.x} ${point.y}) scale(${unit})`}>
                <title>{city.name}, {city.years.join(', ')}</title><circle className="flight-hit" r="13" />
                {activeMarker ? <circle className="flight-pulse" r="8" aria-hidden="true" /> : null}
                <circle className="flight-dot" r="4.5" aria-hidden="true" />
              </g>
            </g>
          })}
          {active && activePoint ? <g className="map-city-label" transform={`translate(${labelX} ${labelY})`} aria-hidden="true">
            <rect x={-labelWidth / 2} y={-14 * unit} width={labelWidth} height={27 * unit} rx={4 * unit} />
            <text textAnchor="middle" dominantBaseline="central" fontSize={13 * unit}>{active.name}</text>
          </g> : null}
        </svg>
      </div>
      <div className="map-bottom"><span>{active ? `${active.name} / ${flight?.kilometers.toLocaleString()} km from NJ/NY` : 'Hover or select a city.'}</span><span>{Math.min(...years)}—{Math.max(...years)}</span></div>
    </div>
    <div className="travel-content">
      <div className="city-index"><h3>City index</h3><ol>{cities.map((city, index) => <li key={city.id}><button ref={element => { if (element) cityRefs.current.set(city.id, element); else cityRefs.current.delete(city.id) }} onClick={() => select(city.id)} onPointerEnter={() => setHoveredId(city.id)} onPointerLeave={() => setHoveredId(null)} onFocus={() => setHoveredId(city.id)} onBlur={() => setHoveredId(null)} onKeyDown={event => navigate(event, city.id, 'list')} aria-pressed={selectedId === city.id}><span className="city-number">{String(index + 1).padStart(2, '0')}</span><span>{city.name}</span><span className="city-years">{city.years.join(', ')}</span></button></li>)}</ol><p className="city-key-hint">Arrow keys to explore. Enter to keep a place open.</p></div>
      <div className="travel-detail" aria-live="polite" aria-atomic="true">
        {shown ? <>
          <DestinationCard city={shown} />
          <div className="travel-story"><h4>Travel story</h4><p className={shown.story ? '' : 'muted'}>{shown.story ?? `TODO: Add memories, favorite spots, and photos from ${shown.name}.`}</p>{shown.favoriteSpots.length ? <ul>{shown.favoriteSpots.map(spot => <li key={spot}>{spot}</li>)}</ul> : null}{shown.photos.map(photo => <figure key={photo.src}><img src={photo.src} alt={photo.alt} loading="lazy" />{photo.caption ? <figcaption>{photo.caption}</figcaption> : null}</figure>)}</div>
        </> : <div className="destination-empty travel-summary">
          <span>{cities.length} cities, {countries} countries.</span>
          <dl><div><dt>Visits</dt><dd>{visits}</dd></div><div><dt>First trip</dt><dd>{Math.min(...years)}</dd></div><div><dt>Latest</dt><dd>{Math.max(...years)}</dd></div></dl>
          <p>Choose a city on the map or in the index.</p>
        </div>}
      </div>
    </div>
  </section>
}
