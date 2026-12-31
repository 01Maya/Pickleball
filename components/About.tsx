import Image from 'next/image'
import Css from './ui/Css'
import Reveal from './ui/Reveal'

const css = `
.about-intro {
  max-width: 640px;
  margin: 0 auto;
  font-size: var(--type-body);
  line-height: var(--line-body);
}

.about-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  grid-auto-rows: minmax(224px, auto);
  gap: 2px;
  max-width: var(--w);
  margin: 48px auto 0;
  background: var(--line);
  border-radius: var(--r);
  overflow: hidden;
  text-align: left;
}

.about-feature {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: clamp(20px, 2.6vw, 32px);
  background: var(--cream);
}

.about-feature:nth-child(4n + 1),
.about-feature:nth-child(4n) {
  background: var(--lime);
}

.about-feature h3 {
  margin-bottom: 12px;
  font-size: var(--type-h4);
  line-height: var(--line-heading);
}

.about-feature p {
  font-size: var(--type-body);
  line-height: var(--line-body);
}

.about-photo {
  position: relative;
  min-width: 0;
  overflow: hidden;
  background: var(--green);
}

.about-photo img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
}

.about-photo:hover img {
  transform: scale(1.04);
}

.about-photo-paddles img {
  object-position: 70% center;
}

.about-photo-court img {
  object-position: center 70%;
}

.about-photo-gear img {
  object-position: 96% 28%;
}

.about-photo-ball img {
  object-position: 100% 100%;
}

@media (max-width: 820px) {
  .about-photo-ball img {
    object-position: center 28%;
  }

  .about-photo-paddles img {
    object-position: 70% 20%;
  }

  .about-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-auto-rows: minmax(200px, auto);
    margin-top: 36px;
  }

  .about-feature:nth-child(3) {
    grid-column: 2;
    grid-row: 2;
  }

  .about-photo:nth-child(4) {
    grid-column: 1;
    grid-row: 2;
  }

  .about-photo:nth-child(5) {
    grid-column: 2;
    grid-row: 3;
  }

  .about-feature:nth-child(6) {
    grid-column: 1;
    grid-row: 3;
  }
}

@media (max-width: 560px) {
  .about-grid {
    grid-auto-rows: minmax(185px, auto);
    margin-top: 28px;
  }

  .about-feature {
    padding: 18px;
  }

  .about-feature h3 {
    margin-bottom: 8px;
  }

  .about-feature p {
    font-size: var(--type-body);
    line-height: var(--line-body);
  }
}

@media (prefers-reduced-motion: reduce) {
  .about-photo img {
    transition: none;
  }
}
`

export default function About() {
  return (
    <section id="about" className="sec">
      <Css>{css}</Css>
      <Reveal>
        <h2 className="title">About the Club</h2>
      </Reveal>
      <Reveal>
        <p className="about-intro">
          PickleClub is a community-driven space for players of all levels — from curious beginners
          to competitive pros. We bring people together through the fastest-growing sport in the
          world: Pickleball.
        </p>
      </Reveal>
      <div className="about-grid">
        <Reveal className="about-feature" delay={0}>
          <h3>World-Class Courts</h3>
          <p>Play on premium, well-maintained courts designed for your best game.</p>
        </Reveal>
        <Reveal className="about-photo about-photo-ball" delay={0.06}>
          <Image
            src="/images/about-ball.jpg"
            width={900}
            height={900}
            sizes="(max-width: 820px) 50vw, 268px"
            alt="Yellow pickleball resting on a pickleball court"
          />
        </Reveal>
        <Reveal className="about-feature" delay={0.12}>
          <h3>Play Your Way</h3>
          <p>
            Whether you are learning the game or sharpening your skills, there is a place for you.
          </p>
        </Reveal>
        <Reveal className="about-photo about-photo-gear" delay={0.18}>
          <Image
            src="/images/about-gear.jpg"
            width={900}
            height={900}
            sizes="(max-width: 820px) 50vw, 268px"
            alt="Pickleball bag and water bottle on the court"
          />
        </Reveal>
        <Reveal className="about-photo about-photo-court" delay={0.24}>
          <Image
            src="/images/about-court.jpg"
            width={900}
            height={900}
            sizes="(max-width: 820px) 50vw, 268px"
            alt="Outdoor pickleball court at sunset"
          />
        </Reveal>
        <Reveal className="about-feature" delay={0.3}>
          <h3>Vibrant Community</h3>
          <p>Meet, play, and grow with a friendly community of pickleball players.</p>
        </Reveal>
        <Reveal className="about-photo about-photo-paddles" delay={0.36}>
          <Image
            src="/images/about-paddles.jpg"
            width={900}
            height={900}
            sizes="(max-width: 820px) 50vw, 268px"
            alt="Player holding a pickleball paddle on court"
          />
        </Reveal>
        <Reveal className="about-feature" delay={0.42}>
          <h3>Play All Year</h3>
          <p>Make time for a match, meet new partners, and keep moving all year round.</p>
        </Reveal>
      </div>
    </section>
  )
}
