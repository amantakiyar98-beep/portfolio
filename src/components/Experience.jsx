import { experience } from '../data.js'

const initials = (name) => {
  const words = name.replace(/([a-z])([A-Z])/g, '$1 $2').split(/\s+/)
  return (words.length > 1 ? words.map((w) => w[0]).join('') : name).slice(0, 2).toUpperCase()
}

export default function Experience() {
  // years look like "2018 – 2021" or "2022 – Present"
  const parts = (y) => y.split(/[–—-]/).map((s) => s.trim())
  const first = parts(experience[experience.length - 1].years)[0]
  const end = parts(experience[0].years).pop()
  const last = /present/i.test(end) ? new Date().getFullYear() : end

  return (
    <section id="experience">
      <div className="wrap">
        <div className="xp-head">
          <div>
            <span className="label">Experience</span>
            <h2 className="h2">Where I've <span className="o">worked</span></h2>
          </div>
          <div className="xp-sum">
            <div><b>{Number(last) - Number(first)}+</b><small>Years</small></div>
            <div><b>{experience.length}</b><small>Companies</small></div>
            <div><b>{first}</b><small>Started</small></div>
          </div>
        </div>

        <ol className="xp-line">
          {experience.map((job, i) => (
            <li className={`xp-card rv${i === 0 ? ' latest' : ''}`} key={job.company}>
              <div className="xp-top">
                <span className="xp-logo" aria-hidden="true">{initials(job.company)}</span>
                <div className="xp-title">
                  <h3>{job.company}</h3>
                  <div className="xp-role">{job.role}</div>
                </div>
                <div className="xp-when">
                  <span className="xp-years">{job.years}</span>
                  <small>{job.length}</small>
                </div>
              </div>
              <ul className="xp-points">{job.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
