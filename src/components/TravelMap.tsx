import { useEffect, useMemo, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { cities, origin } from '../data/travel'
import type { City } from '../data/travel'
import { flagUrl } from '../lib/flags'
import { fanMarkers, flightTo, mapSize, projection, rasterizeWorld } from '../lib/travelGeometry'
import { SectionHeading } from './SectionHeading'
import { DestinationCard } from './DestinationCard'
import type { Destination } from './DestinationCard'

type Country = { code: string; name: string; id: number; cities: City[] }
/** A city or a whole country; either one can be hovered, focused, or kept open. */
type Target = { kind: 'city'; id: string } | { kind: 'country'; code: string }

/** Countries in the order their first city appears, so the index reads like the data. */
const countries: Country[] = [...cities.reduce((groups, city) => {
  const group = groups.get(city.countryCode) ?? { code: city.countryCode, name: city.country, id: city.countryId, cities: [] }
  group.cities.push(city)
  return groups.set(city.countryCode, group)
}, new Map<string, Country>()).values()]

const visits = cities.reduce((total, city) => total + city.years.length, 0)
const allYears = cities.flatMap(city => city.years)
const firstYear = Math.min(...allYears)
const latestYear = Math.max(...allYears)

function sameTarget(a: Target | null, b: Target) {
  if (a?.kind === 'city' && b.kind === 'city') return a.id === b.id
  if (a?.kind === 'country' && b.kind === 'country') return a.code === b.code
  return false
}

function yearsOf(list: City[]) {
  return [...new Set(list.flatMap(city => city.years))].sort((a, b) => a - b)
}

export default function TravelMap() {
  const [selected, setSelected] = useState<Target | null>(null)
  const [hovered, setHovered] = useState<Target | null>(null)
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

  const current = hovered ?? selected
  const activeCity = current?.kind === 'city' ? cities.find(city => city.id === current.id) : undefined
  const activeCountry = current?.kind === 'country' ? countries.find(country => country.code === current.code) : countries.find(country => country.code === activeCity?.countryCode)
  const selectedCity = selected?.kind === 'city' ? cities.find(city => city.id === selected.id) : undefined
  const routeCities = activeCity ? [activeCity] : current?.kind === 'country' ? activeCountry?.cities ?? [] : []
  const routes = routeCities.map(city => ({ id: city.id, ...flightTo(city.coordinates) }))

  const unit = mapSize.width / Math.max(width, 280)
  const originPoint = projection(origin.coordinates) ?? [0, 0]
  const activePoint = markers.find(point => point.id === activeCity?.id)
  const labelWidth = ((activeCity?.name.length ?? 0) * 7.4 + 26) * unit
  const labelX = activePoint ? Math.max(labelWidth / 2 + 4 * unit, Math.min(mapSize.width - labelWidth / 2 - 4 * unit, activePoint.x)) : 0
  const labelY = activePoint ? Math.max(18 * unit, activePoint.y - 26 * unit) : 0

  const destination: Destination | null = activeCity ? {
    key: `city-${activeCity.id}`,
    countryCode: activeCity.countryCode,
    eyebrow: activeCity.country,
    title: activeCity.name,
    facts: [activeCity.years.join(' · '), `${routes[0]?.kilometers.toLocaleString('en-US')} km from ${origin.label}`],
  } : activeCountry ? {
    key: `country-${activeCountry.code}`,
    countryCode: activeCountry.code,
    eyebrow: `${activeCountry.cities.length} ${activeCountry.cities.length === 1 ? 'city' : 'cities'}`,
    title: activeCountry.name,
    facts: [activeCountry.cities.map(city => city.name).join(' · '), yearsOf(activeCountry.cities).join(' · ')],
  } : null

  const status = activeCity ? `${activeCity.name} · ${routes[0]?.kilometers.toLocaleString('en-US')} km from ${origin.label}`
    : activeCountry ? `${activeCountry.name} · ${activeCountry.cities.length} ${activeCountry.cities.length === 1 ? 'city' : 'cities'}`
    : 'Hover or tap a city'

  function toggle(target: Target) {
    setSelected(previous => sameTarget(previous, target) ? null : target)
    if (target.kind === 'city') setFocusId(target.id)
  }
  function clear() { setSelected(null); setHovered(null) }
  function hoverProps(target: Target) {
    return {
      onPointerEnter: () => setHovered(target),
      onPointerLeave: () => setHovered(null),
      onFocus: () => setHovered(target),
      onBlur: () => setHovered(null),
    }
  }
  function navigate(event: KeyboardEvent, id: string, surface: 'map' | 'list') {
    const index = cities.findIndex(city => city.id === id)
    let next: number
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % cities.length
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + cities.length) % cities.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = cities.length - 1
    else if (event.key === 'Escape') { clear(); return }
    else if (surface === 'map' && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); toggle({ kind: 'city', id }); return }
    else return
    event.preventDefault()
    const nextId = cities[next].id
    setFocusId(nextId)
    if (surface === 'map') markerRefs.current.get(nextId)?.focus()
    else cityRefs.current.get(nextId)?.focus()
  }

  return <section id="travel" className="section travel-section" aria-labelledby="travel-title">
    <SectionHeading number="06" title="Travel."><p><strong>{cities.length} cities.</strong> {visits} visits.</p></SectionHeading>
    <h3 id="travel-title" className="sr-only">Places I’ve visited</h3>
    <div className="travel-stage" onKeyDown={event => { if (event.key === 'Escape') clear() }}>
      <div className="travel-map">
        <div className="travel-map-bar">
          <span className="travel-map-title">Visited</span>
          <ul className="travel-legend" aria-label="Map key">
            <li><span className="legend-swatch legend-visited" aria-hidden="true" />Visited country</li>
            <li><span className="legend-swatch legend-home" aria-hidden="true" />Home, {origin.label}</li>
          </ul>
        </div>
        <div className="map-canvas" ref={canvas}>
          <svg viewBox={`0 0 ${mapSize.width} ${mapSize.height}`} role="group" aria-label="World map of visited cities. Use arrow keys to move between cities. Enter keeps a city open; Escape clears." className="dot-world" data-dot-count={atlas.count}>
            <g className="dot-land" aria-hidden="true">
              <path className="dots-unvisited" d={atlas.land} />
              <path className="dots-visited" d={countries.filter(country => country.id !== activeCountry?.id).map(country => atlas.countries.get(country.id) ?? '').join('')} />
              <path className="dots-active" d={activeCountry ? atlas.countries.get(activeCountry.id) ?? '' : ''} />
            </g>
            {routes.map(route => <path key={`${current?.kind}-${route.id}`} className="flight-route" d={route.route} pathLength="1" fill="none" aria-hidden="true" />)}
            <g transform={`translate(${originPoint[0]} ${originPoint[1]}) scale(${unit})`} aria-label={origin.label} role="img"><title>{origin.label}</title><path className="origin-diamond" d="M0,-5.5L5.5,0L0,5.5L-5.5,0Z" /></g>
            {markers.map(point => {
              const city = cities.find(item => item.id === point.id)!
              const state = activeCity?.id === city.id ? 'is-active' : current?.kind === 'country' && activeCountry?.code === city.countryCode ? 'is-related' : ''
              return <g className={`flight-marker ${state}`} key={city.id}>
                <line className="marker-leader" x1={point.trueX} y1={point.trueY} x2={point.x} y2={point.y} aria-hidden="true" />
                <circle className="true-location" cx={point.trueX} cy={point.trueY} r={1.3 * unit} aria-hidden="true" />
                <g role="button" ref={element => { if (element) markerRefs.current.set(city.id, element); else markerRefs.current.delete(city.id) }} tabIndex={focusId === city.id ? 0 : -1} aria-label={`${city.name}, ${city.country}`} aria-pressed={selectedCity?.id === city.id} onClick={() => toggle({ kind: 'city', id: city.id })} {...hoverProps({ kind: 'city', id: city.id })} onKeyDown={event => navigate(event, city.id, 'map')} transform={`translate(${point.x} ${point.y}) scale(${unit})`}>
                  <title>{city.name}, {city.years.join(', ')}</title><circle className="flight-hit" r="13" />
                  {state === 'is-active' ? <circle className="flight-pulse" r="8" aria-hidden="true" /> : null}
                  <circle className="flight-dot" r="4.5" aria-hidden="true" />
                </g>
              </g>
            })}
            {activeCity && activePoint ? <g className="map-city-label" transform={`translate(${labelX} ${labelY})`} aria-hidden="true">
              <rect x={-labelWidth / 2} y={-13.5 * unit} width={labelWidth} height={27 * unit} rx={13.5 * unit} />
              <text textAnchor="middle" dominantBaseline="central" fontSize={12.5 * unit}>{activeCity.name}</text>
            </g> : null}
          </svg>
        </div>
        <div className="travel-map-foot"><span className="travel-status">{status}</span><span>{firstYear}–{latestYear}</span></div>
      </div>

      <div className="travel-panel">
        {destination ? <DestinationCard destination={destination} /> : <div className="travel-summary-card">
          <ul className="summary-flags" aria-hidden="true">{countries.map(country => <li key={country.code}><img src={flagUrl(country.code)} alt="" width="28" height="21" /></li>)}</ul>
          <p className="summary-headline">{cities.length} cities, {countries.length} countries.</p>
          <dl className="summary-stats">
            <div><dt>Visits</dt><dd>{visits}</dd></div>
            <div><dt>First trip</dt><dd>{firstYear}</dd></div>
            <div><dt>Latest</dt><dd>{latestYear}</dd></div>
          </dl>
          <p className="summary-hint">Choose a city or a country to see it here.</p>
        </div>}
      </div>

      <div className="travel-index">
        <h4 className="sr-only">Cities by country</h4>
        {countries.map(country => <div className={`country-group ${activeCountry?.code === country.code ? 'is-current' : ''}`} key={country.code}>
          <button type="button" className="country-button" aria-pressed={selected?.kind === 'country' && selected.code === country.code} onClick={() => toggle({ kind: 'country', code: country.code })} {...hoverProps({ kind: 'country', code: country.code })}>
            <img src={flagUrl(country.code)} alt="" width="22" height="16" /><span>{country.name}</span><span className="country-count">{country.cities.length}</span>
          </button>
          <ul>{country.cities.map(city => <li key={city.id}>
            <button type="button" className="city-button" ref={element => { if (element) cityRefs.current.set(city.id, element); else cityRefs.current.delete(city.id) }} aria-pressed={selectedCity?.id === city.id} onClick={() => toggle({ kind: 'city', id: city.id })} {...hoverProps({ kind: 'city', id: city.id })} onKeyDown={event => navigate(event, city.id, 'list')}>
              <span>{city.name}</span><span className="city-years">{city.years.join(', ')}</span>
            </button>
          </li>)}</ul>
        </div>)}
      </div>

      {selectedCity ? <div className="travel-story">
        <h4>{selectedCity.name}</h4>
        <p className={selectedCity.story ? '' : 'muted'}>{selectedCity.story ?? `TODO: Add memories, favorite spots, and photos from ${selectedCity.name}.`}</p>
        {selectedCity.favoriteSpots.length ? <ul>{selectedCity.favoriteSpots.map(spot => <li key={spot}>{spot}</li>)}</ul> : null}
        {selectedCity.photos.map(photo => <figure key={photo.src}><img src={photo.src} alt={photo.alt} loading="lazy" />{photo.caption ? <figcaption>{photo.caption}</figcaption> : null}</figure>)}
      </div> : null}
      <p className="sr-only" aria-live="polite">{selectedCity ? `${selectedCity.name}, ${selectedCity.country} kept open.` : selected?.kind === 'country' ? `${activeCountry?.name} kept open.` : ''}</p>
    </div>
    <p className="city-key-hint">Arrow keys move between cities. Enter keeps one open; Escape clears.</p>
  </section>
}
