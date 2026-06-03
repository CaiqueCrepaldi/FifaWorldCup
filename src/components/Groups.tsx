import { useEffect, useRef } from 'react'
import type { Team } from '../types'
import { GROUPS } from '../data/groups'
import { TEAMS } from '../data/teams'

interface Props {
  onTeamClick: (team: Team) => void
}

function FlagImg({ code, name }: { code: string; name: string }) {
  return (
    <img
      src={`https://flagcdn.com/w40/${code}.png`}
      srcSet={`https://flagcdn.com/w80/${code}.png 2x`}
      alt={`Bandeira ${name}`}
      className="flag-img flag-img--sm"
      loading="lazy"
      onError={e => { (e.target as HTMLImageElement).style.display = 'none' }}
    />
  )
}

export default function Groups({ onTeamClick }: Props) {
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const cards = gridRef.current?.querySelectorAll<HTMLElement>('.group-card')
    if (!cards?.length) return

    cards.forEach((card, i) => {
      card.style.opacity = '0'
      card.style.transform = 'translateY(28px)'
    })

    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const i = parseInt((entry.target as HTMLElement).dataset.idx ?? '0')
          setTimeout(() => {
            const el = entry.target as HTMLElement
            el.style.transition = 'opacity 0.5s ease, transform 0.5s ease'
            el.style.opacity = '1'
            el.style.transform = 'none'
          }, i * 60)
          obs.unobserve(entry.target)
        }
      })
    }, { threshold: 0.05 })

    cards.forEach((card, i) => {
      card.dataset.idx = String(i)
      obs.observe(card)
    })

    return () => obs.disconnect()
  }, [])

  return (
    <section id="grupos" className="section grupos-section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Fase de grupos</span>
          <h2 className="section-title">Os 12 Grupos</h2>
          <p className="section-desc">Clique em qualquer seleção para ver seu histórico completo na Copa do Mundo.</p>
        </div>
        <div className="groups-grid" ref={gridRef} role="list">
          {Object.entries(GROUPS).map(([letter, group]) => (
            <div key={letter} className="group-card" role="listitem">
              <div className="group-card__header">
                <span className="group-letter">{letter}</span>
                <span className="group-label">Grupo {letter}</span>
              </div>
              <ul className="group-card__teams">
                {group.teams.map(gt => {
                  const fullTeam = TEAMS[gt.id]
                  const isPlayoff = gt.flagCode === ''
                  return (
                    <li
                      key={gt.id}
                      className={`team-row${fullTeam ? '' : ' team-row--no-detail'}`}
                      role={fullTeam ? 'button' : undefined}
                      tabIndex={fullTeam ? 0 : undefined}
                      aria-label={fullTeam ? `Ver histórico de ${gt.name}` : undefined}
                      onClick={() => fullTeam && onTeamClick(fullTeam)}
                      onKeyDown={e => { if (fullTeam && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); onTeamClick(fullTeam) } }}
                    >
                      {isPlayoff
                        ? <span className="flag-img flag-img--sm playoff-badge">?</span>
                        : <FlagImg code={gt.flagCode} name={gt.name} />
                      }
                      <span className="team-row-name">{gt.name}</span>
                      {fullTeam && fullTeam.titles > 0 && (
                        <span className="team-row-titles" title={`${fullTeam.titles}× campeão`}>🏆</span>
                      )}
                      {fullTeam && <i className="ti ti-chevron-right team-row-arrow" aria-hidden="true" />}
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
