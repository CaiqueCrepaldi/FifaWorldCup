import { useEffect, useRef } from 'react'
import { HISTORY } from '../data/history'

export default function History() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const items = containerRef.current?.querySelectorAll<HTMLElement>('.timeline-item')
    if (!items?.length) return

    items.forEach(item => {
      item.style.opacity = '0'
      item.style.transform = 'translateY(20px)'
      item.style.transition = 'opacity 0.5s ease, transform 0.5s ease'
    })

    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target as HTMLElement
          el.style.opacity = '1'
          el.style.transform = 'none'
          obs.unobserve(el)
        }
      })
    }, { threshold: 0.1 })

    items.forEach(item => obs.observe(item))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="historia" className="section historia-section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Desde 1930</span>
          <h2 className="section-title">História da Copa do Mundo</h2>
          <p className="section-desc">92 anos de emoções, gols históricos e momentos inesquecíveis que definiram o futebol mundial.</p>
        </div>
        <div className="timeline" ref={containerRef}>
          {HISTORY.map((edition, i) => {
            const isCurrent = edition.year === 2026
            const isEven = i % 2 === 1

            return (
              <div
                key={edition.year}
                className={`timeline-item${isCurrent ? ' tl-current' : ''}${isEven ? ' tl-even' : ''}`}
              >
                <div className="timeline-dot" />
                <div className="timeline-card">
                  <div className="tl-header">
                    <span className="tl-year">{edition.year}</span>
                    <div className="tl-host">
                      <span className="tl-host-flag">{edition.hostFlag}</span>
                      <span>{edition.host}</span>
                    </div>
                    <span className="tl-teams-count">
                      <i className="ti ti-users" /> {edition.teams} seleções
                    </span>
                  </div>

                  {edition.champion !== '?' ? (
                    <div className="tl-champion-row">
                      <span className="tl-champ-flag">{edition.champFlag}</span>
                      <span className="tl-champ-name">{edition.champion}</span>
                      <span className="tl-champ-label">{isCurrent ? 'A disputar' : 'Campeão'}</span>
                    </div>
                  ) : (
                    <div className="tl-champion-row">
                      <span className="tl-champ-flag">🏆</span>
                      <span className="tl-champ-name tl-champ-pending">Torneio ainda não disputado</span>
                    </div>
                  )}

                  {edition.runner !== '?' && (
                    <span className="tl-sub"><strong>Vice:</strong> {edition.runner}</span>
                  )}
                  {edition.third !== '?' && (
                    <span className="tl-sub"><strong>3º lugar:</strong> {edition.third}</span>
                  )}
                  {edition.topScorer && (
                    <span className="tl-sub">
                      <i className="ti ti-ball-football" /> Artilheiro: {edition.topScorer}
                    </span>
                  )}
                  <p className="tl-fact">{edition.fact}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
