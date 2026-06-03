import React, { useEffect, useRef, useState } from 'react'
import logo2026 from '../assets/logo-2026.svg'

interface StatItem { count: number; label: string }
const STATS: StatItem[] = [
  { count: 48, label: 'Seleções' },
  { count: 12, label: 'Grupos' },
  { count: 104, label: 'Jogos' },
  { count: 3, label: 'Países-sede' },
]

function useCounter(target: number, duration = 1400, active: boolean) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!active) return
    let start: number | null = null
    const step = (ts: number) => {
      if (!start) start = ts
      const progress = Math.min((ts - start) / duration, 1)
      setValue(Math.floor(progress * target))
      if (progress < 1) requestAnimationFrame(step)
      else setValue(target)
    }
    requestAnimationFrame(step)
  }, [target, duration, active])
  return value
}

function HostFlag({ code, name }: { code: string; name: string }) {
  return (
    <img
      src={`https://flagcdn.com/w40/${code}.png`}
      srcSet={`https://flagcdn.com/w80/${code}.png 2x`}
      width={24}
      height={16}
      alt={name}
      className="hero-host-flag"
      onError={e => { (e.target as HTMLImageElement).style.display = 'none' }}
    />
  )
}

function StatCounter({ count, label }: StatItem) {
  const [active, setActive] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const value = useCounter(count, 1400, active)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setActive(true); obs.disconnect() } },
      { threshold: 0.5 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <div className="hero-stat-item" ref={ref}>
      <span className="hero-stat-num">{value}</span>
      <span className="hero-stat-lbl">{label}</span>
    </div>
  )
}

export default function Hero() {
  function smoothScroll(e: React.MouseEvent<HTMLAnchorElement>) {
    e.preventDefault()
    const target = document.querySelector('#sobre')
    if (!target) return
    const navH = document.getElementById('main-nav')?.offsetHeight ?? 62
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - navH, behavior: 'smooth' })
  }

  return (
    <section id="hero" className="hero">
      <div className="hero-bg-pattern" aria-hidden="true" />
      <img src={logo2026} className="hero-watermark" alt="" aria-hidden="true" />
      <div className="hero-overlay" aria-hidden="true" />
      <div className="hero-content">
        <div className="hero-badge hero-anim">
          <i className="ti ti-trophy-filled" />
          FIFA WORLD CUP 2026
        </div>
        <h1 className="hero-title hero-anim hero-anim--d1">
          COPA DO<br />MUNDO<br /><span className="hero-year">2026</span>
        </h1>
        <p className="hero-subtitle hero-anim hero-anim--d2">
          <span className="hero-hosts">
            <span className="hero-host"><HostFlag code="us" name="Estados Unidos" /> Estados Unidos</span>
            <span className="dot">·</span>
            <span className="hero-host"><HostFlag code="ca" name="Canadá" /> Canadá</span>
            <span className="dot">·</span>
            <span className="hero-host"><HostFlag code="mx" name="México" /> México</span>
          </span>
          <span className="hero-dates">11 de junho — 19 de julho de 2026</span>
        </p>
        <div className="hero-stats hero-anim hero-anim--d3">
          {STATS.map((s, i) => (
            <React.Fragment key={s.label}>
              {i > 0 && <div className="hero-stat-sep" />}
              <StatCounter {...s} />
            </React.Fragment>
          ))}
        </div>
        <a href="#sobre" className="hero-cta hero-anim hero-anim--d4" onClick={smoothScroll}>
          Explorar o torneio
          <i className="ti ti-arrow-down" />
        </a>
      </div>
      <div className="hero-scroll-hint" aria-hidden="true">
        <div className="scroll-bar" />
      </div>
    </section>
  )
}
