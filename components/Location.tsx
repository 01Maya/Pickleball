import Image from 'next/image'
import Css from './ui/Css'
import Reveal from './ui/Reveal'
import BallButton from './ui/BallButton'
import { contact } from '@/lib/content'

const css = `
.loc-map {
  margin-top: 24px;
}

.loc-img {
  width: 100%;
  height: auto;
  aspect-ratio: 3.2;
  object-fit: cover;
  border-radius: var(--r);
}

.loc-btn {
  margin-top: 8px;
}

.loc-text {
  font-size: var(--type-body);
  line-height: var(--line-body);
}

.loc-address {
  display: flex;
  justify-content: center;
  max-width: 640px;
  margin: 16px auto 0;
  font-style: normal;
  line-height: var(--line-body);
}

.loc-address a {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  color: var(--green);
  text-decoration: underline;
  text-decoration-color: var(--line-strong);
  text-underline-offset: 4px;
  transition: text-decoration-color 0.3s;
}

.loc-address a:hover {
  text-decoration-color: var(--green);
}

.loc-icon {
  width: 16px;
  height: 16px;
  flex: 0 0 auto;
}

@media (max-width: 820px) {
  .loc-img {
    aspect-ratio: 1.8;
  }
}
`

export default function Location() {
  return (
    <section id="location" className="sec">
      <Css>{css}</Css>
      <Reveal>
        <p className="label">LOCATION</p>
      </Reveal>
      <Reveal>
        <h2 className="title">Find Us Here</h2>
      </Reveal>
      <Reveal>
        <p className="loc-text">
          Find us at the heart of the city, with easy access and ample parking.
        </p>
      </Reveal>
      <Reveal className="loc-map">
        <Image
          className="loc-img"
          src="/images/location.jpg"
          width={1600}
          height={537}
          sizes="(max-width: 1120px) 100vw, 1072px"
          alt="Fenced pickleball court at sunset"
        />
      </Reveal>
      <Reveal>
        <address className="loc-address">
          <a href={contact.directions} target="_blank" rel="noopener noreferrer">
            <svg
              className="loc-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            <span>{contact.address.join(' ')}</span>
            <span className="sr-only"> (opens in Google Maps in a new tab)</span>
          </a>
        </address>
      </Reveal>
      <Reveal className="loc-btn">
        <BallButton href={contact.directions} external>
          Get Directions <span aria-hidden="true">→</span>
        </BallButton>
      </Reveal>
    </section>
  )
}
