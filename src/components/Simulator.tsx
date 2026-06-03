import { useState, useMemo } from 'react'
import { GROUPS } from '../data/groups'
import {
  generateGroupMatches,
  computeStandings,
  rankThirds,
  type MatchScore,
  type TeamStanding,
} from '../lib/groupSimulator'

interface SimTeam {
  id: string
  name: string
  flagCode: string
  group: string
}

function toSimTeam(s: TeamStanding): SimTeam {
  return { id: `${s.group}_${s.id}`, name: s.name, flagCode: s.flagCode, group: s.group }
}

// R32 bracket: [homeSource, awaySource] — source = "A1" | "B2" | "3rd_X"
const R32_PAIRS: [string, string][] = [
  ['A1', 'B2'], ['C1', 'D2'], ['E1', 'F2'], ['G1', 'H2'],
  ['I1', 'J2'], ['K1', 'L2'], ['B1', 'A2'], ['D1', 'C2'],
  ['F1', 'E2'], ['H1', 'G2'], ['J1', 'I2'], ['L1', 'K2'],
  ['3rd_0', '3rd_1'], ['3rd_2', '3rd_3'],
  ['3rd_4', '3rd_5'], ['3rd_6', '3rd_7'],
]

type Phase = 'groups' | 'thirds' | 'bracket'

interface GroupResult {
  first: SimTeam | null
  second: SimTeam | null
}

function resolveSource(
  src: string,
  groupResults: Record<string, GroupResult>,
  thirdQualifiers: SimTeam[],
): SimTeam | null {
  if (src.startsWith('3rd_')) {
    const idx = parseInt(src.replace('3rd_', ''))
    return thirdQualifiers[idx] ?? null
  }
  const letter = src[0]
  const pos = src[1]
  const gr = groupResults[letter]
  if (!gr) return null
  return pos === '1' ? gr.first : gr.second
}

function FlagSm({ code, name, className = 'sim-flag-sm' }: { code: string; name: string; className?: string }) {
  if (!code) return <span className={`${className} sim-flag-sm--po`}>?</span>
  return (
    <img
      src={`https://flagcdn.com/w40/${code}.png`}
      alt={name}
      className={className}
      onError={e => { (e.target as HTMLImageElement).style.display = 'none' }}
    />
  )
}

