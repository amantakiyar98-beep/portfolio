import { skills } from '../data.js'

export default function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="wrap">
        <span className="label">Toolkit</span>
        <h2 className="h2">Skills &amp; <span className="o">tools</span></h2>
        <div className="bento">
          {skills.map((s) => (
            <div className={`b ${s.cls} rv`} key={s.title}>
              <span className="ico">{s.icon}</span>
              <h4>{s.title}</h4>
              <ul>{s.items.map((it) => <li key={it}>{it}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
