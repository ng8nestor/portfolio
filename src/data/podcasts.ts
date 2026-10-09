export type Podcast = { id: string; cover?: string; show: string; episode?: string; host: string; takeaway: string; url?: string; status: 'todo' | 'ready' }
export const podcasts: Podcast[] = [
  { id: 'david-senra-ronnie-fieg', show: 'David Senra', episode: 'Ronnie Fieg', host: 'David Senra', takeaway: '“If I was easily influenced by what people expected me to do... I would be in a very small box.” — Ronnie Fieg', url: 'https://www.davidsenra.com/episode/ronnie-fieg', status: 'ready' },
]
