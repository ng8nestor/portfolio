export type Book = {
  id: string
  title: string
  author: string
  status: 'finished' | 'reading'
  notes: string | null
  color: string
  ink: string
  height: number
}

// Spine palettes reference common English-language covers; editions vary.
// Heights are pixels. Keep long titles at least 330px tall.
export const books: Book[] = [
  { id: 'wisdom', title: 'Wisdom Takes Work', author: 'Ryan Holiday', status: 'finished', notes: null, color: '#EFEADC', ink: '#583665', height: 294 },
  { id: 'jobs', title: 'Steve Jobs', author: 'Walter Isaacson', status: 'finished', notes: null, color: '#F2F2EF', ink: '#000000', height: 332 },
  { id: 'musk', title: 'Elon Musk', author: 'Walter Isaacson', status: 'finished', notes: null, color: '#000000', ink: '#FFFFFF', height: 318 },
  { id: 'subtle-art', title: 'The Subtle Art of Not Giving a F*ck', author: 'Mark Manson', status: 'finished', notes: null, color: '#ED8928', ink: '#000000', height: 335 },
  { id: 'being-a-man', title: 'Notes on Being a Man', author: 'Scott Galloway', status: 'finished', notes: null, color: '#F1EEE7', ink: '#000000', height: 307 },
  { id: 'morrie', title: 'Tuesdays with Morrie', author: 'Mitch Albom', status: 'finished', notes: null, color: '#EEE3CE', ink: '#8C2333', height: 282 },
  { id: 'bed', title: 'Make Your Bed', author: 'William H. McRaven', status: 'finished', notes: null, color: '#103D62', ink: '#FFFFFF', height: 280 },
  { id: 'money', title: 'The Psychology of Money', author: 'Morgan Housel', status: 'finished', notes: null, color: '#F3F0E5', ink: '#245B3E', height: 313 },
  { id: 'why', title: 'Find Your Why', author: 'Simon Sinek, David Mead & Peter Docker', status: 'finished', notes: null, color: '#F6F4EB', ink: '#126B8C', height: 296 },
  { id: 'rules', title: '12 Rules for Life', author: 'Jordan B. Peterson', status: 'finished', notes: null, color: '#EBE5D5', ink: '#000000', height: 324 },
  { id: 'habits', title: 'Atomic Habits', author: 'James Clear', status: 'finished', notes: null, color: '#E7DCC6', ink: '#594321', height: 300 },
  { id: 'rich', title: 'Think and Grow Rich', author: 'Napoleon Hill', status: 'finished', notes: null, color: '#982C32', ink: '#FFFFFF', height: 309 },
  { id: 'friends', title: 'How to Win Friends and Influence People', author: 'Dale Carnegie', status: 'finished', notes: null, color: '#A52A28', ink: '#FFFFFF', height: 358 },
  { id: 'discipline', title: 'Discipline Is Destiny', author: 'Ryan Holiday', status: 'finished', notes: null, color: '#EFEADC', ink: '#1E465C', height: 304 },
  { id: 'wild', title: 'Wild at Heart', author: 'John Eldredge', status: 'finished', notes: null, color: '#4B4234', ink: '#FFFFFF', height: 290 },
  { id: 'protocols', title: 'Protocols', author: 'Andrew Huberman', status: 'reading', notes: null, color: '#F2F0E9', ink: '#000000', height: 60 },
  { id: 'napoleon-a-life', title: 'Napoleon: A Life', author: 'Andrew Roberts', status: 'reading', notes: null, color: '#000000', ink: '#FFFFFF', height: 60 },
]
