import Css from './ui/Css'

const css = `
.veil {
  display: none;
}

@media (prefers-reduced-motion: no-preference) {
  .veil {
    display: grid;
    place-items: center;
    position: fixed;
    inset: 0;
    z-index: 50;
    overflow: hidden;
    color: var(--cream);
    animation: veil-gone 0s 3.6s forwards;
  }

  .veil > *:not(i) {
    grid-area: 1 / 1;
  }

  .veil i {
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    width: 50.2%;
    background: radial-gradient(circle at 100% 50%, var(--green), var(--green-deep) 60%, #0c2314);
    animation: veil-left 1s 2.6s cubic-bezier(0.77, 0, 0.18, 1) forwards;
  }

  .veil i + i {
    left: auto;
    right: 0;
    background: radial-gradient(circle at 0 50%, var(--green), var(--green-deep) 60%, #0c2314);
    animation-name: veil-right;
  }

  .veil svg {
    position: relative;
    width: 94vw;
    height: 88vh;
    fill: none;
    stroke: var(--cream);
    stroke-width: 2.5;
    animation: veil-fly 1.3s 1.9s cubic-bezier(0.7, 0, 0.84, 0) both;
  }

  .veil path {
    stroke-dasharray: 1;
    stroke-dashoffset: 1;
    opacity: 0.55;
    animation: veil-draw 0.9s calc(var(--i) * 0.13s) ease-in-out forwards;
  }

  .veil .mark {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    animation: veil-fly 1s 2.1s cubic-bezier(0.7, 0, 0.84, 0) both;
  }

  .veil b {
    font: var(--weight-regular) var(--type-display-h1) / var(--line-heading) var(--font-script);
    padding: 0 24px;
    text-shadow: 0 8px 30px rgba(0, 0, 0, 0.45);
    animation: write 1.2s 0.6s ease-in-out both;
  }

  .veil .mark span {
    letter-spacing: clamp(0.06em, 0.35vw, 0.12em);
    white-space: nowrap;
    font-size: var(--type-label);
    line-height: var(--line-label);
    color: var(--lime);
    animation: rise 0.7s 1.3s both;
  }

  @media (max-width: 560px) {
    .veil .mark span {
      letter-spacing: 0.08em;
    }
  }

  @keyframes veil-draw {
    to {
      stroke-dashoffset: 0;
    }
  }

  @keyframes veil-fly {
    to {
      transform: scale(3.6);
      opacity: 0;
    }
  }

  @keyframes veil-left {
    to {
      transform: translateX(-100%);
    }
  }

  @keyframes veil-right {
    to {
      transform: translateX(100%);
    }
  }

  @keyframes veil-gone {
    to {
      visibility: hidden;
    }
  }
}
`

const lines = [
  'M100 80H900V520H100Z',
  'M360 80V520',
  'M640 80V520',
  'M100 300H360',
  'M640 300H900',
  'M500 50V550',
]

/**
 * Opening: court lines draw in, the wordmark writes, then the doors part.
 */
export default function Veil() {
  return (
    <>
      <Css>{css}</Css>
      <div className="veil">
        <i aria-hidden="true" />
        <i aria-hidden="true" />
        <svg viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          {lines.map((d, i) => (
            <path key={d} d={d} pathLength={1} style={{ ['--i' as string]: i }} />
          ))}
        </svg>
        <div className="mark" aria-hidden="true">
          <b>PickleClub</b>
          <span>PLAY · CONNECT · GROW</span>
        </div>
      </div>
    </>
  )
}
