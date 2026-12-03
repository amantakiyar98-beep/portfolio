import { useEffect, useState } from 'react'

export default function Loader() {
  const [count, setCount] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    let n = 0
    let timeout
    const timer = setInterval(() => {
      n = Math.min(100, n + Math.ceil(Math.random() * 12))
      setCount(n)
      if (n === 100) {
        clearInterval(timer)
        timeout = setTimeout(() => {
          setDone(true)
          document.body.classList.add('loaded')
        }, 250)
      }
    }, 45)
    return () => {
      clearInterval(timer)
      clearTimeout(timeout)
    }
  }, [])

  return (
    <div className={`loader${done ? ' done' : ''}`}>
      <span className="ln">{count}</span>
      <small>Aman Kumar — Portfolio ©{new Date().getFullYear()}</small>
    </div>
  )
}
