import { services } from '../data.js'
import useCarousel, { SliderNav } from '../useCarousel.jsx'

const paths = {
  wp: <><circle cx="12" cy="12" r="9" /><path d="M3.5 9h17M3.5 15h17M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9s1-6.5 3.5-9z" /></>,
  figma: <><path d="M9 3h3v6H9a3 3 0 0 1 0-6zM12 3h3a3 3 0 0 1 0 6h-3zM9 9h3v6H9a3 3 0 0 1 0-6zM9 15h3v3a3 3 0 1 1-3-3z" /><circle cx="15" cy="12" r="3" /></>,
  cart: <><circle cx="9" cy="20" r="1.4" /><circle cx="18" cy="20" r="1.4" /><path d="M2 3h3l2.6 12.2a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.1L21 7H6" /></>,
  care: <><path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3 17.8V21h3.2l6.3-6.3a4 4 0 0 0 5.2-5.4l-2.6 2.6-2.4-.6-.6-2.4z" /></>,
}

export default function Services() {
  const { ref, active, onScroll, goTo } = useCarousel(services.length)

  return (
    <section className="services" id="services">
      <div className="wrap">
        <div className="sv-head">
          <div>
            <span className="label">What I do</span>
            <h2 className="h2">Services built<br />around <span className="o">your business</span></h2>
          </div>
          <p>From a single landing page to a full WooCommerce store — clean code, fast load times and sites your team can update without calling a developer.</p>
        </div>

        <div className="sv-grid" ref={ref} onScroll={onScroll}>
          {services.map((s, i) => (
            <article className={`sv-card rv sv-${i % 4}`} key={s.title}>
              <div className="sv-top">
                <span className="sv-ico">
                  <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[s.icon]}</svg>
                </span>
                <span className="sv-n">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <ul className="sv-tags">{s.tags.map((t) => <li key={t}>{t}</li>)}</ul>
              <a href="#contact" className="sv-link">Discuss this project <span aria-hidden="true">→</span></a>
            </article>
          ))}
        </div>
        <SliderNav count={services.length} active={active} goTo={goTo} dark />
      </div>
    </section>
  )
}
