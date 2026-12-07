import { marqueeItems } from '../data.js'

export default function Hero() {
  const loop = [...marqueeItems, ...marqueeItems]
  return (
    <section className="hero2" id="top">
      <div className="wrap hero2-grid">
        <div className="hero2-text">
          <span className="chip"><span className="live" /> Available for freelance &amp; full-time roles</span>
          <p className="hello">Hello, I'm</p>
          <h1>Aman Kumar</h1>
          <h2 className="role-line">Frontend &amp; <span>WordPress</span> Developer</h2>
          <p className="intro">
            Based in Wolverhampton, UK. I turn Figma designs into fast, responsive and pixel-perfect
            websites — with 8 years of experience helping businesses grow online.
          </p>
          <div className="hero2-btns">
            <a href="#work" className="pill"><span>View my work ↓</span></a>
            <a href="#contact" className="pill outline"><span>Contact me</span></a>
          </div>
          <div className="hero2-stats">
            <div><b>8+</b><small>Years' experience</small></div>
            <div><b>3</b><small>Companies</small></div>
            <div><b>9</b><small>Live projects</small></div>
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
