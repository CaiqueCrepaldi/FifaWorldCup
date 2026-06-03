import { useState, useEffect, useRef, useMemo } from 'react'
import type { Team } from '../types'
import { TEAMS } from '../data/teams'

const CONFS = ['Todas', 'UEFA', 'CONMEBOL', 'CONCACAF', 'CAF', 'AFC', 'OFC']

interface Props {
  onTeamClick: (team: Team) => void
}

function TeamCard({ team, onTeamClick }: { team: Team; onTeamClick: (t: Team) => void }) {
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = cardRef.current
    if (!el) return
    el.style.opacity = '0'
    el.style.transform = 'translateY(20px)'
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.style.transition = 'opacity 0.4s ease, transform 0.4s ease, box-shadow 0.25s ease, border-color 0.25s ease'
        el.style.opacity = '1'
        el.style.transform = 'none'
        obs.disconnect()
      }
    }, { threshold: 0.04 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <div
      ref={cardRef}
      className="team-card"
      role="button"
      tabIndex={0}
      aria-label={`${team.name} — ${team.confederation} — Grupo ${team.group}`}
      onClick={() => onTeamClick(team)}
      onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onTeamClick(team) } }}
    >
      <div className="team-card-flag-wrap">
        <img
          src={`https://flagcdn.com/w80/${team.flagCode}.png`}
          srcSet={`https://flagcdn.com/w160/${team.flagCode}.png 2x`}
          alt={`Bandeira ${team.name}`}
          className="team-card-flag-img"
          loading="lazy"
          onError={e => { (e.target as HTMLImageElement).style.display = 'none' }}
        />
        <span className="team-card-flag-emoji" aria-hidden="true">{team.flag}</span>
      </div>
      <span className="team-card-name">{team.name}</span>
      <div className="team-card-badges">
        <span className="badge badge-group">Grupo {team.group}</span>
        <span className="badge badge-conf">{team.confederation}</span>
        {team.titles > 0 && (
          <span className="badge badge-titles">🏆 {team.titles}×</span>
        )}
      </div>
    </div>
  )
}

export default function Teams({ onTeamClick }: Props) {
  const [activeConf, setActiveConf] = useState('Todas')
  const [search, setSearch] = useState('')

  const teams = useMemo(() => Object.values(TEAMS), [])

  const filtered = useMemo(() => teams.filter(t => {
    const matchConf = activeConf === 'Todas' || t.confederation === activeConf
    const matchSearch = t.name.toLowerCase().includes(search.toLowerCase())
    return matchConf && matchSearch
  }), [teams, activeConf, search])

  return (
    <section id="selecoes" className="section selecoes-section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">48 classificadas</span>
          <h2 className="section-title">Todas as Seleções</h2>
          <p className="section-desc">Explore o histórico completo de cada seleção classificada para a Copa do Mundo 2026.</p>
        </div>

        <div className="selecoes-controls">
          <div className="search-box">
            <i className="ti ti-search" />
            <input
              type="search"
              id="search-input"
              className="search-input"
              placeholder="Buscar seleção..."
              aria-label="Buscar seleção"
              autoComplete="off"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <div className="conf-filters" role="group" aria-label="Filtrar por confederação">
            {CONFS.map(conf => (
              <button
                key={conf}
                className={`cf-btn${activeConf === conf ? ' active' : ''}`}
                onClick={() => setActiveConf(conf)}
              >
                {conf}
              </button>
            ))}
          </div>
        </div>

        <p className="teams-count-label">
          {filtered.length} seleç{filtered.length === 1 ? 'ão encontrada' : 'ões encontradas'}
        </p>

        <div className="teams-grid" role="list">
          {filtered.map(team => (
            <TeamCard key={team.id} team={team} onTeamClick={onTeamClick} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="no-results">Nenhuma seleção encontrada.</p>
        )}
      </div>
    </section>
  )
}
