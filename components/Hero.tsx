import Image from 'next/image'
import Css from './ui/Css'
import BallButton from './ui/BallButton'
import { hours, trialHref } from '@/lib/content'

const css = `
.hero-wrap {
  position: relative;
  overflow: hidden;
  width: min(var(--w), calc(100% - var(--gutter) * 2));
  margin: 0 auto;
  border-radius: var(--r);
}

.hero-img {
  width: 100%;
  height: auto;
  aspect-ratio: 2.1;
  object-fit: cover;
  object-position: center;
}

.hero-label {
  position: relative;
  z-index: 1;
  margin: 32px 0 0;
}

.hero-title {
  font-family: var(--font-script);
  font-weight: var(--weight-regular);
  font-size: var(--type-hero-title);
  line-height: 1.05;
  margin: 12px 0 0;
}

.hero-cta {
  display: grid;
  grid-template-columns: 1fr 1px 1fr;
  align-items: center;
  gap: 40px;
  max-width: 640px;
  margin: 4px auto 0;
}

.hero-cta p {
  font-size: var(--type-body);
  line-height: var(--line-body);
}

.hero-cta i {
  height: 44px;
  background: var(--line-strong);
}

.hero-btn {
  justify-self: center;
}

.hero-meta {
  margin-top: 20px;
  color: var(--green);
  font-size: var(--type-secondary);
  letter-spacing: 0.04em;
}

@media (min-width: 821px) {
  .hero-img {
    aspect-ratio: auto;
    height: clamp(340px, 52vh, 520px);
    object-position: center 62%;
  }

  .hero-label {
    margin-top: 20px;
  }
}

@media (max-width: 560px) {
  .hero-img {
    aspect-ratio: 1.4;
    object-position: 66% center;
  }

  .hero-cta {
    grid-template-columns: 1fr;
    gap: 16px;
    justify-items: center;
    margin-top: 16px;
  }

  .hero-cta i {
    display: none;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .hero-img {
    animation: hero-zoom 2.2s calc(var(--intro) + 0.1s) cubic-bezier(0.2, 0.7, 0.2, 1) both;
  }

  .hero-label {
    animation: rise 0.7s calc(var(--intro) + 0.5s) both;
  }

  .hero-title {
    animation: write 1s calc(var(--intro) + 0.6s) ease-in-out both;
  }

  .hero-cta {
    animation: rise 0.7s calc(var(--intro) + 0.9s) both;
  }

  .hero-meta {
    animation: rise 0.7s calc(var(--intro) + 1.1s) both;
  }

  @keyframes hero-zoom {
    from {
      transform: scale(1.14);
    }
  }
}
`

export default function Hero() {
  return (
    <>
      <Css>{css}</Css>
      <div className="hero-wrap">
        <Image
          className="hero-img"
          src="/images/hero.jpg"
          width={1600}
          height={800}
          preload
          fetchPriority="high"
          sizes="(max-width: 1120px) 100vw, 1072px"
          alt="Paddle, yellow pickleball and white bottle beside the net"
        />
      </div>
      <p className="label hero-label">PRIVATE PICKLEBALL CLUB</p>
      <h1 className="hero-title">Pickleball</h1>
      <div className="hero-cta">
        <p>
          A modern club for
          <br />
          pickleball enthusiasts
        </p>
        <i aria-hidden="true" />
        <div className="hero-btn">
          <BallButton href={trialHref} external>
            Book a trial session <span aria-hidden="true">→</span>
          </BallButton>
        </div>
      </div>
      <p className="hero-meta">Open every day · {hours.timing}</p>
    </>
  )
}
