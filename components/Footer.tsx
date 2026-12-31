import type { ReactNode } from 'react'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import Css from './ui/Css'
import Reveal from './ui/Reveal'
import { contact, hours, socials } from '@/lib/content'

const css = `
.foot {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 24px;
  width: min(var(--w), calc(100% - var(--gutter) * 2));
  margin: var(--section-space) auto 16px;
  padding: 32px;
  border-radius: var(--r);
  background: var(--green-deep);
  color: var(--cream);
  text-align: left;
  font-size: var(--type-body);
  line-height: var(--line-body);
}

.foot-logo {
  grid-column: 2;
  text-align: center;
}

.foot-social {
  grid-column: 3;
  justify-self: end;
}

.foot a:hover {
  color: var(--lime);
}

.foot a:focus-visible {
  outline-color: var(--lime);
}

.foot-logo b {
  display: block;
  font: var(--weight-regular) var(--type-display-h2) / var(--line-heading) var(--font-script);
}

.foot-logo small {
  font-size: var(--type-secondary);
  letter-spacing: 0.08em;
  line-height: var(--line-label);
}

.foot-social {
  display: flex;
  gap: 8px;
}

.foot-so {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border: 1px solid rgba(252, 250, 244, 0.48);
  border-radius: 50%;
}

.foot-contact {
  display: grid;
  grid-column: 1 / -1;
  grid-template-columns: repeat(4, auto);
  justify-content: space-between;
  gap: 16px 24px;
  padding-top: 24px;
  border-top: 1px solid rgba(252, 250, 244, 0.2);
}

.foot-it {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  min-height: 44px;
}

.foot-icon {
  width: 22px;
  height: 22px;
  flex: 0 0 auto;
}

@media (max-width: 960px) {
  .foot-contact {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 560px) {
  .foot {
    grid-template-columns: minmax(0, 1fr);
    justify-items: center;
    gap: 16px;
    margin-bottom: 12px;
    padding: 28px 20px;
    text-align: center;
  }

  .foot-logo,
  .foot-social {
    grid-column: auto;
    justify-self: center;
  }

  .foot-contact {
    grid-template-columns: minmax(0, 1fr);
    justify-items: center;
    width: 100%;
    gap: 4px;
    padding-top: 16px;
  }
}
`

const socialIcons: Record<(typeof socials)[number]['icon'], ReactNode> = {
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
    </>
  ),
  youtube: (
    <>
      <rect x="3" y="6.5" width="18" height="11" rx="3" />
      <path d="m10 9 5 3-5 3z" />
    </>
  ),
  facebook: <path d="M15 21v-8h3l.5-3H15V8c0-1.4.8-2 2-2h1V3h-2c-3 0-5 1.8-5 5v2H8v3h3v8" />,
}

export default function Footer() {
  // Only show profiles that have a real URL in lib/content.ts.
  const profiles = socials.filter((s) => s.href)

  return (
    <Reveal>
      <Css>{css}</Css>
      <footer id="contact" className="foot">
        <div className="foot-logo">
          <b>PickleClub</b>
          <small>PRIVATE PICKLEBALL CLUB</small>
        </div>

        {profiles.length > 0 && (
          <div className="foot-social">
            {profiles.map((s) => (
              <a
                key={s.label}
                className="foot-so"
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${s.label} (opens in a new tab)`}
              >
                <svg
                  className="foot-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  focusable="false"
                >
                  {socialIcons[s.icon]}
                </svg>
              </a>
            ))}
          </div>
        )}

        <div className="foot-contact">
          <a
            className="foot-it"
            href={contact.directions}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MapPin className="foot-icon" aria-hidden="true" focusable="false" />
            <span>
              {contact.address[0]}
              <br />
              {contact.address[1]}
              <span className="sr-only"> (opens in Google Maps in a new tab)</span>
            </span>
          </a>
          <a className="foot-it" href={`tel:${contact.tel}`}>
            <Phone className="foot-icon" aria-hidden="true" focusable="false" />
            {contact.phone}
          </a>
          <a className="foot-it" href={`mailto:${contact.email}`}>
            <Mail className="foot-icon" aria-hidden="true" focusable="false" />
            {contact.email}
          </a>
          <div className="foot-it">
            <Clock className="foot-icon" aria-hidden="true" focusable="false" />
            <span>
              Open every day
              <br />
              {hours.timing}
            </span>
          </div>
        </div>
      </footer>
    </Reveal>
  )
}
