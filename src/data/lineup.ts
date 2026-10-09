export type LineupPosition = 'GK' | 'RB' | 'LCB' | 'RCB' | 'LB' | 'CDM' | 'LCM' | 'RCM' | 'LW' | 'RW' | 'ST'
export type LineupPlayer = {
  id: string
  name: string
  shirtName: string
  position: LineupPosition
  positionLabel: string
  number: number
  captain?: boolean
  coordinates: [number, number]
  note: string | null
}
export type PersonalLineup = { title: string; formation: string; coach: string; players: LineupPlayer[] }

// Coordinates are percentages of the pitch, viewed from our goalkeeper toward attack.
// These are Nestor's chosen positions, not the players' usual positions.
export const personalLineup: PersonalLineup = {
  title: 'My all-time XI',
  formation: '4-3-3',
  coach: 'Pep Guardiola',
  players: [
    { id: 'neuer', name: 'Manuel Neuer', shirtName: 'Neuer', position: 'GK', positionLabel: 'Goalkeeper', number: 1, coordinates: [50, 88], note: null },
    { id: 'ramos', name: 'Sergio Ramos', shirtName: 'Ramos', position: 'LB', positionLabel: 'Left back', number: 3, coordinates: [13, 68], note: null },
    { id: 'cubarsi', name: 'Pau Cubarsí', shirtName: 'Cubarsí', position: 'LCB', positionLabel: 'Left centre-back', number: 5, coordinates: [37.5, 71], note: null },
    { id: 'moreno', name: 'Héctor Moreno', shirtName: 'Moreno', position: 'RCB', positionLabel: 'Right centre-back', number: 15, coordinates: [62.5, 71], note: null },
    { id: 'marquez', name: 'Rafa Márquez', shirtName: 'Márquez', position: 'RB', positionLabel: 'Right back', number: 4, captain: true, coordinates: [87, 68], note: null },
    { id: 'de-jong', name: 'Frenkie de Jong', shirtName: 'De Jong', position: 'CDM', positionLabel: 'Defensive midfield', number: 21, coordinates: [50, 50], note: null },
    { id: 'pedri', name: 'Pedri', shirtName: 'Pedri', position: 'LCM', positionLabel: 'Left central midfield', number: 16, coordinates: [26, 36], note: null },
    { id: 'iniesta', name: 'Andrés Iniesta', shirtName: 'Iniesta', position: 'RCM', positionLabel: 'Right central midfield', number: 8, coordinates: [74, 36], note: null },
    { id: 'neymar', name: 'Neymar', shirtName: 'Neymar', position: 'LW', positionLabel: 'Left wing', number: 11, coordinates: [19, 16], note: null },
    { id: 'chicharito', name: 'Chicharito', shirtName: 'Chicharito', position: 'ST', positionLabel: 'Striker', number: 14, coordinates: [50, 12], note: null },
    { id: 'messi', name: 'Lionel Messi', shirtName: 'Messi', position: 'RW', positionLabel: 'Right wing', number: 10, coordinates: [81, 16], note: null },
  ],
}
