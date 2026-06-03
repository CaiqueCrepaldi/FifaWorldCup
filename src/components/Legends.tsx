import { useEffect, useRef } from 'react'
import { usePlayerPhoto } from '../hooks/usePlayerPhoto'

interface LegendEntry {
  rank: number
  name: string
  country: string
  flagCode: string
  wikiTitle: string
  position: string
  copas: string
  achievements: string[]
  quote: string
}

const ALL_TIME: LegendEntry[] = [
  {
    rank: 1, name: 'Pelé', country: 'Brasil', flagCode: 'br',
    wikiTitle: 'Pelé', position: 'Atacante', copas: '1958 · 1962 · 1970',
    achievements: ['3× Campeão Mundial', '12 gols em Copas', 'Único tricampeão como jogador'],
    quote: 'O único jogador a conquistar três Copas — o Rei do Futebol e o maior da história',
  },
  {
    rank: 2, name: 'Lionel Messi', country: 'Argentina', flagCode: 'ar',
    wikiTitle: 'Lionel_Messi', position: 'Meia-atacante', copas: '2006 · 2010 · 2014 · 2018 · 2022',
    achievements: ['Campeão 2022', 'Melhor jogador 2022', '13 gols em 5 Copas', '8× Ballon d\'Or'],
    quote: 'A jornada mais épica do futebol — 5 Copas para conquistar a única taça que faltava',
  },
  {
    rank: 3, name: 'Diego Maradona', country: 'Argentina', flagCode: 'ar',
    wikiTitle: 'Diego_Maradona', position: 'Meia-atacante', copas: '1982 · 1986 · 1990 · 1994',
    achievements: ['Campeão 1986', 'Melhor do torneio 1986', '"Gol do Século" vs Inglaterra'],
    quote: 'A Copa de 1986 foi a Copa de Maradona — carregou a Argentina sozinho nas costas',
  },
  {
    rank: 4, name: 'Ronaldo', country: 'Brasil', flagCode: 'br',
    wikiTitle: 'Ronaldo_(Brazilian_footballer)', position: 'Atacante', copas: '1994 · 1998 · 2002 · 2006',
    achievements: ['2× Campeão (1994 e 2002)', '15 gols — recorde histórico', 'Artilheiro Copa 2002'],
    quote: 'O Fenômeno — 15 gols, duas estrelas no peito e uma carreira que desafiou todos os limites',
  },
  {
    rank: 5, name: 'Zinedine Zidane', country: 'França', flagCode: 'fr',
    wikiTitle: 'Zinedine_Zidane', position: 'Meia', copas: '1998 · 2002 · 2006',
    achievements: ['Campeão 1998', '2 finais de Copa do Mundo', '2× Melhor jogador do torneio'],
    quote: 'Zizou em 1998: dois gols de cabeça na final e a França campeã em casa pela primeira vez',
  },
]

const STARS_2026: LegendEntry[] = [
  {
    rank: 1, name: 'Kylian Mbappé', country: 'França', flagCode: 'fr',
    wikiTitle: 'Kylian_Mbappé', position: 'Atacante', copas: '2018 · 2022 · 2026',
    achievements: ['8 gols em 2022 — artilheiro', 'Hat-trick na final de 2022', 'Campeão em 2018 aos 19 anos'],
    quote: 'O melhor do mundo busca o bicampeonato — e pode entrar definitivamente para a história',
  },
  {
    rank: 2, name: 'Lionel Messi', country: 'Argentina', flagCode: 'ar',
    wikiTitle: 'Lionel_Messi', position: 'Meia-atacante', copas: '2006 · 2010 · 2014 · 2018 · 2022 · 2026',
    achievements: ['Campeão e melhor de 2022', '8× Ballon d\'Or', 'Possivelmente a última Copa'],
    quote: 'O campeão defende o título aos 38 anos — cada partida pode ser a despedida de um deus',
  },
  {
    rank: 3, name: 'Neymar Jr', country: 'Brasil', flagCode: 'br',
    wikiTitle: 'Neymar', position: 'Atacante', copas: '2010 · 2014 · 2018 · 2022 · 2026',
    achievements: ['79 gols pela Seleção', 'Artilheiro histórico do Brasil', 'Retorno após lesão grave'],
    quote: 'O maior artilheiro da história do Brasil chega para a sua última Copa em busca do hexa',
  },
  {
    rank: 4, name: 'Cristiano Ronaldo', country: 'Portugal', flagCode: 'pt',
    wikiTitle: 'Cristiano_Ronaldo', position: 'Atacante', copas: '2006 · 2010 · 2014 · 2018 · 2022 · 2026',
    achievements: ['Artilheiro histórico de Portugal', '5× Bola de Ouro', 'Possivelmente a última Copa'],
    quote: 'CR7 entra em campo pela última vez numa Copa — busca o único título que falta na carreira',
  },
  {
    rank: 5, name: 'Lamine Yamal', country: 'Espanha', flagCode: 'es',
    wikiTitle: 'Lamine_Yamal', position: 'Ponta direita', copas: '2026',
    achievements: ['Euro 2024 aos 16 anos', 'Melhor jovem da Europa 2024', 'Titular do Barcelona'],
    quote: 'O prodígio espanhol — 18 anos e já um dos jogadores mais temidos do planeta',
  },
]

