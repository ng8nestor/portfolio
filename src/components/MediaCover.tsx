import { useState } from 'react'

/** Keep an image's space reserved even while loading or when the asset is missing. */
export function MediaCover({ src, alt, fallback, className = '' }: { src?: string; alt: string; fallback: string; className?: string }) {
  const [failedSource, setFailedSource] = useState<string | undefined>()
  return <div className={`media-cover ${className}`}>
    <span className="cover-fallback" aria-hidden="true">{fallback}</span>
    {src && failedSource !== src ? <img src={src} alt={alt} loading="lazy" decoding="async" onError={() => setFailedSource(src)} /> : null}
  </div>
}
