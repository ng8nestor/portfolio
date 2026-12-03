import { useState } from 'react'
import { projects } from '../data/projects'
import type { Project } from '../data/projects'
import { SectionHeading } from './SectionHeading'
import { ProjectDisclosure } from './ProjectDisclosure'

/** App-icon tile: the logo when it loads, a typographic monogram when it does not. */
function ProjectIcon({ project, size = 'regular' }: { project: Project; size?: 'regular' | 'large' }) {
  const [failed, setFailed] = useState(false)
  return <span className={`project-icon project-icon-${size}`} style={project.logoBackground ? { backgroundColor: project.logoBackground } : undefined} aria-hidden="true">
    <span className="project-icon-type">{project.name.slice(0, 1)}</span>
    {project.logo && !failed ? <img src={project.logo} alt="" onError={() => setFailed(true)} /> : null}
  </span>
}

function StatusLabel({ status }: { status: Project['status'] }) {
  return <span className={`project-status ${status}`}><span aria-hidden="true" />{status === 'live' ? 'Live' : 'In progress'}</span>
}

function ProjectLinks({ project }: { project: Project }) {
  if (!project.repo && !project.demo) return null
  // A live app nobody else can sign in to should not be the main button.
  const openDemo = project.demo && project.demoAccess !== 'private' ? project.demo : null
  const privateDemo = project.demo && !openDemo ? project.demo : null
  return <div className="project-links">
    {openDemo ? <a className="project-demo" href={openDemo} target="_blank" rel="noreferrer">Open {project.name}<span aria-hidden="true">↗</span></a> : null}
    {project.repo ? (openDemo
      ? <a className="text-link" href={project.repo} target="_blank" rel="noreferrer">Source code</a>
      : <a className="project-demo" href={project.repo} target="_blank" rel="noreferrer">View on GitHub<span aria-hidden="true">↗</span></a>) : null}
    {privateDemo ? <a className="text-link" href={privateDemo} target="_blank" rel="noreferrer">Live app <span className="link-note">(private, single-user)</span></a> : null}
  </div>
}

function Decisions({ project }: { project: Project }) {
  const groups = [
    { label: 'Design decisions', items: project.designDecisions ?? [] },
    { label: 'Technical decisions', items: project.technicalDecisions },
  ].filter(group => group.items.length > 0)
  if (groups.length === 0) return null
  return <div className={`project-engineering decisions-${groups.length}`}>
    {groups.map(group => <div key={group.label} className="decision-group">
      <h4>{group.label}</h4>
      <div className="engineering-grid">{group.items.map(item => <ProjectDisclosure key={item.title} title={item.title} body={item.body} />)}</div>
    </div>)}
  </div>
}

/** A live project with product media, presented like a product page: claim, product, features, then the thinking. */
function Showcase({ project }: { project: Project }) {
  return <article className="project-card project-primary" aria-labelledby={`project-${project.id}`}>
    <header className="showcase-head">
      <div className="showcase-identity">
        <ProjectIcon project={project} size="large" />
        <div><h3 id={`project-${project.id}`}>{project.name}</h3><p>{project.category}</p></div>
        <StatusLabel status={project.status} />
      </div>
      <p className="showcase-tagline">{project.tagline}</p>
      <ProjectLinks project={project} />
    </header>
    {project.media ? <div className="showcase-stage">
      <figure className="showcase-frame">
        <div className="frame-bar" aria-hidden="true"><span /><span /><span /></div>
        <img src={project.media.src} alt={project.media.alt} width={800} height={578} loading="lazy" decoding="async" />
      </figure>
    </div> : null}
    {project.highlights?.length ? <ul className="showcase-highlights bento" aria-label={`What ${project.name} does`}>
      {project.highlights.map((item, index) => <li key={item.title} className={index === 0 ? 'bento-feature' : undefined}><span className="highlight-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><h4>{item.title}</h4><p>{item.body}</p></li>)}
    </ul> : null}
    <div className="showcase-story">
      <div className="project-body">{project.description.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
      <div className="showcase-stack"><h4>Built with</h4><ul className="stack-list" aria-label="Technology stack">{project.stack.map(item => <li key={item}>{item}</li>)}</ul></div>
    </div>
    <Decisions project={project} />
  </article>
}

function CompactProject({ project }: { project: Project }) {
  return <article className="project-card project-secondary" aria-labelledby={`project-${project.id}`}>
    <ProjectIcon project={project} />
    <div className="project-main">
      <div className="project-title-row"><div><h3 id={`project-${project.id}`}>{project.name}</h3><p className="project-category">{project.category}</p></div><StatusLabel status={project.status} /></div>
      <p className="project-tagline">{project.tagline}</p>
      <div className="project-body">{project.description.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
      <ul className="stack-list" aria-label="Technology stack">{project.stack.map(item => <li key={item}>{item}</li>)}</ul>
      <ProjectLinks project={project} />
    </div>
    <Decisions project={project} />
  </article>
}

export function Projects() {
  const ordered = [...projects].sort((a, b) => Number(b.status === 'live') - Number(a.status === 'live'))
  return <section id="work" className="section projects-section" aria-label="Selected projects">
    <SectionHeading number="01" title="Selected work." />
    <div className="project-list">
      {ordered.map(project => project.status === 'live' && project.media ? <Showcase key={project.id} project={project} /> : <CompactProject key={project.id} project={project} />)}
    </div>
  </section>
}
