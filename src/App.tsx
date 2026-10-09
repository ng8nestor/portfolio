import { lazy, Suspense } from 'react'
import { profile } from './data/profile'
import { Projects } from './components/Projects'
import { useScrollMotion } from './hooks/useScrollMotion'
import { SectionHeading } from './components/SectionHeading'
import { VideoSection } from './components/VideoSection'
import { Bookshelf } from './components/Bookshelf'
import { Interests } from './components/Interests'
import { FootballSection } from './components/FootballSection'
import { Contact } from './components/Contact'
import { SectionNavigator } from './components/SectionNavigator'

const TravelMap = lazy(() => import('./components/TravelMap'))

function App() {
  useScrollMotion()
  return <>
    <a href="#main" className="skip-link">Skip to content</a>
    <header id="top" className="site-header page-width flex items-center justify-between gap-6">
      <a href="#top" className="wordmark" aria-label="Nestor Gonzalez, home"><span className="monogram" aria-hidden="true">ng</span><span className="wordmark-name">nestor gonzalez</span></a>
      <nav aria-label="Main navigation" className="flex items-center gap-6 sm:gap-8"><a href="#work">Work</a><a href="#about">About</a><a href="#index">Index</a><a href="#contact">Contact</a></nav>
    </header>
    <main id="main" className="page-width">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-top"><span>Nestor Gonzalez</span><span>Portfolio / 2026</span></div>
        <h1 id="hero-title"><span>Code &</span><em>curiosity.</em></h1>
        <div className="hero-bottom"><p>Building software. Making videos.<br />Collecting a few perspectives along the way.</p><div className="hero-bio"><p>I’m Nestor, a computer science student<br className="desktop-break" /> at {profile.university}.<br />Graduating {profile.graduation}.</p><a href="#work" className="text-link">Explore my work</a></div></div>
        <div className="hero-index"><span>Personal interests</span><div><a href="#films">Films</a><a href="#books">Books</a><a href="#travel">Places</a></div></div>
      </section>
      <Projects />
      <VideoSection />
      <section id="about" className="section about-section" aria-label="About Nestor">
        <SectionHeading number="03" title="About." />
        <div className="about-grid"><div className="about-facts"><h3>{profile.name}</h3><p>Computer science<br />{profile.university}</p><span>Graduating {profile.graduation}</span></div><div className="about-copy">{profile.about ? profile.about.split('\n\n').map(paragraph => <p key={paragraph}>{paragraph}</p>) : <><p className="about-placeholder">About me</p><p className="todo-copy">{profile.aboutPrompt}</p></>}</div></div>
      </section>
      <Bookshelf />
      <Suspense fallback={<section id="travel" className="section map-loading"><SectionHeading number="05" title="Travel." /><p>Loading map…</p></section>}><TravelMap /></Suspense>
      <Interests />
      <FootballSection />
    </main>
    <div className="page-width"><Contact /></div>
    <SectionNavigator />
  </>
}

export default App
