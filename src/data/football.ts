export type MatchPhoto = { src: string; alt: string; caption?: string }
export type MatchGoal = {
  minute: string
  scorer: string
  side: 'team' | 'opponent' // Side receiving the goal, including own goals.
  kind?: 'own-goal' | 'penalty'
  assist?: string // Omit when no assist is credited or verified.
}
export type MatchSource = { label: string; url: string }
export type AttendedMatch = {
  id: string
  opponent: string
  opponentLogo?: string
  opponentFirst?: boolean
  competition?: string
  favorite?: boolean
  date?: string // YYYY-MM-DD; omit until known.
  score: { team: number; opponent: number } | null
  stadium: string
  location: string
  note?: string
  photos: MatchPhoto[]
  goals?: MatchGoal[]
  sources?: MatchSource[]
}
export type Football = {
  id: string
  club: string
  shortName: string
  bannerName: string
  theme: 'barcelona' | 'mexico'
  crest?: string
  flagCode?: string
  why: string | null
  moment: { title: string; story: string } | null
  players: { name: string; note: string }[]
  matches: AttendedMatch[]
}

// Add attended games to the relevant matches array. Score.team always belongs to
// this team, regardless of home/away status. Photo paths are served from public/.
export const footballTeams: Football[] = [
  {
    id: 'barcelona', club: 'FC Barcelona', shortName: 'Barcelona', bannerName: 'Barça.',
    theme: 'barcelona', crest: '/logos/football/barcelona.svg', why: null, moment: null, players: [],
    matches: [
      {
        id: 'red-bulls-2022', opponent: 'New York Red Bulls', opponentLogo: '/logos/football/red-bulls.svg', opponentFirst: true,
        date: '2022-07-30', competition: 'Friendly', score: { team: 2, opponent: 0 },
        stadium: 'Red Bull Arena', location: 'Harrison, New Jersey', photos: [],
        goals: [
          { minute: '40', scorer: 'Ousmane Dembélé', side: 'team', assist: 'Raphinha' },
          { minute: '87', scorer: 'Memphis Depay', side: 'team' },
        ],
        sources: [{ label: 'FC Barcelona match report', url: 'https://www.fcbarcelona.com/en/news/2701283/barca-beat-red-bulls-2-0' }],
      },
    ],
  },
  {
    id: 'mexico', club: 'Selección Mexicana de Fútbol', shortName: 'México', bannerName: 'México.',
    theme: 'mexico', crest: '/logos/football/mexico.svg', why: null, moment: null, players: [],
    matches: [
      {
        id: 'south-africa-2026', opponent: 'South Africa', opponentLogo: '/logos/football/south-africa.svg',
        date: '2026-06-11', competition: 'World Cup Opener', favorite: true, score: { team: 2, opponent: 0 },
        stadium: 'Estadio Azteca', location: 'Mexico City, Mexico', photos: [],
        goals: [
          { minute: '9', scorer: 'Julián Quiñones', side: 'team', assist: 'Erik Lira' },
          { minute: '67', scorer: 'Raúl Jiménez', side: 'team', assist: 'Roberto Alvarado' },
        ],
        sources: [{ label: 'FIFA match report', url: 'https://fdp.fifa.org/assetspublic/ce281/r12452/pdf/FullTimeMatchReport-English.pdf' }],
      },
      {
        id: 'ivory-coast-2013', opponent: 'Ivory Coast', opponentLogo: '/logos/football/ivory-coast.svg',
        date: '2013-08-14', competition: 'Friendly', score: { team: 4, opponent: 1 },
        stadium: 'MetLife Stadium', location: 'East Rutherford, New Jersey', photos: [],
        goals: [
          { minute: '10', scorer: 'Arthur Boka', side: 'team', kind: 'own-goal' },
          { minute: '28', scorer: 'Oribe Peralta', side: 'team' },
          { minute: '45+1', scorer: 'Oribe Peralta', side: 'team', assist: 'Giovani dos Santos' },
          { minute: '62', scorer: 'Didier Drogba', side: 'opponent', kind: 'penalty' },
          { minute: '90', scorer: 'Ángel Reyna', side: 'team', assist: 'Diego Reyes' },
        ],
        sources: [
          { label: 'ESPN match record', url: 'https://www.espn.com/soccer/match/_/gameId/366434/ivory-coast-mexico' },
          { label: 'Scorers and assists', url: 'https://www.transfermarkt.mx/mexico_costa-de-marfil/index/spielbericht/2361943' },
        ],
      },
      {
        id: 'wales-2012', opponent: 'Wales', opponentLogo: '/logos/football/wales.svg',
        date: '2012-05-27', competition: 'Friendly', score: { team: 2, opponent: 0 },
        stadium: 'MetLife Stadium', location: 'East Rutherford, New Jersey', photos: [],
        goals: [
          { minute: '43', scorer: 'Aldo de Nigris', side: 'team', assist: 'Severo Meza' },
          { minute: '88', scorer: 'Aldo de Nigris', side: 'team', assist: 'Édgar Andrade' },
        ],
        sources: [{ label: 'Match record and assists', url: 'https://www.national-football-teams.com/matches/report/8908/Mexico_Wales.html' }],
      },
    ],
  },
]
