import { useEffect, useRef, useState } from 'react'
import { experience, projects, profile, education } from '../data.js'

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

const values = [
  { title: 'Pixel-perfect, every time', desc: 'Designs built exactly as intended, then checked across browsers and devices before launch.' },
  { title: 'Code your team can manage', desc: 'Clean, organised WordPress builds with ACF fields that make updating content simple.' },
  { title: 'Clear communication', desc: 'Regular updates, honest timelines and no jargon, from first brief to launch day.' },
]

export default function About() {
  const now = new Date().getFullYear()
  const years = now - Number(experience[experience.length - 1].years.split(/[–—-]/)[0].trim())
  const facts = [
    { k: 'Based in', v: 'Wolverhampton, UK' },
    { k: 'Right to work', v: 'Full right to work in the UK', ok: true },
    { k: 'Open to', v: 'Permanent, contract & freelance' },
    { k: 'Experience', v: `${years}+ years · ${experience.length} companies` },
    { k: 'Education', v: `${education.degree} · ${education.institution}, ${education.year}` },
    { k: 'Live websites', v: `${profile.liveProjects} delivered · ${projects.length} featured below` },
  ]

  return (
    <section id="about">
      <div className="wrap ab-grid">
        <aside className="ab-side">
          <span className="label">About me</span>
          <div className="ab-facts rv">
            <h3>Quick facts</h3>
            <dl>
              {facts.map((f) => (
                <div key={f.k}>
                  <dt>{f.k}</dt>
                  <dd>{f.ok && <span className="ab-ok" aria-hidden="true">✓</span>}{f.v}</dd>
                </div>
              ))}
            </dl>
            <a href="#contact" className="pill"><span>Get in touch ↗</span></a>
          </div>
        </aside>

        <div className="ab-main">
          <span className="label">About me</span>
          <ScrollText />
          <h3 className="ab-sub">What I bring</h3>
          <div className="ab-values">
            {values.map((v, i) => (
              <div className={`ab-val rv v${i}`} key={v.title}>
                <span className="ab-n">{String(i + 1).padStart(2, '0')}</span>
                <h4>{v.title}</h4>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
