import { services } from '../data.js'

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="wrap">
        <span className="label">What I do</span>
        <h2 className="h2">Services built<br />around <span className="o">your business</span></h2>
        <div className="svc">
          {services.map((s, i) => (
            <div className="svc-row" key={s.title}>
              <span className="n">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <span className="ar">↗</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
