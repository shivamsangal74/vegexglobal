import { notes } from '../data'

export default function Notes() {
  return (
    <section className="notes">
      <div className="wrap">
        <p className="kicker" data-rise>
          From the route
        </p>
        <div className="note-grid">
          {notes.map((note) => (
            <blockquote key={note.by} data-rise>
              <p>“{note.quote}”</p>
              <footer>{note.by}</footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
