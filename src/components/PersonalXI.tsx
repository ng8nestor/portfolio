import { useRef, useState } from 'react'
import type { CSSProperties, KeyboardEvent } from 'react'
import { personalLineup } from '../data/lineup'
import type { LineupPlayer } from '../data/lineup'

function Shirt({ player }: { player: LineupPlayer }) {
  return <span className={`xi-shirt ${player.position === 'GK' ? 'xi-keeper' : ''}`} aria-hidden="true">
    <svg viewBox="0 0 80 88" fill="none"><path className="xi-shirt-body" d="M24 8 12 14 2 33l15 9 5-8v45h36V34l5 8 15-9-10-19-12-6-8 6H32Z" /><path className="xi-shirt-collar" d="m24 8 8 12h16L56 8M22 34l-5 8M58 34l5 8" /><path className="xi-shirt-seam" d="M27 72h26" />{player.captain ? <path className="xi-armband" d="m62 23 10-5 5 10-10 5Z" /> : null}<text className="xi-shirt-digit" x="40" y="49" textAnchor="middle" dominantBaseline="central">{player.number}</text></svg>
  </span>
}

function PitchLines() {
  return <svg className="xi-pitch-lines" viewBox="0 0 600 740" preserveAspectRatio="none" aria-hidden="true" fill="none">
    <rect pathLength="1" x="24" y="24" width="552" height="692" rx="2" />
    <path pathLength="1" d="M24 370h552M175 24v112h250V24M235 24v43h130V24M175 716V604h250v112M235 716v-43h130v43" />
    <ellipse pathLength="1" cx="300" cy="370" rx="72" ry="72" />
    <path pathLength="1" d="M248 136a65 65 0 0 0 104 0M248 604a65 65 0 0 1 104 0" />
    <circle cx="300" cy="370" r="3" fill="currentColor" /><circle cx="300" cy="105" r="3" fill="currentColor" /><circle cx="300" cy="635" r="3" fill="currentColor" />
  </svg>
}

export function PersonalXI() {
  const { players } = personalLineup
  const [selectedId, setSelectedId] = useState(players.find(player => player.captain)?.id ?? players[0].id)
  const [replay, setReplay] = useState(0)
  const playerRefs = useRef(new Map<string, HTMLButtonElement>())
  const rosterRefs = useRef(new Map<string, HTMLButtonElement>())
  const selected = players.find(player => player.id === selectedId) ?? players[0]

  function moveOnPitch(event: KeyboardEvent<HTMLButtonElement>, player: LineupPlayer) {
    const directions: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }
    const direction = directions[event.key]
    if (!direction) return
    event.preventDefault()
    const target = players.filter(candidate => candidate.id !== player.id).map(candidate => {
      const dx = candidate.coordinates[0] - player.coordinates[0]
      const dy = candidate.coordinates[1] - player.coordinates[1]
      const forward = dx * direction[0] + dy * direction[1]
      const sideways = Math.abs(dx * direction[1] - dy * direction[0])
      return { player: candidate, forward, score: forward + sideways * 2 }
    }).filter(candidate => candidate.forward > 0).sort((a, b) => a.score - b.score)[0]
    if (target) { setSelectedId(target.player.id); playerRefs.current.get(target.player.id)?.focus() }
  }

  function moveInList(event: KeyboardEvent<HTMLButtonElement>, id: string) {
    const index = players.findIndex(player => player.id === id)
    let next: number
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % players.length
    else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index - 1 + players.length) % players.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = players.length - 1
    else return
    event.preventDefault()
    const nextId = players[next].id
    setSelectedId(nextId)
    rosterRefs.current.get(nextId)?.focus()
  }

  return <article id="personal-xi" className="interest-module xi-module" aria-labelledby="xi-title">
    <div className="xi-heading"><div><h3 id="xi-title">{personalLineup.title}</h3><p>A personal selection of favorite players.</p></div><span className="xi-formation" aria-label={`${personalLineup.formation} formation`}>{personalLineup.formation}</span></div>
    <div className={`xi-board ${replay > 0 ? 'has-replayed' : ''}`}>
      <div className="xi-pitch-panel">
        <div className="xi-pitch-top"><span>Starting eleven</span><button className="xi-replay" onClick={() => setReplay(count => count + 1)}><svg viewBox="0 0 20 20" aria-hidden="true" fill="none"><path d="M4 7a6 6 0 1 1 0 6M4 2v5h5" /></svg>Replay lineup</button></div>
        <div className="xi-pitch" role="group" aria-label="4-3-3 formation. Select a player; arrow keys move around the pitch.">
          <PitchLines />
          <div className="xi-players" key={replay}>{players.map((player, index) => <div key={player.id} className="xi-slot" style={{ left: `${player.coordinates[0]}%`, top: `${player.coordinates[1]}%`, '--xi-order': index } as CSSProperties}>
            <div className="xi-entrance"><button className={`xi-player ${selectedId === player.id ? 'is-selected' : ''}`} ref={element => { if (element) playerRefs.current.set(player.id, element); else playerRefs.current.delete(player.id) }} onClick={() => setSelectedId(player.id)} onFocus={() => setSelectedId(player.id)} onKeyDown={event => moveOnPitch(event, player)} tabIndex={selectedId === player.id ? 0 : -1} aria-label={`${player.name}, ${player.positionLabel}, number ${player.number}${player.captain ? ', captain' : ''}`} aria-pressed={selectedId === player.id}>
              <Shirt player={player} /><span className="xi-player-name">{player.shirtName}{player.captain ? <span className="xi-captain" title="Captain">C</span> : null}</span><span className="xi-player-position">{player.position}</span>
            </button></div>
          </div>)}</div>
        </div>
        <div className="xi-pitch-bottom"><span><span className="xi-captain" aria-hidden="true">C</span> Captain</span><span>Select a shirt to see the player</span></div>
      </div>
      <div className="xi-team-panel">
        <div className="xi-selected" aria-live="polite" aria-atomic="true"><div className="xi-selected-content" key={selected.id}>
          <div className="xi-selected-meta"><span>{selected.positionLabel}</span>{selected.captain ? <span className="xi-selected-captain">Captain</span> : null}</div>
          <div className="xi-selected-name"><span className="xi-selected-number" aria-label={`Number ${selected.number}`}>{String(selected.number).padStart(2, '0')}</span><h4>{selected.name}</h4></div>
          {selected.note ? <p className="xi-player-note">{selected.note}</p> : null}
        </div></div>
        <ol className="xi-roster" aria-label="Personal starting eleven" aria-describedby="xi-list-help">{players.map(player => <li key={player.id}><button ref={element => { if (element) rosterRefs.current.set(player.id, element); else rosterRefs.current.delete(player.id) }} onClick={() => setSelectedId(player.id)} onFocus={() => setSelectedId(player.id)} onKeyDown={event => moveInList(event, player.id)} aria-pressed={selectedId === player.id} className={selectedId === player.id ? 'is-selected' : ''}><span className="xi-roster-number">{String(player.number).padStart(2, '0')}</span><span className="xi-roster-name">{player.name}{player.captain ? <span className="xi-roster-captain" aria-label="Captain">C</span> : null}</span><span className="xi-roster-position">{player.position}</span></button></li>)}</ol>
        <p className="xi-list-help" id="xi-list-help">Use arrow keys to move through the lineup.</p>
        <div className="xi-coach"><span>Coach</span><h4>{personalLineup.coach}</h4></div>
      </div>
    </div>
  </article>
}
