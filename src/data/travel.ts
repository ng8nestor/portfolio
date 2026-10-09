export type TravelPhoto = { src: string; alt: string; caption?: string }
export type City = {
  id: string
  name: string
  country: string
  countryCode: string
  countryId: number
  coordinates: [number, number]
  years: number[]
  story: string | null
  favoriteSpots: string[]
  photos: TravelPhoto[]
}

export const cities: City[] = [
  { id: 'amsterdam', name: 'Amsterdam', country: 'Netherlands', countryCode: 'nl', countryId: 528, coordinates: [4.9041, 52.3676], years: [2026], story: null, favoriteSpots: [], photos: [] },
  { id: 'brussels', name: 'Brussels', country: 'Belgium', countryCode: 'be', countryId: 56, coordinates: [4.3517, 50.8503], years: [2026], story: null, favoriteSpots: [], photos: [] },
  { id: 'paris', name: 'Paris', country: 'France', countryCode: 'fr', countryId: 250, coordinates: [2.3522, 48.8566], years: [2025, 2026], story: null, favoriteSpots: [], photos: [] },
  { id: 'porto', name: 'Porto', country: 'Portugal', countryCode: 'pt', countryId: 620, coordinates: [-8.6291, 41.1579], years: [2025], story: null, favoriteSpots: [], photos: [] },
  { id: 'lisboa', name: 'Lisboa', country: 'Portugal', countryCode: 'pt', countryId: 620, coordinates: [-9.1393, 38.7223], years: [2026], story: null, favoriteSpots: [], photos: [] },
  { id: 'mexico-city', name: 'Mexico City', country: 'Mexico', countryCode: 'mx', countryId: 484, coordinates: [-99.1332, 19.4326], years: [2025, 2026], story: null, favoriteSpots: [], photos: [] },
  { id: 'tokyo', name: 'Tokyo', country: 'Japan', countryCode: 'jp', countryId: 392, coordinates: [139.6917, 35.6895], years: [2023], story: null, favoriteSpots: [], photos: [] },
  { id: 'osaka', name: 'Osaka', country: 'Japan', countryCode: 'jp', countryId: 392, coordinates: [135.5023, 34.6937], years: [2023], story: null, favoriteSpots: [], photos: [] },
  { id: 'kyoto', name: 'Kyoto', country: 'Japan', countryCode: 'jp', countryId: 392, coordinates: [135.7681, 35.0116], years: [2023], story: null, favoriteSpots: [], photos: [] },
]

export type TravelOrigin = { label: string; coordinates: [number, number] }
export const origin: TravelOrigin = { label: 'NJ/NY', coordinates: [-74.1976, 40.8625] }
