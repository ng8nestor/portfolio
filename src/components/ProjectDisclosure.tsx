import { useId, useState } from 'react'

export function ProjectDisclosure({ title, body }: { title: string; body: string }) {
  const [expanded, setExpanded] = useState(false)
  const id = useId()
  return <div className={`engineering-note ${expanded ? 'is-expanded' : ''}`}>
    <button className="engineering-toggle" aria-expanded={expanded} aria-controls={id} onClick={() => setExpanded(open => !open)}>
      {title}<span aria-hidden="true">+</span>
    </button>
    <div id={id} className="engineering-collapse" aria-hidden={!expanded} inert={!expanded}>
      <div className="engineering-body"><p>{body}</p></div>
    </div>
  </div>
}
