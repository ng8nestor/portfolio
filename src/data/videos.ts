type VideoDetails = {
  id: string
  title: string
  label: string
  featured: boolean
  status: 'published' | 'editing'
}

export type Video = VideoDetails & (
  | { source: 'youtube' }
  | { source: 'drive'; availability: 'public' | 'private' }
)

export const videos: Video[] = [
  { id: 'lP8IQC_ji-I', source: 'youtube', title: 'CHRISTMAS 2025', label: 'A film by Nestor Gonzalez', featured: true, status: 'published' },
  // Set availability to public once Drive General access is Anyone with the link.
  { id: '1cnEQd63Go2MWdR6MU60aFEw9oNVsn971', source: 'drive', title: '2026', label: 'Preview of an upcoming YouTube film', featured: false, status: 'editing', availability: 'public' },
]
