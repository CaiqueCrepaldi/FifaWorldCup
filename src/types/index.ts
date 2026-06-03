export interface Team {
  id: string
  name: string
  flag: string
  flagCode: string
  group: string
  confederation: string
  worldCups: number
  titles: number
  titleYears: number[]
  bestResult: string
  appearances: number[]
  legendPlayers: string[]
  history: string
  copa2026: string
  color: string
}

export interface Group {
  teams: string[]
}

export interface HistoryEntry {
  year: number
  host: string
  hostFlag: string
  champion: string
  champFlag: string
  runner: string
  third: string
  teams: number
  topScorer: string
  fact: string
}

export type TeamsMap = Record<string, Team>
export type GroupsMap = Record<string, Group>