function PlayerPhoto({ wikiTitle, name }: { wikiTitle: string; name: string }) {
  const { url, loading } = usePlayerPhoto(wikiTitle)
  const initials = name.split(' ').map(w => w[0]).slice(0, 2).join('')

  return (
    <div className="lgd-photo">
      {loading && <div className="photo-skeleton" />}
      {!loading && url && <img src={url} alt={name} />}
      {!loading && !url && <div className="photo-initials">{initials}</div>}
    </div>
  )
}

function LegendCard({ player, variant }: { player: LegendEntry; variant: 'history' | '2026' }) {
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = cardRef.current
    if (!el) return
    el.style.opacity = '0'
    el.style.transform = 'translateY(24px)'
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease'
        el.style.opacity = '1'
        el.style.transform = 'none'
        obs.disconnect()
      }
    }, { threshold: 0.08 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <div
      ref={cardRef}
      className={`lgd-card${variant === '2026' ? ' lgd-card--2026' : ''}`}
    >
      <div className="lgd-rank">#{player.rank}</div>

      <PlayerPhoto wikiTitle={player.wikiTitle} name={player.name} />

      <div className="lgd-main">
        <div className="lgd-header">
          <div>
            <h3 className="lgd-name">{player.name}</h3>
            <div className="lgd-meta">
              <img
                src={`https://flagcdn.com/w40/${player.flagCode}.png`}
                srcSet={`https://flagcdn.com/w80/${player.flagCode}.png 2x`}
                width={20} height={14}
                alt={player.country}
                style={{ borderRadius: 2, objectFit: 'cover' }}
                onError={e => { (e.target as HTMLImageElement).style.display = 'none' }}
              />
              <span>{player.country}</span>
              <span className="lgd-sep">·</span>
              <span>{player.position}</span>
              <span className="lgd-sep">·</span>
              <span className="lgd-copas">{player.copas}</span>
            </div>
          </div>
        </div>

        <div className="lgd-achievements">
          {player.achievements.map(a => (
            <span key={a} className="lgd-badge">{a}</span>
          ))}
        </div>

        <p className="lgd-quote">"{player.quote}"</p>
      </div>
    </div>
  )
}

export default function Legends() {
  return (
    <section id="craques" className="section legends-section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Hall da Fama</span>
          <h2 className="section-title">Os Maiores das Copas do Mundo</h2>
          <p className="section-desc">Os jogadores que definiram gerações e gravaram seus nomes para sempre na história do maior torneio do futebol.</p>
        </div>

        <div className="lgd-block">
          <div className="lgd-block-header">
            <div className="lgd-block-icon">
              <i className="ti ti-trophy-filled" />
            </div>
            <div>
              <h3 className="lgd-block-title">Top 5 — Maiores da História</h3>
              <p className="lgd-block-sub">Os ícones que transcenderam o futebol em cada edição que disputaram</p>
            </div>
          </div>
          <div className="lgd-list">
            {ALL_TIME.map(p => <LegendCard key={p.name} player={p} variant="history" />)}
          </div>
        </div>

        <div className="lgd-block lgd-block--2026">
          <div className="lgd-block-header">
            <div className="lgd-block-icon lgd-block-icon--gold">
              <i className="ti ti-star-filled" />
            </div>
            <div>
              <h3 className="lgd-block-title lgd-block-title--gold">Estrelas de 2026</h3>
              <p className="lgd-block-sub">Os favoritos a protagonizar a maior Copa da história e entrar para o hall dos imortais</p>
            </div>
          </div>
          <div className="lgd-list">
            {STARS_2026.map(p => <LegendCard key={p.name} player={p} variant="2026" />)}
          </div>
        </div>
      </div>
    </section>
  )
}
