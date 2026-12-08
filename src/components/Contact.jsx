import { profile, navLinks } from '../data.js'

const Icon = ({ d }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d}
  </svg>
)
const icons = {
  mail: <Icon d={<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>} />,
  phone: <Icon d={<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />} />,
  pin: <Icon d={<><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" /><circle cx="12" cy="10" r="3" /></>} />,
}

export default function Contact() {
  const cards = [
    { key: 'mail', label: 'Email', value: profile.email, href: `mailto:${profile.email}`, noHover: true },
    { key: 'phone', label: 'Phone', value: profile.phone, href: `tel:${profile.phoneHref}` },
    { key: 'pin', label: 'Location', value: profile.location },
  ]

  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <span className="label">Got a project in mind?</span>
        <a href={`mailto:${profile.email}`} className="cta-big" data-cursor="Email ↗">
          Let's work<br /><em>together.</em>
        </a>

        <div className="c-grid">
          {cards.map((c) => {
            const inner = (
              <>
                <span className="c-ico">{icons[c.key]}</span>
                <span className="c-txt"><small>{c.label}</small><b>{c.value}</b></span>
                {c.href && <span className="c-arrow" aria-hidden="true">↗</span>}
              </>
            )
            return c.href ? (
              <a key={c.key} className={`c-box${c.noHover ? ' no-hover' : ''}`} href={c.href} {...(c.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{inner}</a>
            ) : (
              <div key={c.key} className="c-box">{inner}</div>
            )
          })}
        </div>

        <footer className="foot">
          <div className="foot-top">
            <div className="foot-brand">
              <a href="#top" className="logo"><i>AK</i> {profile.name}</a>
              <p>Frontend &amp; WordPress Developer turning Figma designs into fast, pixel-perfect websites.</p>
              <span className="foot-status"><span className="live" /> Available for new projects</span>
              <span className="foot-rtw"><span aria-hidden="true">✓</span> {profile.rightToWork}</span>
            </div>
            <nav className="foot-links" aria-label="Footer">
              {navLinks.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
            </nav>
            <a href="#top" className="to-top" aria-label="Back to top">↑</a>
          </div>
          <div className="foot-bottom">
            <span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
            <span>Wolverhampton, United Kingdom</span>
          </div>
        </footer>
      </div>
    </section>
  )
}
