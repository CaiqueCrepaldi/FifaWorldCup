import { useEffect, useCallback } from 'react'
import type { Team } from '../types'
import { PLAYER_WIKI } from '../data/players'
import { usePlayerPhoto } from '../hooks/usePlayerPhoto'

interface Props {
  team: Team
  onClose: () => void
}

function PlayerCard({ name }: { name: string }) {
  const wikiTitle = PLAYER_WIKI[name] ?? name
  const { url, loading } = usePlayerPhoto(wikiTitle)

  const initials = name
    .split(' ')
    .map(n => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <div className="player-card">
      <div className="player-card-photo">
        {loading ? (
          <div className="photo-skeleton" />
        ) : url ? (
          <img src={url} alt={name} loading="lazy" />
        ) : (
          <div className="photo-initials">{initials}</div>
        )}
      </div>
      <span className="player-card-name">{name}</span>
    </div>
  )
}

export default function TeamModal({ team, onClose }: Props) {
  const handleKey = useCallback(
    (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() },
    [onClose]
  )

  useEffect(() => {
    document.addEventListener('keydown', handleKey)
    const btn = document.getElementById('modal-close-btn')
    setTimeout(() => btn?.focus(), 80)
    return () => document.removeEventListener('keydown', handleKey)
  }, [handleKey])

  const cupsVal = team.worldCups === 1 && team.appearances[0] === 2026 ? 'Estreante' : String(team.worldCups)

  return (
    <div
      className="modal-overlay open"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-team-name"
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="modal-container">
        <button
          id="modal-close-btn"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Fechar modal"
        >
          <i className="ti ti-x" />
        </button>

        {/* Header */}
        <div className="modal-header" style={{ '--team-color': team.color } as React.CSSProperties}>
          <div className="modal-flag-wrap">
            <img
              src={`https://flagcdn.com/w160/${team.flagCode}.png`}
              srcSet={`https://flagcdn.com/w320/${team.flagCode}.png 2x`}
              alt={`Bandeira ${team.name}`}
              className="modal-flag-img"
              onError={e => { (e.target as HTMLImageElement).style.display = 'none' }}
            />
            <span className="modal-flag-fallback" aria-hidden="true">{team.flag}</span>
          </div>
          <div className="modal-header-text">
            <h2 className="modal-team-name" id="modal-team-name">{team.name}</h2>
            <p className="modal-meta">Grupo {team.group} · {team.confederation}</p>
          </div>
        </div>

        {/* Stats */}
        <div className="modal-stats-row">
          <div className="modal-stat-box">
            <span className="msb-value">{cupsVal}</span>
            <span className="msb-label">Copas disputadas</span>
          </div>
          <div className="modal-stat-box">
            <span className="msb-value msb-value--small">{team.bestResult}</span>
            <span className="msb-label">Melhor resultado</span>
          </div>
          <div className="modal-stat-box">
            <span className="msb-value">{team.confederation}</span>
            <span className="msb-label">Confederação</span>
          </div>
          <div className="modal-stat-box msb--highlight">
            <span className="msb-value">
              {team.titles > 0 ? `${team.titles}× (${team.titleYears.join(', ')})` : 'Nenhum'}
            </span>
            <span className="msb-label">Títulos mundiais</span>
          </div>
        </div>

        {/* Body */}
        <div className="modal-body">
          <div className="modal-block">
            <h3 className="modal-block-title">
              <i className="ti ti-book-2" /> História na Copa do Mundo
            </h3>
            <p>{team.history}</p>
          </div>

          <div className="modal-block">
            <h3 className="modal-block-title">
              <i className="ti ti-calendar-event" /> Copa 2026
            </h3>
            <p>{team.copa2026}</p>
          </div>

          <div className="modal-block">
            <h3 className="modal-block-title">
              <i className="ti ti-star" /> Jogadores Históricos
            </h3>
            <div className="modal-legends-grid">
              {team.legendPlayers.map(p => (
                <PlayerCard key={p} name={p} />
              ))}
            </div>
          </div>

          <div className="modal-block">
            <h3 className="modal-block-title">
              <i className="ti ti-list-numbers" /> Participações em Copas
            </h3>
            <div className="modal-appearances">
              {team.appearances.map(yr => {
                const isTitle = team.titleYears.includes(yr)
                return (
                  <span
                    key={yr}
                    className={`year-badge${isTitle ? ' year-title' : ''}`}
                    title={isTitle ? '🏆 Campeão' : ''}
                  >
                    {yr}{isTitle ? ' 🏆' : ''}
                  </span>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
