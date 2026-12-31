'use client'
import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import Css from './ui/Css'
import BallButton from './ui/BallButton'
import { navLinks, trialHref } from '@/lib/content'
import { useScrollSpy } from '@/hooks/useScrollSpy'

const css = `
.skip-link {
  position: absolute;
  top: 8px;
  left: 8px;
  z-index: 60;
  padding: 10px 16px;
  border-radius: 8px;
  background: var(--green);
  color: var(--cream);
  transform: translateY(-200%);
}

.skip-link:focus {
  transform: none;
}

.nav {
  position: sticky;
  top: 0;
  z-index: 9;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  height: 72px;
  padding: 0 max(var(--gutter), calc(50% - var(--w) / 2));
  background: var(--cream);
  border-bottom: 1px solid var(--line);
}

.nav .logo {
  font-family: var(--font-script);
  font-size: var(--type-h3);
  line-height: var(--line-heading);
  white-space: nowrap;
}

.nav-right {
  display: flex;
  align-items: center;
  gap: 32px;
}

.nav .links {
  display: flex;
  gap: 32px;
}

.nav .links a {
  position: relative;
  padding: 12px 0;
  font-size: var(--type-body);
  line-height: var(--line-body);
  transition: color 0.3s;
}

.nav .links a::after {
  position: absolute;
  right: 0;
  bottom: 8px;
  left: 0;
  height: 1px;
  background: var(--green);
  content: '';
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.3s ease;
}

.nav .links a:hover,
.nav .links a.on {
  color: var(--green);
}

.nav .links a:hover::after,
.nav .links a.on::after {
  transform: scaleX(1);
}

.nav .mb {
  display: none;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 1px solid var(--line-strong);
  border-radius: 50%;
  background: none;
  color: var(--green);
  cursor: pointer;
}

@media (max-width: 820px) {
  .nav-right {
    gap: 8px;
  }

  .nav .mb {
    display: inline-flex;
  }

  .nav .links {
    display: none;
    position: absolute;
    top: 72px;
    left: 0;
    right: 0;
    flex-direction: column;
    gap: 0;
    background: var(--cream);
    border-bottom: 1px solid var(--line);
    box-shadow: 0 12px 20px rgba(0, 0, 0, 0.08);
  }

  .nav .links.open {
    display: flex;
  }

  .nav .links a {
    padding: 14px;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .nav {
    animation: nav-down 0.7s calc(var(--intro) + 0.4s) both;
  }

  @keyframes nav-down {
    from {
      opacity: 0;
      transform: translateY(-100%);
    }
  }
}
`

const ids = navLinks.map((l) => l.href.slice(1))

export default function Nav() {
  const [open, setOpen] = useState(false)
  const active = useScrollSpy(ids)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <Css>{css}</Css>
      <a className="skip-link" href="#top">
        Skip to content
      </a>
      <nav className="nav" aria-label="Main">
        <a className="logo" href="#top">
          PickleClub
        </a>
        <div className="nav-right">
          <div
            id="site-links"
            className={`links${open ? ' open' : ''}`}
            onClick={() => setOpen(false)}
          >
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={active === l.href.slice(1) ? 'on' : undefined}
                aria-current={active === l.href.slice(1) ? 'location' : undefined}
              >
                {l.label}
              </a>
            ))}
          </div>
          <BallButton href={trialHref} external size="sm">
            Book a trial
          </BallButton>
          <button
            type="button"
            className="mb"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="site-links"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </nav>
    </>
  )
}
