import { useId, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { books } from '../data/books'
import type { Book } from '../data/books'
import { SectionHeading } from './SectionHeading'

/** Spines shown on a phone before "See all". */
const mobileShelfSize = 6

export function Bookshelf() {
  const [selected, setSelected] = useState<Book | null>(null)
  // Phones show the first shelf only; the rest is one press away. Wider screens always show every book.
  const [showAll, setShowAll] = useState(false)
  const shelfId = useId()
  const dialog = useRef<HTMLDialogElement>(null)
  const finished = books.filter(book => book.status === 'finished')
  const reading = books.filter(book => book.status === 'reading')
  // Two shelves, the first never shorter than the second.
  const split = Math.ceil(finished.length / 2)
  function openBook(book: Book) {
    setSelected(book)
    dialog.current?.showModal()
  }
  function spineClass(book: Book, index: number) {
    return ['book', selected?.id === book.id ? 'is-opening' : '', index >= mobileShelfSize ? 'is-extra' : ''].filter(Boolean).join(' ')
  }
  function bookStyle(book: Book): CSSProperties {
    return { '--book-color': book.color, '--book-ink': book.ink, '--book-height': `${book.height}px` } as CSSProperties
  }
  return <section id="books" className="section bookshelf-section" aria-labelledby="books-title">
    <SectionHeading number="04" title="The bookshelf."><p>Select a book to view notes.</p></SectionHeading>
    <h3 id="books-title" className="shelf-label">Finished <span>{finished.length} books</span></h3>
    <div id={shelfId} className={`bookshelf ${showAll ? '' : 'is-collapsed'}`}><div className="bookshelf-row">
      {finished.slice(0, split).map((book, index) => <button key={book.id} className={spineClass(book, index)} style={bookStyle(book)} onClick={() => openBook(book)} aria-label={`Open ${book.title} by ${book.author}`} aria-haspopup="dialog">
        <span className="book-title">{book.title}</span>
        <span className="book-author">{book.author}</span>
      </button>)}
    </div><div className="bookshelf-row">
      {finished.slice(split).map((book, index) => <button key={book.id} className={spineClass(book, index + split)} style={bookStyle(book)} onClick={() => openBook(book)} aria-label={`Open ${book.title} by ${book.author}`} aria-haspopup="dialog">
        <span className="book-title">{book.title}</span><span className="book-author">{book.author}</span>
      </button>)}
    </div></div>
    {finished.length > mobileShelfSize ? <button type="button" className="attended-toggle shelf-toggle" aria-expanded={showAll} aria-controls={shelfId} onClick={() => setShowAll(open => !open)}>
      {showAll ? 'Show fewer books' : `See all ${finished.length} books`}
      <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m4 6 4 4 4-4" /></svg>
    </button> : null}
    <div className="nightstand">
      <div><h3>Currently reading</h3></div>
      <div className="book-stack">
        {reading.map(book => <button key={book.id} className={`flat-book ${selected?.id === book.id ? 'is-opening' : ''}`} style={bookStyle(book)} onClick={() => openBook(book)} aria-label={`Open ${book.title} by ${book.author}`} aria-haspopup="dialog">
          <span>{book.title}</span><span>{book.author}</span>
        </button>)}
      </div>
    </div>
    <dialog ref={dialog} className="book-dialog" aria-labelledby="open-book-title" onClose={() => setSelected(null)} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}>
      {selected ? <div className="book-dialog-content" style={bookStyle(selected)}>
        <div className="dialog-top"><span>{selected.status === 'finished' ? 'Finished reading' : 'Currently reading'}</span><button onClick={() => dialog.current?.close()} className="text-button" autoFocus>Close <span aria-hidden="true">×</span></button></div>
        <h3 id="open-book-title">{selected.title}</h3><p className="dialog-author">{selected.author}</p>
        <div className="book-notes"><h4>Notes</h4><p>{selected.notes ?? 'TODO: My notes, favorite passages, and what I’m taking away from this book.'}</p></div>
      </div> : null}
    </dialog>
  </section>
}
