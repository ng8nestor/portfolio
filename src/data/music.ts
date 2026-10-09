export type Album = { id: string; title: string; artist: string; note: string | null; cover?: string; url?: string; status: 'todo' | 'ready' }
export type Artist = { name: string }
export type RecentTrack = { id: string; title: string; artist: string; url: string }
export type SpotifyResponse = { available: boolean; tracks: RecentTrack[] }
export const albums: Album[] = [
  { id: 'igor', title: 'IGOR', artist: 'Tyler, The Creator', note: null, cover: '/media/igor.jpg', url: 'https://music.apple.com/us/album/igor/1463409338', status: 'ready' },
  { id: 'sad-boyz', title: '$AD BOYZ 4 LIFE II', artist: 'Junior H', note: null, cover: '/media/sad-boyz.jpg', url: 'https://music.apple.com/us/album/ad-boyz-4-life-ii/1709355600', status: 'ready' },
  { id: 'exodo', title: 'ÉXODO', artist: 'Peso Pluma', note: null, cover: '/media/exodo.jpg', url: 'https://music.apple.com/us/album/%C3%A9xodo/1748015447', status: 'ready' },
  { id: 'verano', title: 'Un Verano Sin Ti', artist: 'Bad Bunny', note: null, cover: '/media/verano.jpg', url: 'https://music.apple.com/us/album/un-verano-sin-ti/1622045624', status: 'ready' },
  { id: 'fall-off', title: 'The Fall-Off', artist: 'J. Cole', note: null, cover: '/media/fall-off.jpg', url: 'https://music.apple.com/us/album/the-fall-off/1876341626', status: 'ready' },
]
export const artists: Artist[] = [
  { name: 'Peso Pluma' },
  { name: 'Junior H' },
  { name: 'Tito Double P' },
  { name: 'J. Cole' },
  { name: 'Tyler, The Creator' },
]
export const spotifyProfile = 'https://open.spotify.com/user/tetor.ng'
export const listeningFallback = { title: 'Listen on Spotify', description: 'Recent listening will appear here once connected.' }
