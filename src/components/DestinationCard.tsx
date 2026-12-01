import { cities } from '../data/travel'
import { flagUrl } from '../lib/flags'

const countryCodes = [...new Set(cities.map(city => city.countryCode))]

export type Destination = {
  /** Changes whenever the content changes, so the entrance replays. */
  key: string
  countryCode: string
  eyebrow: string
  title: string
  facts: string[]
}

/** The flag panel: a blurred flag behind a city or a country, cross-fading between places. */
export function DestinationCard({ destination }: { destination: Destination }) {
  return <div className="destination-card">
    {/* Persistent layers let rapid changes reverse the crossfade smoothly. */}
    {countryCodes.map(code => <img key={code} className={`destination-backdrop ${code === destination.countryCode ? 'is-current' : ''}`} src={flagUrl(code)} alt="" aria-hidden="true" />)}
    <div className="destination-scrim" />
    <div className="destination-content" key={destination.key}>
      <div className="destination-eyebrow"><img className="country-flag" src={flagUrl(destination.countryCode)} alt="" width="28" height="21" /><span>{destination.eyebrow}</span></div>
      <h3>{destination.title}</h3>
      <ul className="destination-facts">{destination.facts.map(fact => <li key={fact}>{fact}</li>)}</ul>
    </div>
  </div>
}
