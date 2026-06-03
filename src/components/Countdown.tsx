import { useEffect, useState } from 'react'

// Abertura: 11/06/2026 às 16h de Brasília (UTC-3). O offset no ISO garante
// o cálculo correto independente do fuso horário do usuário.
const TARGET = new Date('2026-06-11T16:00:00-03:00').getTime()

interface Remaining {
  days: number
  hours: number
  minutes: number
  seconds: number
}

function getRemaining(): Remaining | null {
  const diff = TARGET - Date.now()
  if (diff <= 0) return null
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff % 86_400_000) / 3_600_000),
    minutes: Math.floor((diff % 3_600_000) / 60_000),
    seconds: Math.floor((diff % 60_000) / 1_000),
  }
}

const pad = (n: number) => String(n).padStart(2, '0')

export default function Countdown() {
  const [t, setT] = useState<Remaining | null>(getRemaining)

  useEffect(() => {
    const id = setInterval(() => setT(getRemaining()), 1000)
    return () => clearInterval(id)
  }, [])

  const units = t
    ? [
        { value: String(t.days), label: t.days === 1 ? 'Dia' : 'Dias' },
        { value: pad(t.hours), label: 'Horas' },
        { value: pad(t.minutes), label: 'Minutos' },
        { value: pad(t.seconds), label: 'Segundos' },
      ]
    : []

  return (
    <section id="contagem" className="countdown-section">
      <div className="container">
        <div className="countdown-wrap">
          <span className="countdown-tag">
            <i className="ti ti-clock-hour-4" /> Contagem Regressiva
          </span>

          {t ? (
            <>
              <h2 className="countdown-title">Falta pouco para a bola rolar</h2>
              <div className="countdown-grid">
                {units.map(u => (
                  <div key={u.label} className="cd-box">
                    <span className="cd-num">{u.value}</span>
                    <span className="cd-lbl">{u.label}</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <h2 className="countdown-title countdown-title--live">
              🎉 A Copa do Mundo 2026 começou!
            </h2>
          )}

          <p className="countdown-date">
            <i className="ti ti-calendar-event" />
            Abertura em 11 de junho de 2026 · 16h (horário de Brasília) · México no Estádio Azteca
          </p>
        </div>
      </div>
    </section>
  )
}
