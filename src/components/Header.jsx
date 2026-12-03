import { useEffect, useState } from 'react'
import { navLinks } from '../data.js'

function useUkTime() {
  const get = () => {
    const now = new Date()
    const time = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', hour: '2-digit', minute: '2-digit' }).format(now)
    const tz = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', timeZoneName: 'short' })
      .formatToParts(now).find((p) => p.type === 'timeZoneName')?.value || 'GMT'
    return { time, tz }
  }
  const [t, setT] = useState(get)
  useEffect(() => {
    const id = setInterval(() => setT(get()), 30000)
    return () => clearInterval(id)
  }, [])
  return t
}

export default function Header() {
  const { time, tz } = useUkTime()
  const [solid, setSolid] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    let last = 0
    const onScroll = () => {
      const y = window.scrollY
      setSolid(y > 40)
      setHidden(y > last && y > 400)
      last = y
    }
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header className={`${solid ? 'solid' : ''} ${hidden ? 'hide' : ''}`}>
        <nav className="wrap">
          <a href="#top" className="logo"><i>AK</i> Aman Kumar</a>
          <div className="nav-mid">
            {navLinks.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <div className="clock">Wolverhampton, UK<br /><b>{time}</b> {tz}</div>
            <a href="#contact" className="pill" data-cursor="Hello!"><span>Let's talk ↗</span></a>
            <button className="menu-btn" aria-label="Open menu" onClick={() => setMenuOpen(true)}>☰</button>
          </div>
        </nav>
      </header>

      <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        <button className="close" aria-label="Close menu" onClick={() => setMenuOpen(false)}>✕</button>
        {navLinks.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}>{l.label}</a>
        ))}
      </div>
    </>
  )
}
