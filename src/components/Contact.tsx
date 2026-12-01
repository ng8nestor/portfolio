import { Fragment, useRef, useState } from 'react'
import { profile } from '../data/profile'
import { projects } from '../data/projects'

const engineeringWork = profile.engineeringWork.flatMap(id => projects.filter(project => project.id === id && project.repo))

export function Contact() {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'manual'>('idle')
  const emailText = useRef<HTMLAnchorElement>(null)
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopyState('copied')
    } catch {
      const selection = window.getSelection()
      if (emailText.current && selection) {
        const range = document.createRange()
        range.selectNodeContents(emailText.current)
        selection.removeAllRanges()
        selection.addRange(range)
      }
      setCopyState('manual')
    }
  }
  return <footer id="contact" className="contact section">
    <div className="contact-heading"><h2>Let’s talk.</h2></div>
    <div className="contact-content"><div className="email-row"><a ref={emailText} href={`mailto:${profile.email}`}>{profile.email}</a><button className="copy-email" onClick={() => void copyEmail()} aria-label="Copy email address"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="1" /><path d="M15 5V3H3v12h2" /></svg></button></div><p className="copy-status" role="status">{copyState === 'copied' ? 'Email copied.' : copyState === 'manual' ? 'Email selected. Press ⌘C or Ctrl+C to copy.' : ''}</p><div className="contact-links">{profile.links.map(link => <a className="text-link" key={link.label} href={link.href} target="_blank" rel="noreferrer">{link.label}</a>)}</div></div>
    <p className="footer-note">{profile.siteNote}{engineeringWork.length ? <> For my own engineering work, see {engineeringWork.map((project, index) => <Fragment key={project.id}>{index > 0 ? index === engineeringWork.length - 1 ? ' and ' : ', ' : ''}<a href={project.repo} target="_blank" rel="noreferrer">{project.name}</a></Fragment>)}.</> : null}</p>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} {profile.name}</span><a href="#top" className="text-link">Back to top</a></div>
  </footer>
}
