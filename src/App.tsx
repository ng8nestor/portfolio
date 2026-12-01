import { lazy, Suspense } from 'react'
import { profile } from './data/profile'
import { Projects } from './components/Projects'
import { useScrollMotion } from './hooks/useScrollMotion'
import { SectionHeading } from './components/SectionHeading'
import { VideoSection } from './components/VideoSection'
import { Bookshelf } from './components/Bookshelf'
import { Essays } from './components/Essays'
import { Interests } from './components/Interests'
import { FootballSection } from './components/FootballSection'
import { Contact } from './components/Contact'
import { SectionNavigator } from './components/SectionNavigator'
import { HeroDiptych } from './components/HeroDiptych'

const TravelMap = lazy(() => import('./components/TravelMap'))

function App() {
  useScrollMotion()
  return <>
    <a href="#main" className="skip-link">Skip to content</a>
    <header id="top" className="site-header page-width flex items-center justify-between gap-6">
      <a href="#top" className="wordmark" aria-label="Nestor Gonzalez, home"><span className="monogram" aria-hidden="true">ng</span><span className="wordmark-name">nestor gonzalez</span></a>
      <nav aria-label="Main navigation" className="site-nav"><a href="#work">Work</a><a href="#films">Films</a><a href="#about">About</a><a href="#contact">Contact</a>{profile.resume ? <a href={profile.resume} className="nav-resume" target="_blank" rel="noreferrer">Résumé</a> : null}</nav>
    </header>
    <main id="main" className="page-width">
      <section className="hero" aria-labelledby="hero-title">
        <p className="hero-eyebrow">Computer science, {profile.university}<span aria-hidden="true"> · </span><br className="mobile-break" />Graduating {profile.graduation}</p>
        <h1 id="hero-title"><span className="hero-line">I build software</span><em className="hero-line">&amp; make films.</em></h1>
        <div className="hero-bottom">
          <div className="hero-bio">
            <p>I’m Nestor. I’m drawn to the point where engineering meets design, and I’d rather ship something small and finished than something large and half-built.</p>
            <div className="hero-actions"><a href="#work" className="project-demo">See the work</a><a href="#films" className="text-link">Watch the film</a>{profile.resume ? <a href={profile.resume} className="text-link" target="_blank" rel="noreferrer">Résumé</a> : null}</div>
          </div>
          <HeroDiptych />
        </div>
      </section>
      <Projects />
      <VideoSection />
      <section id="about" className="section about-section" aria-label="About Nestor">
        <SectionHeading number="03" title="About." />
        <div className="about-grid">
          <figure className="about-quote"><blockquote><p>{profile.pullQuote}</p></blockquote></figure>
          <div className="about-copy">{profile.about ? profile.about.split('\n\n').map(paragraph => <p key={paragraph}>{paragraph}</p>) : <><p className="about-placeholder">About me</p><p className="todo-copy">{profile.aboutPrompt}</p></>}</div>
        </div>
      </section>
      <Bookshelf />
      <Essays />
      <Suspense fallback={<section id="travel" className="section map-loading"><SectionHeading number="06" title="Travel." /><p>Loading map…</p></section>}><TravelMap /></Suspense>
      <Interests />
      <FootballSection />
    </main>
    <div className="page-width"><Contact /></div>
    <SectionNavigator />
  </>
}

export default App
