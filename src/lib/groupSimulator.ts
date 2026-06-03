import { GROUPS } from '../data/groups'

/* =========================================================================
 * Simulador da Fase de Grupos — Copa do Mundo 2026
 * Motor puro (sem React): processa placares e calcula classificação aplicando
 * estritamente os critérios de desempate oficiais da FIFA.
 * ========================================================================= */

export interface MatchScore {
  homeGoals: number | null
  awayGoals: number | null
}

export interface GroupMatch {
  homeId: string
  awayId: string
  homeName: string
  awayName: string
  homeFlag: string
  awayFlag: string
}

export interface TeamStanding {
  id: string
  name: string
  flagCode: string
  group: string
  played: number
  won: number
  drawn: number
  lost: number
  goalsFor: number
  goalsAgainst: number
  goalDiff: number
  points: number
  fairPlay: number
  position: number // 1..4 dentro do grupo
}

export interface GroupOutput {
  group: string
  standings: TeamStanding[]
  first: TeamStanding
  second: TeamStanding
  third: TeamStanding
}

export interface SimulationOutput {
  groups: Record<string, GroupOutput>
  thirdsRanking: TeamStanding[]
  qualifiedThirds: TeamStanding[]
  complete: boolean
}

/* -------------------------------------------------------------------------
 * Utilitário: hash estável (FNV-1a). Usado para gerar Fair Play "mockado" e
 * o sorteio (fallback final) de forma DETERMINÍSTICA — mesma entrada, mesma
 * ordem, evitando resultados que mudam a cada render.
 * ------------------------------------------------------------------------- */
function hashStr(s: string): number {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

/** Fair Play mockado por seleção (0–7). Menor = melhor (menos cartões). */
function mockFairPlay(id: string): number {
  return hashStr(id + '#fp') % 8
}

/* -------------------------------------------------------------------------
 * Gera as 6 partidas (turno único) de um grupo de 4 seleções.
 * MD1: (0×1)(2×3) · MD2: (0×2)(1×3) · MD3: (0×3)(1×2)
 * ------------------------------------------------------------------------- */
const MATCH_ORDER: [number, number][] = [
  [0, 1], [2, 3], [0, 2], [1, 3], [0, 3], [1, 2],
]

export function generateGroupMatches(letter: string): GroupMatch[] {
  const teams = GROUPS[letter].teams
  return MATCH_ORDER.map(([i, j]) => ({
    homeId: teams[i].id,
    awayId: teams[j].id,
    homeName: teams[i].name,
    awayName: teams[j].name,
    homeFlag: teams[i].flagCode,
    awayFlag: teams[j].flagCode,
  }))
}

function isPlayed(s: MatchScore | undefined): s is { homeGoals: number; awayGoals: number } {
  return !!s && s.homeGoals != null && s.awayGoals != null
}

/* -------------------------------------------------------------------------
 * Critérios de desempate por confronto direto (mini-tabela apenas entre os
 * times empatados): pontos → saldo → gols pró nos jogos entre eles.
 * ------------------------------------------------------------------------- */
function breakTie(
  cluster: TeamStanding[],
  matches: GroupMatch[],
  scores: MatchScore[],
): TeamStanding[] {
  const ids = new Set(cluster.map(t => t.id))
  const h2h: Record<string, { pts: number; gd: number; gf: number }> = {}
  cluster.forEach(t => (h2h[t.id] = { pts: 0, gd: 0, gf: 0 }))

  matches.forEach((m, i) => {
    const s = scores[i]
    if (!isPlayed(s)) return
    if (!ids.has(m.homeId) || !ids.has(m.awayId)) return
    const H = h2h[m.homeId]
    const A = h2h[m.awayId]
    H.gf += s.homeGoals; H.gd += s.homeGoals - s.awayGoals
    A.gf += s.awayGoals; A.gd += s.awayGoals - s.homeGoals
    if (s.homeGoals > s.awayGoals) H.pts += 3
    else if (s.homeGoals < s.awayGoals) A.pts += 3
    else { H.pts += 1; A.pts += 1 }
  })

  return [...cluster].sort((a, b) => {
    const ha = h2h[a.id], hb = h2h[b.id]
    if (hb.pts !== ha.pts) return hb.pts - ha.pts          // 3. confronto direto: pontos
    if (hb.gd !== ha.gd) return hb.gd - ha.gd              // 4. confronto direto: saldo
    if (hb.gf !== ha.gf) return hb.gf - ha.gf              // 5. confronto direto: gols pró
    if (a.fairPlay !== b.fairPlay) return a.fairPlay - b.fairPlay // 6. fair play (menor)
    return hashStr(a.id) - hashStr(b.id)                   // 7. sorteio (determinístico)
  })
}

function tiedOverall(a: TeamStanding, b: TeamStanding): boolean {
  return a.points === b.points && a.goalDiff === b.goalDiff && a.goalsFor === b.goalsFor
}

/* -------------------------------------------------------------------------
 * Calcula a classificação de UM grupo a partir dos placares informados.
 * Ordem: 1.pontos 2.saldo 3.gols pró → (empate) confronto direto → fair play → sorteio
 * ------------------------------------------------------------------------- */
export function computeStandings(
  letter: string,
  matches: GroupMatch[],
  scores: MatchScore[],
): TeamStanding[] {
  const teams = GROUPS[letter].teams
  const stats: Record<string, TeamStanding> = {}

  teams.forEach(t => {
    stats[t.id] = {
      id: t.id, name: t.name, flagCode: t.flagCode, group: letter,
      played: 0, won: 0, drawn: 0, lost: 0,
      goalsFor: 0, goalsAgainst: 0, goalDiff: 0, points: 0,
      fairPlay: mockFairPlay(t.id), position: 0,
    }
  })

  matches.forEach((m, i) => {
    const s = scores[i]
    if (!isPlayed(s)) return
    const h = stats[m.homeId]
    const a = stats[m.awayId]
    h.played++; a.played++
    h.goalsFor += s.homeGoals; h.goalsAgainst += s.awayGoals
    a.goalsFor += s.awayGoals; a.goalsAgainst += s.homeGoals
    if (s.homeGoals > s.awayGoals) { h.won++; h.points += 3; a.lost++ }
    else if (s.homeGoals < s.awayGoals) { a.won++; a.points += 3; h.lost++ }
    else { h.drawn++; a.drawn++; h.points++; a.points++ }
  })

  Object.values(stats).forEach(t => { t.goalDiff = t.goalsFor - t.goalsAgainst })

  // Ordenação primária por pontos → saldo → gols pró
  const primary = Object.values(stats).sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points
    if (b.goalDiff !== a.goalDiff) return b.goalDiff - a.goalDiff
    return b.goalsFor - a.goalsFor
  })

  // Resolve empates por clusters (times iguais em pontos+saldo+gols pró)
  const result: TeamStanding[] = []
  let i = 0
  while (i < primary.length) {
    let j = i + 1
    while (j < primary.length && tiedOverall(primary[i], primary[j])) j++
    const cluster = primary.slice(i, j)
    result.push(...(cluster.length > 1 ? breakTie(cluster, matches, scores) : cluster))
    i = j
  }

  result.forEach((t, idx) => { t.position = idx + 1 })
  return result
}

