import { projects } from '../data.js'

export default function Projects() {
  return (
    <section id="work" style={{ paddingTop: 40 }}>
      <div className="wrap">
        <div className="work-head">
          <div>
            <span className="label">Selected work</span>
            <h2 className="h2">Recent <span className="o">projects</span></h2>
          </div>
          <p>A selection of live websites I've developed. Click any project to visit the site.</p>
        </div>
        <div className="proj-grid">
          {projects.map((p) => (
            <a key={p.url} className="proj rv" href={p.url} target="_blank" rel="noopener noreferrer">
              <div className="proj-img">
                <img src={`images/projects/${p.img}`} alt={`${p.name} website`} loading="lazy" />
              </div>
              <div className="proj-body">
                <span className="proj-cat">{p.cat}</span>
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
                <span className="proj-link">{p.domain} ↗</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
