import { cities } from '../data/travel'
import type { City } from '../data/travel'

const countries = [...new Map(cities.map(city => [city.countryCode, city.country])).keys()]
function flagUrl(code: string) {
  return new URL(`../../node_modules/flag-icons/flags/4x3/${code}.svg?no-inline`, import.meta.url).href
}

export function DestinationCard({ city }: { city: City }) {
  return <div className="destination-card">
    {/* Persistent layers let rapid city changes reverse the crossfade smoothly. */}
    {countries.map(code => <img key={code} className={`destination-backdrop ${code === city.countryCode ? 'is-current' : ''}`} src={flagUrl(code)} alt="" aria-hidden="true" />)}
    <div className="destination-scrim" />
    <div className="destination-content" key={city.id}>
      <img className="country-flag" src={flagUrl(city.countryCode)} alt={`Flag of ${city.country}`} width="48" height="36" />
      <p>{city.country}</p><h3>{city.name}</h3><span>{city.years.join(' / ')}</span>
    </div>
  </div>
}
