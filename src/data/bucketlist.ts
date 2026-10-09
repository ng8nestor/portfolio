export type BucketListItem = { id: string; title: string; done: boolean; status: 'todo' | 'ready' }
export const bucketlist: BucketListItem[] = [
  { id: 'azteca', title: 'Visit the Azteca', done: true, status: 'ready' },
  { id: 'japan', title: 'Visit Japan', done: true, status: 'ready' },
  { id: 'mexico-world-cup', title: 'Watch Mexico Play a WC Match', done: true, status: 'ready' },
  { id: 'barcelona-match', title: 'Watch a FC Barcelona Match', done: true, status: 'ready' },
  { id: 'camp-nou', title: 'Visit Camp Nou', done: false, status: 'ready' },
  { id: 'skydive', title: 'Skydive', done: false, status: 'ready' },
]
