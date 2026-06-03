import { useScrollReveal } from '../hooks/useScrollReveal'

const PHASES = [
  { icon: 'ti-layout-grid', title: 'Fase de Grupos', desc: '12 grupos × 4 seleções · 48 jogos', count: 48 },
  { icon: 'ti-swords', title: '16-avos de Final', desc: 'Top 2 dos grupos + 8 melhores 3ºs · 16 jogos', count: 32 },
  { icon: 'ti-bolt', title: 'Oitavas de Final', desc: '8 jogos eliminatórios', count: 16 },
  { icon: 'ti-flame', title: 'Quartas de Final', desc: '4 jogos eliminatórios', count: 8 },
  { icon: 'ti-medal', title: 'Semifinais', desc: '2 jogos', count: 4 },
  { icon: 'ti-trophy', title: 'Final', desc: 'MetLife Stadium · 19 jul 2026', count: 2, isFinal: true },
]

const HOSTS = [
  { flagCode: 'us', name: 'Estados Unidos', detail: '11 estádios — 60 jogos', cities: 'Nova York/NJ · Los Angeles · Dallas · São Francisco · Miami · Atlanta · Seattle · Kansas City · Houston · Filadélfia · Boston' },
  { flagCode: 'mx', name: 'México', detail: '3 estádios — 10 jogos', cities: 'Cidade do México · Guadalajara · Monterrey' },
  { flagCode: 'ca', name: 'Canadá', detail: '2 estádios — 13 jogos', cities: 'Toronto · Vancouver' },
]

export default function About() {
  const leftRef = useScrollReveal<HTMLDivElement>()
  const rightRef = useScrollReveal<HTMLDivElement>()
  const hostRef = useScrollReveal<HTMLDivElement>()

  return (
    <section id="sobre" className="section sobre-section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">O torneio</span>
          <h2 className="section-title">Sobre a Copa do Mundo</h2>
          <p className="section-desc">O maior evento esportivo do planeta, realizado de 4 em 4 anos reunindo as melhores seleções do mundo.</p>
        </div>

        <div className="sobre-grid">
          <div className="sobre-text reveal-block" ref={leftRef}>
            <h3>O que é a Copa do Mundo?</h3>
            <p>A Copa do Mundo FIFA é o maior torneio de futebol do planeta, realizado a cada <strong>quatro anos</strong> desde 1930. Reúne as melhores seleções nacionais do mundo em disputa pelo título máximo do futebol.</p>
            <p>Em 2026, o torneio ganha novo formato histórico: pela primeira vez, <strong>48 seleções</strong> participarão, divididas em <strong>12 grupos</strong> de 4 times, aumentando o número de jogos para um recorde de 104.</p>
            <div className="sobre-highlight">
              <i className="ti ti-calendar-event" />
              <div>
                <strong>A cada 4 anos desde 1930</strong>
                <span>22 edições realizadas até 2022 · 23ª edição em 2026</span>
              </div>
            </div>
            <div className="sobre-highlight">
              <i className="ti ti-world" />
              <div>
                <strong>6 confederações continentais</strong>
                <span>UEFA · CONMEBOL · CONCACAF · CAF · AFC · OFC</span>
              </div>
            </div>
          </div>

          <div className="sobre-format reveal-block" ref={rightRef}>
            <h3>Formato do torneio</h3>
            <div className="format-phases">
              {PHASES.map((p, i) => (
                <div key={p.title}>
                  <div className={`phase${p.isFinal ? ' phase--final' : ''}`}>
                    <div className="phase-icon-wrap"><i className={`ti ${p.icon}`} /></div>
                    <div className="phase-info">
                      <strong>{p.title}</strong>
                      <span>{p.desc}</span>
                    </div>
                    <span className="phase-count">{p.count}</span>
                  </div>
                  {i < PHASES.length - 1 && (
                    <div className="phase-connector"><i className="ti ti-arrow-down" /></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="host-section reveal-block" ref={hostRef}>
          <h3 className="sub-title">Países-sede e Estádios</h3>
          <div className="host-grid">
            {HOSTS.map(h => (
              <div className="host-card" key={h.name}>
                <div className="host-top">
                  <img
                    src={`https://flagcdn.com/w80/${h.flagCode}.png`}
                    srcSet={`https://flagcdn.com/w160/${h.flagCode}.png 2x`}
                    width={60} height={42}
                    alt={h.name}
                    style={{ borderRadius: 4, objectFit: 'cover', flexShrink: 0, boxShadow: '0 1px 4px rgba(0,0,0,0.15)' }}
                  />
                  <div>
                    <h4>{h.name}</h4>
                    <p>{h.detail}</p>
                  </div>
                </div>
                <div className="host-cities">{h.cities}</div>
              </div>
            ))}
          </div>
          <div className="final-info">
            <i className="ti ti-trophy-filled" />
            <span><strong>Final:</strong> MetLife Stadium, East Rutherford, Nova Jersey — 19 de julho de 2026</span>
          </div>
        </div>
      </div>
    </section>
  )
}
