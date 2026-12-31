'use client'
import { useRef } from 'react'
import Reveal from './ui/Reveal'
import BallButton from './ui/BallButton'
import { useCountUp } from '@/hooks/useCountUp'
import { whatsappLink } from '@/lib/content'

type Props = {
  name: string
  price: number
  note: string
  timing: string
  days: string
  featured?: boolean
  delay?: number
}

/** One pricing card. Styles come from <Membership>. */
export default function PlanCard({
  name,
  price,
  note,
  timing,
  days,
  featured = false,
  delay = 0,
}: Props) {
  const ref = useRef<HTMLElement>(null)
  const shown = useCountUp(price, ref)
  const formatted = price.toLocaleString('en-IN')

  return (
    <Reveal delay={delay} className="plan-cell">
      <article ref={ref} className={`plan${featured ? ' plan-featured' : ''}`}>
        <h3>{name}</h3>
        {/* The animated number is hidden from screen readers; they read the final price instead. */}
        <p className="plan-price">
          <span className="sr-only">₹{formatted} per hour</span>
          <span aria-hidden="true">₹{shown.toLocaleString('en-IN')}</span>
        </p>
        <p className="plan-unit" aria-hidden="true">
          per hour
        </p>
        <p className="plan-note">{note}</p>
        <dl className="plan-meta">
          <div>
            <dt>Hours</dt>
            <dd>{timing}</dd>
          </div>
          <div>
            <dt>Days</dt>
            <dd>{days}</dd>
          </div>
        </dl>
        <div className="plan-cta">
          <BallButton
            href={whatsappLink(`Hi PickleClub! I'd like to book the ${name} plan.`)}
            external
            size="sm"
            variant={featured ? 'solid' : 'outline'}
          >
            Book {name}
          </BallButton>
        </div>
      </article>
    </Reveal>
  )
}
