import { marqueeItems, profile } from '../data.js'

export default function Hero() {
  const loop = [...marqueeItems, ...marqueeItems]
  return (
    <section className="hero2" id="top">
      <div className="wrap hero2-grid">
        <div className="hero2-text">
          <div className="chips">
            <span className="chip"><span className="live" /> <span className="lg">Available for permanent, contract &amp; freelance roles</span><span className="sm">Open to new roles</span></span>
            <span className="chip rtw"><span aria-hidden="true">✓</span> <span className="lg">{profile.rightToWork}</span><span className="sm">Full UK right to work</span></span>
          </div>
          <p className="hello">Hello, I'm</p>
          <h1>Aman Kumar</h1>
          <h2 className="role-line">Frontend &amp; <span>WordPress</span> Developer</h2>
          <p className="intro">
            Based in Wolverhampton, UK. I turn Figma designs into fast, responsive and pixel-perfect
            websites, with eight years of experience helping businesses grow online.
          </p>
          <div className="hero2-btns">
            <a href="#work" className="pill"><span>View my work ↓</span></a>
            <a href="#contact" className="pill outline"><span>Contact me</span></a>
          </div>
          <div className="hero2-stats">
            <div><b>8+</b><small>Years' experience</small></div>
            <div><b>3</b><small>Companies</small></div>
            <div><b>{profile.liveProjects}</b><small>Live projects</small></div>
          </div>
        </div>
        <div className="hero2-photo">
          <div className="ph"><img src="images/aman.webp" alt="Portrait of Aman Kumar" /></div>
          <div className="tagcard t1"><b>WordPress</b><small>Theme development</small></div>
          <div className="tagcard t2"><b>Figma → Web</b><small>Pixel-perfect</small></div>
        </div>
      </div>

      <div className="marquee straight">
        <div className="mtrack">
          {loop.map((item, i) => <span key={i}>{item}</span>)}
        </div>
      </div>
    </section>
  )
}
