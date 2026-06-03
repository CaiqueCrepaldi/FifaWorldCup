import { useState, useEffect } from 'react'
import logo2026 from '../assets/logo-2026.svg'

const LINKS = [
  { href: '#contagem', label: 'Contagem' },
  { href: '#sobre', label: 'Torneio' },
  { href: '#grupos', label: 'Grupos' },
  { href: '#selecoes', label: 'Seleções' },
  { href: '#craques', label: 'Craques' },
  { href: '#simulador', label: 'Simulador' },
  { href: '#historia', label: 'História' },
]

export default function Nav() {
  const [visible, setVisible] = useState(false)
  const [active, setActive] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('hero')
    function onScroll() {
      const threshold = (hero?.offsetHeight ?? 600) - 80
      setVisible(window.scrollY > threshold)

      const scrollY = window.scrollY + 100
      const sections = document.querySelectorAll<HTMLElement>('section[id]')
      let current = ''
      sections.forEach(sec => { if (scrollY >= sec.offsetTop) current = sec.id })
      setActive(current)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function smoothScroll(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    e.preventDefault()
    const target = document.querySelector(href)
    if (!target) return
    const navH = document.getElementById('main-nav')?.offsetHeight ?? 62
    const top = target.getBoundingClientRect().top + window.scrollY - (href === '#hero' ? 0 : navH)
    window.scrollTo({ top, behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <nav id="main-nav" className={`main-nav${visible ? ' visible' : ''}`} aria-label="Navegação principal">
      <div className="nav-container">
        <a href="#hero" className="nav-logo" onClick={e => smoothScroll(e, '#hero')} aria-label="Copa do Mundo FIFA 2026 — início">
          <img src={logo2026} alt="FIFA World Cup 2026" className="nav-logo-img" />
        </a>
        <ul className={`nav-links${menuOpen ? ' open' : ''}`} id="nav-links">
          {LINKS.map(l => (
            <li key={l.href}>
              <a
                href={l.href}
                className={active === l.href.slice(1) ? 'active' : ''}
                onClick={e => smoothScroll(e, l.href)}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <button
          className={`nav-hamburger${menuOpen ? ' open' : ''}`}
          id="nav-hamburger"
          aria-label="Abrir menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(o => !o)}
        >
          <span /><span /><span />
        </button>
      </div>
    </nav>
  )
}
