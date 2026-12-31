import type { ReactNode } from 'react'
import Css from './Css'

const css = `
.pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: 56px;
  padding: 0 32px;
  border: 1px solid var(--green);
  border-radius: 999px;
  background: var(--green);
  color: var(--cream);
  font-size: var(--type-body);
  font-weight: var(--weight-semibold);
  line-height: var(--line-body);
  white-space: nowrap;
  transition:
    transform 0.25s,
    background 0.25s,
    border-color 0.25s,
    color 0.25s,
    box-shadow 0.25s;
}

.pill:hover {
  transform: translateY(-2px);
  border-color: var(--green-deep);
  background: var(--green-deep);
  box-shadow: 0 8px 20px rgba(23, 61, 39, 0.22);
}

.pill-outline {
  background: transparent;
  color: var(--green);
}

.pill-outline:hover {
  border-color: var(--green);
  background: var(--green);
  color: var(--cream);
}

.pill-sm {
  min-height: 44px;
  padding: 0 20px;
  font-size: var(--type-secondary);
}

@media (max-width: 560px) {
  .pill:not(.pill-sm) {
    width: 100%;
    max-width: 320px;
  }
}

@media (max-width: 380px) {
  .pill-sm {
    padding: 0 14px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .pill {
    transition: none;
  }

  .pill:hover {
    transform: none;
  }
}
`

type Props = {
  href: string
  children: ReactNode
  /** Opens in a new tab (use for off-site links such as WhatsApp or Google Maps). */
  external?: boolean
  variant?: 'solid' | 'outline'
  size?: 'md' | 'sm'
}

/** Pill-shaped call-to-action link. Solid dark green by default, so it stands out on the cream page. */
export default function BallButton({
  href,
  children,
  external = false,
  variant = 'solid',
  size = 'md',
}: Props) {
  const className = ['pill', variant === 'outline' && 'pill-outline', size === 'sm' && 'pill-sm']
    .filter(Boolean)
    .join(' ')

  return (
    <>
      <Css>{css}</Css>
      <a
        className={className}
        href={href}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {children}
        {external && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    </>
  )
}
