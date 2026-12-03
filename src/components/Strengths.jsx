import { strengths } from '../data.js'

export default function Strengths() {
  return (
    <section style={{ paddingTop: 20 }}>
      <div className="wrap center">
        <span className="label">How I work</span>
        <h2 className="h2">Beyond <span className="o">the code</span></h2>
        <div className="str-wrap">
          {strengths.map((s) => <span key={s}>{s}</span>)}
        </div>
      </div>
    </section>
  )
}
