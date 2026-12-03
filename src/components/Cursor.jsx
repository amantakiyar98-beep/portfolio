import { useEffect, useRef, useState } from 'react'

// Smooth-following cursor dot; grows and shows a label over elements with data-cursor
export default function Cursor() {
  const ref = useRef(null)
  const [label, setLabel] = useState('')

  useEffect(() => {
    let mx = 0, my = 0, cx = 0, cy = 0, raf
    const move = (e) => { mx = e.clientX; my = e.clientY }
    const over = (e) => {
      const el = e.target.closest?.('[data-cursor]')
      setLabel(el ? el.dataset.cursor : '')
    }
    const loop = () => {
      cx += (mx - cx) * 0.18
      cy += (my - cy) * 0.18
      if (ref.current) {
        ref.current.style.left = cx + 'px'
        ref.current.style.top = cy + 'px'
      }
      raf = requestAnimationFrame(loop)
    }
    addEventListener('mousemove', move)
    addEventListener('mouseover', over)
    loop()
    return () => {
      removeEventListener('mousemove', move)
      removeEventListener('mouseover', over)
      cancelAnimationFrame(raf)
    }
  }, [])

  return <div ref={ref} className={`cursor${label ? ' big' : ''}`} data-label={label} />
}
