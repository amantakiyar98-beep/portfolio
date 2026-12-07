import { useRef, useState } from 'react'

// Tracks which slide of a horizontally scrolling track is in view (mobile sliders).
export default function useCarousel(count) {
  const ref = useRef(null)
  const [active, setActive] = useState(0)

  const onScroll = () => {
    const track = ref.current
    const first = track?.firstElementChild
    if (!first) return
    const step = first.offsetWidth + parseFloat(getComputedStyle(track).columnGap || 0)
    // at the very end, the last slide may not be able to snap to the start
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4
    setActive(atEnd ? count - 1 : Math.min(count - 1, Math.round(track.scrollLeft / step)))
  }

  const goTo = (i) => {
    const track = ref.current
    const slide = track?.children[i]
    if (slide) track.scrollTo({ left: slide.offsetLeft - track.offsetLeft, behavior: 'smooth' })
  }

  return { ref, active, onScroll, goTo }
}

export function SliderNav({ count, active, goTo, dark = false }) {
  const pad = (n) => String(n).padStart(2, '0')
  return (
    <div className={`snav${dark ? ' dark' : ''}`} aria-hidden="true">
      <span className="snav-count"><b>{pad(active + 1)}</b> / {pad(count)}</span>
      <div className="snav-dots">
        {Array.from({ length: count }, (_, i) => (
          <button key={i} className={i === active ? 'on' : ''} onClick={() => goTo(i)} tabIndex={-1} />
        ))}
      </div>
      <span className="snav-hint">Swipe →</span>
    </div>
  )
}
