import { profile } from '../data.js'

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <span className="label">Got a project in mind?</span>
        <a href={`mailto:${profile.email}`} className="cta-big" data-cursor="Email ↗">
          Let's work<br /><em>together.</em>
        </a>
        <div className="c-grid">
          <a className="c-box" href={`mailto:${profile.email}`}><small>Email</small><b>{profile.email}</b></a>
          <a className="c-box" href={`tel:${profile.phone}`}><small>Phone</small><b>{profile.phone}</b></a>
          <a className="c-box" href={profile.github} target="_blank" rel="noopener noreferrer"><small>GitHub</small><b>@{profile.githubUser}</b></a>
          <div className="c-box"><small>Location</small><b>{profile.location}</b></div>
        </div>
        <footer className="foot">
          <span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
          <span>Frontend &amp; WordPress Developer · United Kingdom</span>
          <a href="#top">Back to top ↑</a>
        </footer>
      </div>
    </section>
  )
}
