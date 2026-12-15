import { useEffect, useRef, useState } from 'react'

const LETTERS = 'abcdefghijklmnopqrstuvwxyz'
const SPEED = 50 // ms per frame
const STEP = 1 / 4 // letters revealed per frame

function randomLike(ch) {
  if (!/\p{L}/u.test(ch)) return ch
  const r = LETTERS[Math.floor(Math.random() * LETTERS.length)]
  return ch === ch.toUpperCase() ? r.toUpperCase() : r
}

// Letters shuffle and settle left to right on hover (and once on load).
// Every character reserves the width of its real letter, so the text never
// changes size while it scrambles. Screen readers get the real text.
export default function ScrambleText({ text, delay = 0, className = '' }) {
  const [shown, setShown] = useState(text)
  const timer = useRef(null)

  function start() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    clearInterval(timer.current)
    let iteration = 0
    timer.current = setInterval(() => {
      setShown(
        [...text].map((ch, i) => (ch === ' ' || i < iteration ? ch : randomLike(ch))).join('')
      )
      if (iteration >= text.length) {
        clearInterval(timer.current)
        setShown(text)
      }
      iteration += STEP
    }, SPEED)
  }

  useEffect(() => {
    setShown(text)
    const first = delay > 0 ? setTimeout(start, delay) : null
    return () => {
      clearTimeout(first)
      clearInterval(timer.current)
    }
  }, [text, delay]) // eslint-disable-line react-hooks/exhaustive-deps

  const real = [...text]
  const live = [...shown]
  let i = 0
  const words = text.split(' ').map((word, w) => {
    const chars = [...word].map(ch => {
      const idx = i++
      return (
        <span className="sc" key={idx}>
          <span className="sc-ghost">{ch}</span>
          <span className="sc-live">{live[idx] ?? real[idx]}</span>
        </span>
      )
    })
    i++ // the space
    return (
      <span key={w}>
        {w > 0 && ' '}
        <span className="sc-word">{chars}</span>
      </span>
    )
  })

  return (
    <span className={`scramble ${className}`.trim()} onMouseEnter={start}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{words}</span>
    </span>
  )
}
