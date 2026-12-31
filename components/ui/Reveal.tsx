'use client'
import { useLayoutEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import { canAnimate } from '@/lib/motion'

type Props = { children: ReactNode; delay?: number; className?: string; style?: CSSProperties }

/**
 * Fades and slides its children in once, when scrolled into view.
 * Styles live in globals.css (.reveal). The hidden state is applied before first
 * paint, so content never flashes visible and then disappears.
 */
export default function Reveal({ children, delay = 0, className = '', style }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el || !canAnimate()) return
    el.classList.add('rv')
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        el.classList.add('in')
        io.disconnect()
      },
      { threshold: 0.1 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`reveal ${className}`.trim()}
      style={{ ...style, ['--d' as string]: `${delay}s` }}
    >
      {children}
    </div>
  )
}
