import { useRef, useState } from 'react'
import { videos } from '../data/videos'
import type { Video } from '../data/videos'
import { SectionHeading } from './SectionHeading'

function VideoPlayer({ video }: { video: Video }) {
  const [playing, setPlaying] = useState(false)
  const [thumbnailFailed, setThumbnailFailed] = useState(false)
  const frame = useRef<HTMLIFrameElement>(null)
  const playButton = useRef<HTMLButtonElement>(null)
  const isDrive = video.source === 'drive'
  const isPreview = video.status === 'editing'
  const available = video.source === 'youtube' || video.availability === 'public'
  const provider = isDrive ? 'Google Drive' : 'YouTube'
  const watchUrl = isDrive
    ? `https://drive.google.com/file/d/${video.id}/view`
    : `https://www.youtube.com/watch?v=${video.id}`
  const embedUrl = isDrive
    ? `https://drive.google.com/file/d/${video.id}/preview`
    : `https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`
  const poster = isDrive
    ? <span className="video-preview-poster" aria-hidden="true">
        <span className="video-preview-status">In editing</span>
        <span className="video-preview-title">{video.title}</span>
      </span>
    : !thumbnailFailed
      ? <img
          src={`https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg`}
          alt={`Thumbnail for Nestor Gonzalez’s film ${video.title}`}
          loading="lazy" width="1280" height="720"
          onError={event => {
            if (event.currentTarget.src.endsWith('maxresdefault.jpg')) {
              event.currentTarget.src = `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`
            } else setThumbnailFailed(true)
          }}
        />
      : <span className="video-no-image">{video.title}</span>

  function closePlayer() {
    setPlaying(false)
    requestAnimationFrame(() => playButton.current?.focus())
  }

  return <article className={`video-item${isPreview ? ' video-item-preview' : ''}`}>
    <div className="video-frame">
      {playing ? <iframe
        ref={frame} src={embedUrl}
        title={`Watch ${video.title}${isPreview ? ' preview' : ''} by Nestor Gonzalez`}
        allow="autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        allowFullScreen referrerPolicy="strict-origin-when-cross-origin"
        onLoad={() => frame.current?.focus()}
      /> : available ? <button
        ref={playButton} className="video-facade"
        onClick={() => setPlaying(true)}
        aria-label={`Play ${video.title}${isPreview ? ' preview' : ''}`}
      >
        {poster}
        <span className="play-button">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
          <span>{isPreview ? 'Watch preview' : 'Play film'}</span>
        </span>
      </button> : <div className="video-facade video-pending">
        {poster}
        <span className="video-pending-label">Preview coming soon</span>
      </div>}
    </div>
    <div className="video-caption">
      <h3>{video.title}{isPreview && <span className="video-caption-status">Preview</span>}</h3>
      <span>{video.label}</span>
      {available && <a className="text-link video-watch-link" href={watchUrl} target="_blank" rel="noreferrer">
        {isDrive ? 'Open in Google Drive' : 'Watch on YouTube'}
      </a>}
      {playing
        ? <button className="text-link" onClick={closePlayer}>Close player</button>
        : <span className="muted video-player-note">{available
          ? `${provider} loads when you press play.`
          : 'Still in editing. The preview will be available here soon.'}</span>}
    </div>
  </article>
}

export function VideoSection() {
  return <section id="films" className="section" aria-label="Videos and previews">
    <SectionHeading number="02" title="Videos.">
      <a className="text-link" href="https://www.youtube.com/@ng8.nestor" target="_blank" rel="noreferrer">Visit my YouTube</a>
    </SectionHeading>
    <div className="video-grid">
      {[...videos].sort((a, b) => Number(b.featured) - Number(a.featured)).map(video => <VideoPlayer key={video.id} video={video} />)}
    </div>
  </section>
}
