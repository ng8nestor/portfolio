/** quote is the words only; the component adds quotation marks. quoteBy credits the speaker when it is not the host. */
export type Podcast = { id: string; cover?: string; show: string; episode?: string; host: string; quote: string; quoteBy?: string; url?: string; status: 'todo' | 'ready' }
export const podcasts: Podcast[] = [
  { id: 'david-senra-ronnie-fieg', show: 'David Senra', episode: 'Ronnie Fieg', host: 'David Senra', quote: 'If I was easily influenced by what people expected me to do... I would be in a very small box.', quoteBy: 'Ronnie Fieg', url: 'https://www.davidsenra.com/episode/ronnie-fieg', status: 'ready' },
]
