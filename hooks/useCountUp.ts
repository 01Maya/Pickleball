'use client'
import { useEffect, useState, type RefObject } from 'react'
import { canAnimate } from '@/lib/motion'

/** Counts from 0 to `end` the first time `ref` scrolls into view. Renders `end` when motion is reduced. */
export function useCountUp(end: number, ref: RefObject<HTMLElement | null>, duration = 1200) {
  const [value, setValue] = useState(end)
  useEffect(() => {
    const el = ref.current
    if (!el || !canAnimate()) return
    let raf = 0
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        const t0 = performance.now()
        setValue(0)
        const step = (t: number) => {
          const p = Math.min((t - t0) / duration, 1)
          setValue(Math.round(end * p))
          if (p < 1) raf = requestAnimationFrame(step)
        }
        raf = requestAnimationFrame(step)
      },
      { threshold: 0.1 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [end, ref, duration])
  return value
}
