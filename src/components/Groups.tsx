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
                {group.teams.map(id => {
                  const t = TEAMS[id]
                  if (!t) return null
                  return (
                    <li
                      key={id}
                      className="team-row"
                      role="button"
                      tabIndex={0}
                      aria-label={`Ver histórico de ${t.name}`}
                      onClick={() => onTeamClick(t)}
                      onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onTeamClick(t) } }}
                    >
                      <FlagImg code={t.flagCode} name={t.name} />
                      <span className="team-row-name">{t.name}</span>
                      {t.titles > 0 && (
                        <span className="team-row-titles" title={`${t.titles}× campeão`}>🏆</span>
                      )}
                      <i className="ti ti-chevron-right team-row-arrow" aria-hidden="true" />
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
