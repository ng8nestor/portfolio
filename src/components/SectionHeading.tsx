import type { ReactNode } from 'react'

export function SectionHeading({ number, title, children }: { number: string; title: string; children?: ReactNode }) {
  return <div className="section-heading">
    <div className="section-title"><span className="section-number" aria-hidden="true">{number}</span><h2>{title}</h2></div>
    {children ? <div className="section-aside">{children}</div> : null}
  </div>
}
