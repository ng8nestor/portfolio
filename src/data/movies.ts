export type Movie = { rank: number; title: string; director: string; year: number; rating: number; note: string; poster?: string }
export const movies: Movie[] = [
  { rank: 1, poster: '/media/dark-knight.jpg', title: 'The Dark Knight', director: 'Christopher Nolan', year: 2008, rating: 9.3, note: 'peak' },
  { rank: 2, poster: '/media/godfather.jpg', title: 'The Godfather', director: 'Francis Ford Coppola', year: 1972, rating: 9.3, note: 'literally me' },
  { rank: 3, poster: '/media/godfather-ii.jpg', title: 'The Godfather Part II', director: 'Francis Ford Coppola', year: 1974, rating: 9.1, note: 'literally me part ii' },
  { rank: 4, poster: '/media/ratatouille.jpg', title: 'Ratatouille', director: 'Brad Bird', year: 2007, rating: 9.0, note: 'exquisite perfection' },
  { rank: 5, poster: '/media/spiderman.jpg', title: 'Spider-Man 2', director: 'Sam Raimi', year: 2004, rating: 8.9, note: 'relatable' },
]
