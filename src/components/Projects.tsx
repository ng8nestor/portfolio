import { useState } from 'react'
import { projects } from '../data/projects'
import type { Project } from '../data/projects'
import { SectionHeading } from './SectionHeading'
import { ProjectDisclosure } from './ProjectDisclosure'

function ProjectBrand({ project }: { project: Project }) {
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)
  return <div className={`project-brand ${loaded ? 'has-logo' : ''}`} style={loaded && project.logoBackground ? { backgroundColor: project.logoBackground } : undefined} aria-label={project.name}>
    <span className={`project-brand-type ${loaded ? 'is-hidden' : ''}`} aria-hidden="true">{project.name}</span>
    {project.logo && !failed ? <img src={project.logo} alt={`${project.name} logo`} onLoad={() => setLoaded(true)} onError={() => setFailed(true)} className={loaded ? 'is-loaded' : ''} /> : null}
    <div className="brand-caption"><span>{project.category}</span><span>Independent project</span></div>
  </div>
}

export function Projects() {
  return <section id="work" className="section projects-section" aria-label="Selected projects">
    <SectionHeading number="01" title="Selected work." />
    <div className="project-list">
      {projects.map(project => <article className={`project-card ${project.status === 'live' ? 'project-primary' : 'project-secondary'} ${project.logo ? 'has-brand' : ''}`} key={project.id}>
        {project.status === 'live' || project.logo ? <ProjectBrand key={project.logo} project={project} /> : null}
        <div className="project-main">
          <div className="project-title-row"><h3>{project.name}</h3><span className={`project-status ${project.status}`}><span aria-hidden="true" />{project.status === 'live' ? 'Live' : 'In progress'}</span></div>
          <p className="project-tagline">{project.tagline}</p>
          <div className="project-body">{project.description.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
          {project.media ? <img className="project-media" src={project.media.src} alt={project.media.alt} width={800} height={578} loading="lazy" decoding="async" /> : null}
          <ul className="stack-list" aria-label="Technology stack">{project.stack.map(item => <li key={item}>{item}</li>)}</ul>
          {project.repo || project.demo ? <div className="project-links">{project.demo ? <a className="project-demo" href={project.demo} target="_blank" rel="noreferrer">Open {project.name}</a> : null}{project.repo ? <a className="text-link" href={project.repo} target="_blank" rel="noreferrer">Source code</a> : null}</div> : null}
        </div>
        {project.technicalDecisions.length > 0 ? <div className="project-engineering"><h4>Technical decisions</h4><div className="engineering-grid">{project.technicalDecisions.map(decision => <ProjectDisclosure key={decision.title} title={decision.title} body={decision.body} />)}</div></div> : null}
      </article>)}
    </div>
  </section>
}