/* -------------------------------------------------------------------------
 * Ranking unificado dos 12 terceiros colocados → 8 melhores se classificam.
 * Ordem: 1.pontos 2.saldo 3.gols pró 4.fair play 5.sorteio
 * ------------------------------------------------------------------------- */
export function rankThirds(thirds: TeamStanding[]): {
  ranked: TeamStanding[]
  qualified: TeamStanding[]
} {
  const ranked = [...thirds].sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points
    if (b.goalDiff !== a.goalDiff) return b.goalDiff - a.goalDiff
    if (b.goalsFor !== a.goalsFor) return b.goalsFor - a.goalsFor
    if (a.fairPlay !== b.fairPlay) return a.fairPlay - b.fairPlay
    return hashStr(a.id) - hashStr(b.id)
  })
  return { ranked, qualified: ranked.slice(0, 8) }
}

/* -------------------------------------------------------------------------
 * Orquestrador: recebe os placares de todos os grupos e devolve o objeto
 * estruturado com 1º/2º/3º de cada grupo e os 8 terceiros classificados.
 * ------------------------------------------------------------------------- */
export function simulateGroupStage(
  scoresByGroup: Record<string, MatchScore[]>,
  matchesByGroup: Record<string, GroupMatch[]>,
): SimulationOutput {
  const groups: Record<string, GroupOutput> = {}
  let complete = true

  for (const letter of Object.keys(GROUPS)) {
    const matches = matchesByGroup[letter]
    const scores = scoresByGroup[letter]
    const standings = computeStandings(letter, matches, scores)
    if (!scores.every(isPlayed)) complete = false
    groups[letter] = {
      group: letter,
      standings,
      first: standings[0],
      second: standings[1],
      third: standings[2],
    }
  }

  const thirds = Object.keys(GROUPS).map(l => groups[l].third)
  const { ranked, qualified } = rankThirds(thirds)

  return { groups, thirdsRanking: ranked, qualifiedThirds: qualified, complete }
}
