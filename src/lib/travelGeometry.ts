import { geoDistance, geoNaturalEarth1, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import type { GeometryCollection, Topology } from 'topojson-specification'
import world from 'world-atlas/countries-110m.json'
import { cities, origin } from '../data/travel'

export type MapPoint = { id: string; trueX: number; trueY: number; x: number; y: number }
export type DotAtlas = { land: string; countries: Map<number, string>; count: number }
export const mapSize = { width: 1200, height: 620 }
export const projection = geoNaturalEarth1().fitExtent([[24, 18], [1176, 602]], { type: 'Sphere' })
const topology = world as unknown as Topology<{ countries: GeometryCollection }>
const countries = feature(topology, topology.objects.countries)
let cachedAtlas: DotAtlas | undefined

/** Paint once into an off-DOM canvas. Red-channel labels identify visited countries. */
export function rasterizeWorld(): DotAtlas {
  if (cachedAtlas) return cachedAtlas
  const canvas = document.createElement('canvas')
  canvas.width = mapSize.width
  canvas.height = mapSize.height
  const context = canvas.getContext('2d', { willReadFrequently: true })
  if (!context) return { land: '', countries: new Map(), count: 0 }
  const ids = [...new Set(cities.map(city => city.countryId))]
  const labels = new Map(ids.map((id, index) => [id, 20 + index * 20]))
  const countryForLabel = new Map([...labels].map(([id, label]) => [label, id]))
  const paint = geoPath(projection, context)
  for (const country of countries.features) {
    context.beginPath()
    paint(country)
    context.fillStyle = `rgb(${labels.get(Number(country.id)) ?? 1},0,0)`
    context.fill()
  }
  const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data
  const paths = new Map<number, string[]>()
  const land: string[] = []
  let count = 0
  const step = 5.1
  // A third of the grid step: dense enough to read as land when the map sits in a narrower column.
  const dotRadius = 1.65
  for (let row = 0, y = 2; y < canvas.height; row++, y += step * 0.866) {
    for (let x = 2 + (row % 2) * step / 2; x < canvas.width; x += step) {
      const pixel = (Math.floor(y) * canvas.width + Math.floor(x)) * 4
      if (pixels[pixel + 3] < 220) continue
      const id = countryForLabel.get(pixels[pixel])
      const dot = `M${(x - dotRadius).toFixed(2)},${y.toFixed(1)}a${dotRadius},${dotRadius} 0 1,0 ${dotRadius * 2},0a${dotRadius},${dotRadius} 0 1,0 ${-dotRadius * 2},0z`
      if (id === undefined) land.push(dot)
      else { const group = paths.get(id) ?? []; group.push(dot); paths.set(id, group) }
      count++
    }
  }
  cachedAtlas = { land: land.join(''), countries: new Map([...paths].map(([id, dots]) => [id, dots.join('')])), count }
  return cachedAtlas
}

/** Repel nearby screen-space targets; leader lines preserve their true coordinates. */
export function fanMarkers(width: number): MapPoint[] {
  const unit = mapSize.width / Math.max(width, 280)
  const distance = 29 * unit
  const points = cities.map((city, index) => {
    const [x, y] = projection(city.coordinates) ?? [0, 0]
    return { id: city.id, trueX: x, trueY: y, x: x + Math.cos(index * 2.4) * 0.1, y: y + Math.sin(index * 2.4) * 0.1 }
  })
  for (let iteration = 0; iteration < 90; iteration++) {
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const a = points[i], b = points[j]
        const dx = b.x - a.x, dy = b.y - a.y
        const length = Math.hypot(dx, dy) || 0.01
        if (length >= distance) continue
        const push = (distance - length) * 0.51
        a.x -= dx / length * push; a.y -= dy / length * push
        b.x += dx / length * push; b.y += dy / length * push
      }
    }
    for (const point of points) {
      point.x = Math.max(16 * unit, Math.min(mapSize.width - 16 * unit, point.x))
      point.y = Math.max(16 * unit, Math.min(mapSize.height - 16 * unit, point.y))
    }
  }
  return points
}

export function flightTo(coordinates: [number, number]) {
  // D3 spherical resampling and antimeridian clipping preserve the actual geodesic.
  const route = geoPath(projection)({ type: 'LineString', coordinates: [origin.coordinates, coordinates] }) ?? ''
  const kilometers = Math.round(geoDistance(origin.coordinates, coordinates) * 6371)
  return { route, kilometers }
}