function TeamChip({ team, onClick, selected, dimmed }: {
  team: SimTeam | null
  onClick?: () => void
  selected?: boolean
  dimmed?: boolean
}) {
  if (!team) return (
    <div className="sim-chip sim-chip--empty">
      <span className="sim-chip-flag sim-chip-flag--placeholder">?</span>
      <span className="sim-chip-name">A definir</span>
    </div>
  )
  const isPlayoff = team.flagCode === ''
  return (
    <div
      className={`sim-chip${selected ? ' sim-chip--selected' : ''}${dimmed ? ' sim-chip--dimmed' : ''}${onClick ? ' sim-chip--clickable' : ''}`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={e => { if (onClick && (e.key === 'Enter' || e.key === ' ')) onClick() }}
    >
      {isPlayoff
        ? <span className="sim-chip-flag sim-chip-flag--placeholder">{team.name.slice(-1)}</span>
        : <img
            src={`https://flagcdn.com/w40/${team.flagCode}.png`}
            alt={team.name}
            className="sim-chip-flag"
            onError={e => { (e.target as HTMLImageElement).style.display = 'none' }}
          />
      }
      <span className="sim-chip-name">{team.name}</span>
    </div>
  )
}

function MatchCard({ teamA, teamB, winner, onPick }: {
  teamA: SimTeam | null
  teamB: SimTeam | null
  winner: SimTeam | null
  onPick: (team: SimTeam) => void
}) {
  const canPick = teamA && teamB
  return (
    <div className="sim-match">
      <TeamChip
        team={teamA}
        selected={winner?.id === teamA?.id}
        dimmed={!!winner && winner.id !== teamA?.id}
        onClick={canPick ? () => onPick(teamA!) : undefined}
      />
      <span className="sim-match-vs">vs</span>
      <TeamChip
        team={teamB}
        selected={winner?.id === teamB?.id}
        dimmed={!!winner && winner.id !== teamB?.id}
        onClick={canPick ? () => onPick(teamB!) : undefined}
      />
    </div>
  )
}

const GROUP_KEYS = Object.keys(GROUPS)

function emptyScores(): Record<string, MatchScore[]> {
  return Object.fromEntries(
    GROUP_KEYS.map(l => [l, Array.from({ length: 6 }, () => ({ homeGoals: null, awayGoals: null }))]),
  )
}

export default function Simulator() {
  const [phase, setPhase] = useState<Phase>('groups')
  const [scores, setScores] = useState<Record<string, MatchScore[]>>(emptyScores)

  // Mata-mata (escolha manual dos vencedores)
  const [r32, setR32] = useState<(SimTeam | null)[]>(Array(16).fill(null))
  const [r16, setR16] = useState<(SimTeam | null)[]>(Array(8).fill(null))
  const [qf, setQf] = useState<(SimTeam | null)[]>(Array(4).fill(null))
  const [sf, setSf] = useState<(SimTeam | null)[]>(Array(2).fill(null))
  const [champion, setChampion] = useState<SimTeam | null>(null)
  const [terceiro, setTerceiro] = useState<SimTeam | null>(null)

  // Partidas de cada grupo (constante)
  const matchesByGroup = useMemo(
    () => Object.fromEntries(GROUP_KEYS.map(l => [l, generateGroupMatches(l)])),
    [],
  )

  // Classificação calculada de cada grupo (reativa aos placares)
  const standingsByGroup = useMemo(() => {
    const out: Record<string, TeamStanding[]> = {}
    for (const l of GROUP_KEYS) out[l] = computeStandings(l, matchesByGroup[l], scores[l])
    return out
  }, [scores, matchesByGroup])

  const groupDone = (l: string) => scores[l].every(s => s.homeGoals != null && s.awayGoals != null)
  const allGroupsComplete = useMemo(() => GROUP_KEYS.every(groupDone), [scores])

  // Ranking dos terceiros (motor)
  const thirdsResult = useMemo(() => {
    const thirds = GROUP_KEYS.map(l => standingsByGroup[l][2]).filter(Boolean)
    return rankThirds(thirds)
  }, [standingsByGroup])

  // Saídas para o mata-mata
  const groupResults = useMemo<Record<string, GroupResult>>(() => {
    const out: Record<string, GroupResult> = {}
    for (const l of GROUP_KEYS) {
      const st = standingsByGroup[l]
      out[l] = {
        first: st[0] ? toSimTeam(st[0]) : null,
        second: st[1] ? toSimTeam(st[1]) : null,
      }
    }
    return out
  }, [standingsByGroup])

  const thirdQualifiers = useMemo(
    () => thirdsResult.qualified.map(toSimTeam),
    [thirdsResult],
  )

  /* ----- edição de placares ----- */
  function setScore(letter: string, idx: number, side: 'homeGoals' | 'awayGoals', raw: string) {
    const value = raw === '' ? null : Math.max(0, Math.min(99, parseInt(raw) || 0))
    setScores(prev => ({
      ...prev,
      [letter]: prev[letter].map((m, i) => (i === idx ? { ...m, [side]: value } : m)),
    }))
  }

  function randomizeGroup(letter: string) {
    setScores(prev => ({
      ...prev,
      [letter]: prev[letter].map(() => ({
        homeGoals: Math.floor(Math.random() * 5),
        awayGoals: Math.floor(Math.random() * 5),
      })),
    }))
  }

  function randomizeAll() {
    setScores(prev =>
      Object.fromEntries(
        GROUP_KEYS.map(l => [
          l,
          prev[l].map(() => ({
            homeGoals: Math.floor(Math.random() * 5),
            awayGoals: Math.floor(Math.random() * 5),
          })),
        ]),
      ),
    )
  }

  function clearAll() {
    setScores(emptyScores())
  }

  /* ----- mata-mata ----- */
  function startBracket() {
    setPhase('bracket')
    setR32(Array(16).fill(null))
    setR16(Array(8).fill(null))
    setQf(Array(4).fill(null))
    setSf(Array(2).fill(null))
    setChampion(null)
    setTerceiro(null)
  }

  function pickR32(i: number, team: SimTeam) { const n = [...r32]; n[i] = team; setR32(n) }
  function pickR16(i: number, team: SimTeam) { const n = [...r16]; n[i] = team; setR16(n) }
  function pickQf(i: number, team: SimTeam) { const n = [...qf]; n[i] = team; setQf(n) }
  function pickSf(i: number, team: SimTeam) { const n = [...sf]; n[i] = team; setSf(n) }

  function getR32Team(src: string) {
    return resolveSource(src, groupResults, thirdQualifiers)
  }

  const r16Teams = useMemo(
    () => Array.from({ length: 8 }, (_, i) => ({ a: r32[i * 2] ?? null, b: r32[i * 2 + 1] ?? null })),
    [r32],
  )
  const qfTeams = useMemo(
    () => Array.from({ length: 4 }, (_, i) => ({ a: r16[i * 2] ?? null, b: r16[i * 2 + 1] ?? null })),
    [r16],
  )
  const sfTeams = useMemo(
    () => [{ a: qf[0] ?? null, b: qf[1] ?? null }, { a: qf[2] ?? null, b: qf[3] ?? null }],
    [qf],
  )

  const finalTeams = { a: sf[0] ?? null, b: sf[1] ?? null }
  const thirdMatch = {
    a: sfTeams[0].a && sfTeams[0].b ? (sf[0] ? (sf[0].id === sfTeams[0].a.id ? sfTeams[0].b : sfTeams[0].a) : null) : null,
    b: sfTeams[1].a && sfTeams[1].b ? (sf[1] ? (sf[1].id === sfTeams[1].a.id ? sfTeams[1].b : sfTeams[1].a) : null) : null,
  }

  function resetAll() {
    setPhase('groups')
    clearAll()
    setR32(Array(16).fill(null))
    setR16(Array(8).fill(null))
    setQf(Array(4).fill(null))
    setSf(Array(2).fill(null))
    setChampion(null)
    setTerceiro(null)
  }

  return (
    <section id="simulador" className="section sim-section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Interativo</span>
          <h2 className="section-title">Simulador da Copa 2026</h2>
          <p className="section-desc">Informe os placares dos jogos de cada grupo — o sistema calcula automaticamente 1º, 2º e 3º colocados pelos critérios oficiais da FIFA e monta o mata-mata.</p>
        </div>

        {/* Phase indicator */}
        <div className="sim-phases">
          {(['groups', 'thirds', 'bracket'] as Phase[]).map((p, i) => (
            <div key={p} className={`sim-phase-step${phase === p ? ' active' : ''}`}>
              <div className="sim-phase-num">{i + 1}</div>
              <span>{p === 'groups' ? 'Fase de Grupos' : p === 'thirds' ? 'Terceiros' : 'Mata-mata'}</span>
            </div>
          ))}
        </div>

        {/* ===== PHASE: GROUPS ===== */}
        {phase === 'groups' && (
          <>
            <div className="sim-help">
              <i className="ti ti-info-circle" />
              Preencha os <strong>placares</strong> das 6 partidas de cada grupo. A tabela é calculada na hora — vitória 3 pts, empate 1, e desempate por saldo, gols pró e confronto direto.
            </div>

            <div className="sim-tools">
              <button className="sim-tool-btn" onClick={randomizeAll}>
                <i className="ti ti-dice-5" /> Sortear todos
              </button>
              <button className="sim-tool-btn sim-tool-btn--ghost" onClick={clearAll}>
                <i className="ti ti-eraser" /> Limpar
              </button>
            </div>

            <div className="sim-groups-grid">
              {GROUP_KEYS.map(letter => {
                const matches = matchesByGroup[letter]
                const standings = standingsByGroup[letter]
                const done = groupDone(letter)
                return (
                  <div key={letter} className={`sim-group-card${done ? ' sim-group-card--done' : ''}`}>
                    <div className="sim-group-header">
                      <span className="sim-group-letter">Grupo {letter}</span>
                      <div className="sim-group-head-right">
                        <button className="sim-mini-btn" onClick={() => randomizeGroup(letter)} title="Sortear resultados deste grupo">
                          <i className="ti ti-dice-5" />
                        </button>
                        {done && <i className="ti ti-circle-check sim-group-check" />}
                      </div>
                    </div>

                    {/* Entrada de placares */}
                    <div className="sim-matches">
                      {matches.map((m, i) => {
                        const sc = scores[letter][i]
                        return (
                          <div key={i} className="sim-mrow">
                            <div className="sim-mteam sim-mteam--home">
                              <span className="sim-mname">{m.homeName}</span>
                              <FlagSm code={m.homeFlag} name={m.homeName} className="sim-mflag" />
                            </div>
                            <input
                              className="sim-score-input"
                              type="number" min={0} max={99} inputMode="numeric"
                              value={sc.homeGoals ?? ''}
                              onChange={e => setScore(letter, i, 'homeGoals', e.target.value)}
                              aria-label={`Gols ${m.homeName}`}
                            />
                            <span className="sim-x">×</span>
                            <input
                              className="sim-score-input"
                              type="number" min={0} max={99} inputMode="numeric"
                              value={sc.awayGoals ?? ''}
                              onChange={e => setScore(letter, i, 'awayGoals', e.target.value)}
                              aria-label={`Gols ${m.awayName}`}
                            />
                            <div className="sim-mteam">
                              <FlagSm code={m.awayFlag} name={m.awayName} className="sim-mflag" />
                              <span className="sim-mname">{m.awayName}</span>
                            </div>
                          </div>
                        )
                      })}
                    </div>

                    {/* Classificação calculada */}
                    <table className="sim-standings">
                      <thead>
                        <tr>
                          <th className="sim-st-pos">#</th>
                          <th className="sim-st-team">Seleção</th>
                          <th>P</th>
                          <th>SG</th>
                          <th>GP</th>
                          <th>Pts</th>
                        </tr>
                      </thead>
                      <tbody>
                        {standings.map(t => (
                          <tr key={t.id} className={`sim-st-row sim-st-row--${t.position <= 2 ? 'q' : t.position === 3 ? 't' : 'o'}`}>
                            <td className="sim-st-pos">{t.position}º</td>
                            <td className="sim-st-team">
                              <FlagSm code={t.flagCode} name={t.name} className="sim-st-flag" />
                              <span className="sim-st-name">{t.name}</span>
                            </td>
                            <td>{t.played}</td>
                            <td>{t.goalDiff > 0 ? `+${t.goalDiff}` : t.goalDiff}</td>
                            <td>{t.goalsFor}</td>
                            <td className="sim-st-pts">{t.points}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )
              })}
            </div>

            <div className="sim-advance">
              <button
                className="sim-advance-btn"
                onClick={() => setPhase('thirds')}
                disabled={!allGroupsComplete}
              >
                <i className="ti ti-arrow-right" />
                {allGroupsComplete ? 'Ver Terceiros Colocados' : 'Preencha todos os grupos'}
              </button>
            </div>
          </>
        )}

        {/* ===== PHASE: THIRDS ===== */}
        {phase === 'thirds' && (
          <>
            <div className="sim-help">
              <i className="ti ti-info-circle" />
              Ranking dos <strong>12 terceiros colocados</strong>. Os <strong>8 melhores</strong> avançam ao mata-mata (pontos → saldo → gols pró → fair play).
            </div>

            <div className="sim-thirds-rank">
              {thirdsResult.ranked.map((t, i) => {
                const qualified = i < 8
                return (
                  <div key={t.id} className={`sim-trank-row${qualified ? ' qualified' : ''}`}>
                    <span className="sim-trank-pos">{i + 1}º</span>
                    <FlagSm code={t.flagCode} name={t.name} className="sim-trank-flag" />
                    <span className="sim-trank-name">{t.name}</span>
                    <span className="sim-trank-group">Grupo {t.group}</span>
                    <span className="sim-trank-stat">{t.points} pts</span>
                    <span className="sim-trank-stat">{t.goalDiff > 0 ? `+${t.goalDiff}` : t.goalDiff} SG</span>
                    <span className={`sim-trank-badge${qualified ? '' : ' out'}`}>
                      {qualified ? <><i className="ti ti-check" /> Classificado</> : 'Eliminado'}
                    </span>
                  </div>
                )
              })}
            </div>

            <div className="sim-advance">
              <button className="sim-back-btn" onClick={() => setPhase('groups')}>
                <i className="ti ti-arrow-left" /> Voltar
              </button>
              <button className="sim-advance-btn" onClick={startBracket}>
                <i className="ti ti-tournament" /> Iniciar Mata-mata
              </button>
            </div>
          </>
        )}

        {/* ===== PHASE: BRACKET ===== */}
        {phase === 'bracket' && (
          <>
            <div className="sim-bracket">
              <div className="sim-round">
                <h3 className="sim-round-title">16-avos de Final</h3>
                <div className="sim-round-grid">
                  {R32_PAIRS.map(([srcA, srcB], i) => (
                    <MatchCard key={i} teamA={getR32Team(srcA)} teamB={getR32Team(srcB)} winner={r32[i]} onPick={team => pickR32(i, team)} />
                  ))}
                </div>
              </div>

              <div className="sim-round">
                <h3 className="sim-round-title">Oitavas de Final</h3>
                <div className="sim-round-grid">
                  {r16Teams.map((m, i) => (
                    <MatchCard key={i} teamA={m.a} teamB={m.b} winner={r16[i]} onPick={team => pickR16(i, team)} />
                  ))}
                </div>
              </div>

              <div className="sim-round">
                <h3 className="sim-round-title">Quartas de Final</h3>
                <div className="sim-round-grid sim-round-grid--sm">
                  {qfTeams.map((m, i) => (
                    <MatchCard key={i} teamA={m.a} teamB={m.b} winner={qf[i]} onPick={team => pickQf(i, team)} />
                  ))}
                </div>
              </div>

              <div className="sim-round">
                <h3 className="sim-round-title">Semifinais</h3>
                <div className="sim-round-grid sim-round-grid--sm">
                  {sfTeams.map((m, i) => (
                    <MatchCard key={i} teamA={m.a} teamB={m.b} winner={sf[i]} onPick={team => pickSf(i, team)} />
                  ))}
                </div>
              </div>

              {(sf[0] || sf[1]) && (
                <div className="sim-round sim-round--final">
                  <h3 className="sim-round-title sim-round-title--final">⚽ Final</h3>
                  <div className="sim-final-wrap">
                    <MatchCard teamA={finalTeams.a} teamB={finalTeams.b} winner={champion} onPick={setChampion} />
                  </div>
                  {champion && (
                    <div className="sim-champion">
                      <div className="sim-champ-trophy">🏆</div>
                      <div className="sim-champ-label">Campeão</div>
                      {champion.flagCode && <img src={`https://flagcdn.com/w80/${champion.flagCode}.png`} alt={champion.name} className="sim-champ-flag" />}
                      <div className="sim-champ-name">{champion.name}</div>
                    </div>
                  )}
                </div>
              )}

              {thirdMatch.a && thirdMatch.b && (
                <div className="sim-round">
                  <h3 className="sim-round-title">Disputa de 3º Lugar</h3>
                  <div className="sim-final-wrap">
                    <MatchCard teamA={thirdMatch.a} teamB={thirdMatch.b} winner={terceiro} onPick={setTerceiro} />
                  </div>
                </div>
              )}
            </div>

            <div className="sim-advance">
              <button className="sim-back-btn" onClick={() => setPhase('thirds')}>
                <i className="ti ti-arrow-left" /> Voltar
              </button>
              <button className="sim-reset-btn" onClick={resetAll}>
                <i className="ti ti-refresh" /> Recomeçar
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
