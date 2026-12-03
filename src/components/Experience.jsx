import { experience } from '../data.js'

export default function Experience() {
  return (
    <section id="experience">
      <div className="wrap">
        <span className="label">Experience</span>
        <h2 className="h2">Where I've <span className="o">worked</span></h2>
        <div className="exp">
          {experience.map((job) => (
            <div className="job rv" key={job.company}>
              <div>
                <h3>{job.company}</h3>
                <div className="role">{job.role}</div>
              </div>
              <ul>{job.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
              <div className="yr">{job.years}<small>{job.length}</small></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
