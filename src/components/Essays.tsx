import { essays } from '../data/essays'
import { SectionHeading } from './SectionHeading'

const dateFormat = new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

export function Essays() {
  return <section id="essays" className="section essays-section" aria-label="Essays">
    <SectionHeading number="05" title="Essays." />
    {essays.length === 0 ? <div className="essays-soon">
      <span className="essays-soon-label">Coming soon</span>
      <p>Longer writing will live here.</p>
    </div> : <ol className="essay-list">{essays.map(essay => <li key={essay.id}>
      <a href={essay.url} target="_blank" rel="noreferrer">
        <time dateTime={essay.published}>{dateFormat.format(new Date(essay.published))}</time>
        <h3>{essay.title}</h3>
        <p>{essay.summary}</p>
      </a>
    </li>)}</ol>}
  </section>
}
