import { useId, useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import { footballTeams } from '../data/football'
import type { AttendedMatch, Football } from '../data/football'
import { MediaCover } from './MediaCover'
import { PersonalXI } from './PersonalXI'
import { SectionHeading } from './SectionHeading'

function TeamCrest({ src, name, className = '' }: { src?: string; name: string; className?: string }) {
  const [failed, setFailed] = useState(false)
  return <span className={`football-crest ${className}`}>
    {src && !failed ? <img src={src} alt={`${name} crest`} loading="lazy" onError={() => setFailed(true)} /> : <span aria-hidden="true">{name.split(' ').map(word => word[0]).slice(0, 3).join('')}</span>}
  </span>
}

function MatchGoals({ match, team }: { match: AttendedMatch; team: Football }) {
  const [expanded, setExpanded] = useState(false)
  const id = useId()
  if (!match.goals?.length) return null
  return <div className={`match-events ${expanded ? 'is-expanded' : ''}`}>
    <button className="match-events-toggle" aria-expanded={expanded} aria-controls={id} onClick={() => setExpanded(open => !open)}>
      Match events<span className="sr-only"> for {team.shortName} vs {match.opponent}</span><svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m4 6 4 4 4-4" /></svg>
    </button>
    <div id={id} className="match-events-collapse" aria-hidden={!expanded} inert={!expanded}><div className="match-events-body">
      <ol className="match-goals" aria-label="Goals in match order">{match.goals.map(goal => <li key={`${goal.minute}-${goal.scorer}`}>
        <span className="goal-minute">{goal.minute}′</span>
        <div><p className="goal-scorer">{goal.scorer}</p><p className="goal-side">{goal.kind === 'own-goal' ? 'Own goal for ' : ''}{goal.side === 'team' ? team.shortName : match.opponent}{goal.kind === 'penalty' ? ' (penalty)' : ''}</p>{goal.assist ? <p className="goal-assist">Assist: {goal.assist}</p> : null}</div>
      </li>)}</ol>
      {match.sources?.length ? <div className="match-sources">{match.sources.map(source => <a key={source.url} href={source.url} target="_blank" rel="noreferrer">{source.label}</a>)}</div> : null}
    </div></div>
  </div>
}

function MatchCard({ match, team }: { match: AttendedMatch; team: Football }) {
  const memoryDialog = useRef<HTMLDialogElement>(null)
  const memoryTitle = useId()
  function tiltTicket(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== 'mouse' || memoryDialog.current?.open) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = Math.max(-.5, Math.min(.5, (event.clientX - rect.left) / rect.width - .5))
    const y = Math.max(-.5, Math.min(.5, (event.clientY - rect.top) / rect.height - .5))
    event.currentTarget.style.setProperty('--ticket-rotate-x', `${-y * 3}deg`)
    event.currentTarget.style.setProperty('--ticket-rotate-y', `${x * 3}deg`)
    event.currentTarget.style.setProperty('--ticket-light', `${(x + .5) * 100}%`)
  }
  const formattedDate = match.date ? new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${match.date}T12:00:00Z`)) : null
  const sides = [{ name: team.shortName, logo: team.crest, score: match.score?.team }, { name: match.opponent, logo: match.opponentLogo, score: match.score?.opponent }]
  if (match.opponentFirst) sides.reverse()
  return <article className={`attended-match match-ticket ${match.favorite ? 'is-favorite' : ''}`} aria-labelledby={`match-${team.id}-${match.id}`} onPointerMove={tiltTicket} onPointerLeave={event => { event.currentTarget.style.removeProperty('--ticket-rotate-x'); event.currentTarget.style.removeProperty('--ticket-rotate-y'); event.currentTarget.style.removeProperty('--ticket-light') }}>
    <div className="match-meta">{match.competition ? <span className="match-competition">{match.competition}</span> : null}{formattedDate ? <time dateTime={match.date}>{formattedDate}</time> : null}</div>
    {match.favorite ? <p className="match-favorite"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m10 1 2.7 5.6 6.2.9-4.5 4.3 1.1 6.2-5.5-2.9L4.5 18l1.1-6.2L1.1 7.5l6.2-.9Z" /></svg>Favorite &amp; most memorable</p> : null}
    <h5 id={`match-${team.id}-${match.id}`} className="match-teams"><span className="match-side"><TeamCrest src={sides[0].logo} name={sides[0].name} />{sides[0].name}</span><span className="match-vs">vs</span><span className="match-side"><TeamCrest src={sides[1].logo} name={sides[1].name} />{sides[1].name}</span></h5>
    {match.score ? <p className="match-score" aria-label={`${sides[0].name} ${sides[0].score}, ${sides[1].name} ${sides[1].score}`}><span>{sides[0].score}</span><span aria-hidden="true">–</span><span>{sides[1].score}</span></p> : <p className="match-score-pending">Score to add</p>}
    <dl className="match-venue"><div><dt>Stadium</dt><dd>{match.stadium}</dd></div><div><dt>Location</dt><dd>{match.location}</dd></div></dl>
    {match.note ? <p className="match-note">{match.note}</p> : null}
    <MatchGoals match={match} team={team} />
    <div className="ticket-stub"><button className="ticket-memory-toggle" aria-haspopup="dialog" onClick={() => memoryDialog.current?.showModal()}><span>View memories<span className="sr-only"> for {team.shortName} vs {match.opponent}</span></span><span>{match.photos.length} {match.photos.length === 1 ? 'photo' : 'photos'}<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 5h12v11H4zM7 5l1-2h4l1 2M7 10.5a3 3 0 1 0 6 0 3 3 0 0 0-6 0" /></svg></span></button></div>
    <dialog ref={memoryDialog} className="match-memory-dialog" aria-labelledby={memoryTitle} onClick={event => { if (event.target === event.currentTarget) memoryDialog.current?.close() }}>
      <div className="match-memory-content"><div className="memory-top"><span>Match memories</span><button className="text-button" onClick={() => memoryDialog.current?.close()} autoFocus>Close <span aria-hidden="true">×</span></button></div>
        <h2 id={memoryTitle}>{sides[0].name} vs {sides[1].name}</h2><p className="memory-venue">{formattedDate}<br />{match.stadium}, {match.location}</p>
        {match.note ? <p className="memory-note">{match.note}</p> : null}
        {match.photos.length > 0 ? <div className="match-photos">{match.photos.map(photo => <figure key={photo.src}><MediaCover src={photo.src} alt={photo.alt} fallback="Photo unavailable" className="match-photo" />{photo.caption ? <figcaption>{photo.caption}</figcaption> : null}</figure>)}</div> : <div className="memory-empty"><p>No photos added yet.</p><span>Photos and memories from this match will appear here.</span></div>}
      </div>
    </dialog>
  </article>
}

export function FootballTeamCard({ team }: { team: Football }) {
  const flagUrl = team.flagCode ? new URL(`../../node_modules/flag-icons/flags/4x3/${team.flagCode}.svg?no-inline`, import.meta.url).href : undefined
  return <article className={`football-team-card team-${team.theme}`} aria-labelledby={`team-${team.id}`}>
    <h3 id={`team-${team.id}`}>{team.club}</h3>
    <div className="club-banner">
      {team.crest ? <TeamCrest src={team.crest} name={team.club} className="club-crest" /> : flagUrl ? <img className="team-flag" src={flagUrl} alt="Flag of Mexico" width="80" height="60" loading="lazy" /> : null}
      <span className="club-name" aria-hidden="true">{team.bannerName}</span>
    </div>
    {team.why ? <p className="team-note">{team.why}</p> : null}
    {team.moment ? <div className="team-moment"><h4>{team.moment.title}</h4><p>{team.moment.story}</p></div> : null}
    {team.players.length > 0 ? <div className="team-favorites"><h4>Favorite players</h4>{team.players.map(player => <p key={player.name}>{player.name} — {player.note}</p>)}</div> : null}
    <div className="attended-heading"><h4>Matches attended</h4><span>{team.matches.length}</span></div>
    {team.matches.length > 0 ? <AttendedMatches team={team} /> : <div className="matches-empty"><p>No matches added yet.</p><span>Games, scores, stadiums, locations, and photos will appear here.</span></div>}
  </article>
}

/** Lead with the most memorable match; the rest stay one press away. */
function AttendedMatches({ team }: { team: Football }) {
  const [expanded, setExpanded] = useState(false)
  const id = useId()
  const ordered = [...team.matches].sort((a, b) => Number(Boolean(b.favorite)) - Number(Boolean(a.favorite)))
  const [lead, ...rest] = ordered
  return <div className="attended-list">
    <MatchCard match={lead} team={team} />
    {rest.length > 0 ? <>
      <div id={id} className="attended-more" hidden={!expanded}>{rest.map(match => <MatchCard key={match.id} match={match} team={team} />)}</div>
      <button className="attended-toggle" aria-expanded={expanded} aria-controls={id} onClick={() => setExpanded(open => !open)}>
        {expanded ? 'Show fewer matches' : `Show ${rest.length} more ${rest.length === 1 ? 'match' : 'matches'}`}<span className="sr-only"> for {team.shortName}</span>
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m4 6 4 4 4-4" /></svg>
      </button>
    </> : null}
  </div>
}

export function FootballSection() {
  return <section id="football" className="section football-section" aria-label="Football">
    <SectionHeading number="07" title="Football."><a href="#personal-xi" className="text-link">My all-time XI</a></SectionHeading>
    <div className="football-teams">{footballTeams.map(team => <FootballTeamCard key={team.id} team={team} />)}</div>
    <PersonalXI />
  </section>
}
