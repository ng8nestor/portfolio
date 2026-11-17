import { useEffect, useState } from 'react'
import { movies } from '../data/movies'
import { albums, artists, spotifyProfile } from '../data/music'
import type { RecentTrack, SpotifyResponse } from '../data/music'
import { shows } from '../data/shows'
import { podcasts } from '../data/podcasts'
import { bucketlist } from '../data/bucketlist'
import { MediaCover } from './MediaCover'
import { SectionHeading } from './SectionHeading'

function isSpotifyResponse(value: unknown): value is SpotifyResponse {
  if (typeof value !== 'object' || value === null || !('tracks' in value) || !('available' in value)) return false
  return typeof value.available === 'boolean' && Array.isArray(value.tracks) && value.tracks.every((track: unknown) => typeof track === 'object' && track !== null && 'id' in track && typeof track.id === 'string' && 'title' in track && typeof track.title === 'string' && 'artist' in track && typeof track.artist === 'string' && 'url' in track && typeof track.url === 'string' && track.url.startsWith('https://open.spotify.com/'))
}

/** Recent tracks from /api/spotify. Empty until the server is configured, so callers hide the module until then. */
function useRecentTracks() {
  const [tracks, setTracks] = useState<RecentTrack[]>([])
  useEffect(() => {
    const controller = new AbortController()
    async function load() {
      try {
        const response = await fetch('/api/spotify', { signal: controller.signal })
        if (!response.ok || !response.headers.get('content-type')?.includes('application/json')) return
        const data: unknown = await response.json()
        if (isSpotifyResponse(data) && data.available) setTracks(data.tracks)
      } catch { /* The same static state handles offline and unconfigured servers. */ }
    }
    void load()
    return () => controller.abort()
  }, [])
  return tracks
}

function Listening({ tracks }: { tracks: RecentTrack[] }) {
  return <div className="listening-content">
    <div className="module-subhead"><span>Recently played</span><a href={spotifyProfile} className="text-link" target="_blank" rel="noreferrer">Spotify</a></div>
    <ol className="track-list">{tracks.map(track => <li key={track.id}><a href={track.url} target="_blank" rel="noreferrer"><span>{track.title}</span><small>{track.artist}</small></a></li>)}</ol>
  </div>
}

export function Interests() {
  const tracks = useRecentTracks()
  return <section id="index" className="section interests-section" aria-label="Personal interests">
    <SectionHeading number="06" title="Personal index."><p>What I watch, listen to, and still want to do.</p></SectionHeading>
    <div className="interest-grid collection-grid">
      <article className="interest-module movie-module">
        <div className="module-heading"><h3>Favorite movies</h3></div>
        <ol className="film-gallery">{movies.map(movie => <li key={movie.rank}>
          <div className="film-art"><MediaCover src={movie.poster} alt={`${movie.title} (${movie.year}) theatrical poster`} fallback={movie.title} className="poster-cover" /><span className="film-rank">{String(movie.rank).padStart(2, '0')}</span></div>
          <div className="film-title"><h4>{movie.title}</h4><span aria-label={`My rating: ${movie.rating} out of 10`}>{movie.rating.toFixed(1)}</span></div>
          <p className="film-director">{movie.director}</p><span className="film-year">{movie.year}</span><p className="film-note">“{movie.note}”</p>
        </li>)}</ol>
      </article>
      <article className="interest-module music-module">
        <div className="module-heading"><h3>Music</h3></div>
        <h4 className="collection-label">Favorite albums</h4>
        <ol className="album-gallery">{albums.map((album, index) => <li key={album.id}>
          {album.url ? <a href={album.url} target="_blank" rel="noreferrer" aria-label={`Listen to ${album.title} by ${album.artist}`}><MediaCover src={album.cover} alt={`${album.title} by ${album.artist} album cover`} fallback={album.title} className="album-cover" /></a> : <MediaCover src={album.cover} alt={`${album.title} by ${album.artist} album cover`} fallback={album.title} className="album-cover" />}
          <div className="album-caption"><span>{String(index + 1).padStart(2, '0')}</span><div><h5>{album.title}</h5><p>{album.artist}</p></div></div>
          {album.note ? <p className="album-note">{album.note}</p> : null}
        </li>)}</ol>
        <div className={`music-extra ${tracks.length > 0 ? '' : 'is-solo'}`}><div className="artist-area"><h4>Favorite artists</h4><ul className="artist-list" role="list">{artists.map(artist => <li key={artist.name}><span>{artist.name}</span></li>)}</ul><a href={spotifyProfile} className="text-link artist-spotify" target="_blank" rel="noreferrer">Listen on Spotify</a></div>{tracks.length > 0 ? <div className="listening-area"><Listening tracks={tracks} /></div> : null}</div>
      </article>
      <article className="interest-module screen-module">
        <div className="module-heading"><h3>Favorite TV shows</h3></div>
        {shows.map(show => <div className={show.status === 'todo' ? 'empty-recommendation' : 'ready-recommendation'} key={show.id}>
          {show.cover ? <MediaCover src={show.cover} alt={`${show.title} cover`} fallback={show.title} className="recommendation-cover" /> : null}
          <h4>{show.title}</h4><p className={show.status === 'ready' ? 'film-note' : undefined}>{show.status === 'ready' ? `“${show.note}”` : show.note}</p>
        </div>)}
      </article>
      <article className="interest-module podcast-module">
        <div className="module-heading"><h3>Podcasts</h3></div>
        {podcasts.map(podcast => <div className={podcast.status === 'todo' ? 'empty-recommendation' : 'ready-recommendation'} key={podcast.id}>
          {podcast.cover ? <MediaCover src={podcast.cover} alt={`${podcast.show} podcast cover`} fallback={podcast.show} className="recommendation-cover" /> : null}
          <h4>{podcast.episode ? `${podcast.episode} on ${podcast.show}` : podcast.show}</h4><p>Hosted by {podcast.host}</p><p>{podcast.takeaway}</p>{podcast.url && podcast.status === 'ready' ? <a href={podcast.url} target="_blank" rel="noreferrer" className="text-link">Listen to podcast</a> : null}
        </div>)}
      </article>
      <article className="interest-module bucket-module"><div className="module-heading"><h3>Life bucket list</h3></div><ul className="bucket-list">{bucketlist.map(item => <li key={item.id} className={`${item.done ? 'is-done' : ''} ${item.status === 'todo' ? 'muted' : ''}`}><span className="bucket-check" aria-hidden="true">{item.done ? '✓' : ''}</span><span><span className="sr-only">{item.status === 'todo' ? 'Placeholder: ' : item.done ? 'Completed: ' : 'Not yet completed: '}</span>{item.title}</span></li>)}</ul></article>
    </div>
  </section>
}
