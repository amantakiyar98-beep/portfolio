import { strengths } from '../data.js'

export default function Strengths() {
  // mobile: pills scroll left on a loop (list is doubled so the loop is seamless)
  const loop = [...strengths, ...strengths]

  return (
    <section style={{ paddingTop: 20 }}>
      <div className="wrap center">
        <span className="label">How I work</span>
        <h2 className="h2">Beyond <span className="o">the code</span></h2>
        <div className="str-wrap">
          {strengths.map((s) => <span key={s}>{s}</span>)}
        </div>
      </div>
      <div className="str-marquee" aria-hidden="true">
        <div className="str-track">
          {loop.map((s, i) => <span key={i} className={`k${(i % strengths.length) % 3}`}>{s}</span>)}
        </div>
      </div>
    </section>
  )
}
