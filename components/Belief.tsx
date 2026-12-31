import Css from './ui/Css'
import Reveal from './ui/Reveal'

const css = `
.belief-label {
  font-weight: 400;
}

.belief-q {
  font-family: var(--font-script);
  font-weight: var(--weight-regular);
  font-size: clamp(1.5rem, 8vw, var(--type-display-h2));
  line-height: var(--line-heading);
  color: var(--green);
  word-spacing: 12px;
  white-space: nowrap;
  margin: 16px 0 8px;
}

.belief-note {
  font-size: var(--type-body);
  line-height: var(--line-body);
}

@media (max-width: 560px) {
  .belief-q {
    word-spacing: 4px;
  }
}
`

export default function Belief() {
  return (
    <section className="sec">
      <Css>{css}</Css>
      <Reveal>
        <h2 className="label belief-label">OUR BELIEF</h2>
      </Reveal>
      <Reveal>
        <p className="belief-q">“Play · Connect · Grow”</p>
      </Reveal>
      <Reveal>
        <p className="belief-note">At PickleClub, it’s more than a game — it’s a community.</p>
      </Reveal>
    </section>
  )
}
