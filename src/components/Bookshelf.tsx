import { useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { books } from '../data/books'
import type { Book } from '../data/books'
import { SectionHeading } from './SectionHeading'

export function Bookshelf() {
  const [selected, setSelected] = useState<Book | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const finished = books.filter(book => book.status === 'finished')
  const reading = books.filter(book => book.status === 'reading')
  function openBook(book: Book) {
    setSelected(book)
    dialog.current?.showModal()
  }
  function bookStyle(book: Book): CSSProperties {
    return { '--book-color': book.color, '--book-ink': book.ink, '--book-height': `${book.height}px` } as CSSProperties
  }
  return <section id="books" className="section bookshelf-section" aria-labelledby="books-title">
    <SectionHeading number="04" title="The bookshelf."><p>Select a book to view notes.</p></SectionHeading>
    <h3 id="books-title" className="shelf-label">Finished <span>{finished.length} books</span></h3>
    <div className="bookshelf"><div className="bookshelf-row">
      {finished.slice(0, 7).map(book => <button key={book.id} className={`book ${selected?.id === book.id ? 'is-opening' : ''}`} style={bookStyle(book)} onClick={() => openBook(book)} aria-label={`Open ${book.title} by ${book.author}`} aria-haspopup="dialog">
        <span className="book-title">{book.title}</span>
        <span className="book-author">{book.author}</span>
      </button>)}
    </div><div className="bookshelf-row">
      {finished.slice(7).map(book => <button key={book.id} className={`book ${selected?.id === book.id ? 'is-opening' : ''}`} style={bookStyle(book)} onClick={() => openBook(book)} aria-label={`Open ${book.title} by ${book.author}`} aria-haspopup="dialog">
        <span className="book-title">{book.title}</span><span className="book-author">{book.author}</span>
      </button>)}
    </div></div>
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
