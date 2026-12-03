import { useEffect, useRef, useState } from 'react'

// [word] = highlighted in blue
const TEXT =
  "I'm a frontend developer who [genuinely] [cares] about the detail. For eight years I've helped businesses turn design concepts into [functional,] [responsive] websites — from custom WordPress themes to WooCommerce and Shopify stores — with clear communication from start to finish."

const WORDS = TEXT.split(' ').map((w) => ({ text: w.replace(/[[\]]/g, ''), hl: /^\[.*\]$/.test(w) }))

function ScrollText() {
  const ref = useRef(null)
  const [lit, setLit] = useState(0)

  useEffect(() => {
    const paint = () => {
      const r = ref.current.getBoundingClientRect()
      const p = Math.min(1, Math.max(0, (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.35)))
      setLit(Math.floor(p * WORDS.length))
    }
    paint()
    addEventListener('scroll', paint, { passive: true })
    return () => removeEventListener('scroll', paint)
  }, [])

  return (
    <p className="scrolltext" ref={ref}>
      {WORDS.map((w, i) => (
        <span key={i}>
          <span className={`w${w.hl ? ' hl' : ''}${i < lit ? ' on' : ''}`}>{w.text}</span>{' '}
        </span>
      ))}
    </p>
  )
}

function Counter({ to, suffix = '' }) {
  const ref = useRef(null)
  const [value, setValue] = useState(0)

  useEffect(() => {
    let timer
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      let v = 0
      timer = setInterval(() => {
        v++
        setValue(v)
        if (v >= to) clearInterval(timer)
      }, 90)
    }, { threshold: 0.3 })
    io.observe(ref.current)
    return () => { io.disconnect(); clearInterval(timer) }
  }, [to])

  return <b ref={ref}>{value}{value >= to ? suffix : ''}</b>
}

export default function About() {
  return (
    <section id="about">
      <div className="wrap">
        <div className="about-grid">
          <div><span className="label">About me</span></div>
          <ScrollText />
        </div>
        <div className="about-cards">
          <div className="acard rv"><Counter to={8} suffix="+" /><p>Years building websites for businesses across many industries.</p></div>
          <div className="acard rv"><Counter to={3} /><p>Agencies &amp; companies — Klynetech, CybernauticsTech, Orion eSolutions.</p></div>
          <div className="acard rv"><Counter to={9} /><p>Live websites featured below — click through and explore them.</p></div>
        </div>
      </div>
    </section>
  )
}
