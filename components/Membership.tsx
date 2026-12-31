import Css from './ui/Css'
import Reveal from './ui/Reveal'
import PlanCard from './PlanCard'
import { hours, plans } from '@/lib/content'

const css = `
.plans-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
  max-width: var(--w);
  margin: 32px auto 0;
}

.plan {
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100%;
  padding: 32px clamp(16px, 2vw, 28px) 28px;
  border: 1px solid var(--line);
  border-radius: var(--r);
  transition:
    transform 0.3s,
    box-shadow 0.3s;
}

.plan:hover {
  transform: translateY(-6px);
  box-shadow: 0 14px 30px rgba(23, 61, 39, 0.1);
}

.plan-featured {
  border-color: transparent;
  background: var(--lime);
}

.plan h3 {
  font-size: var(--type-h3);
  font-weight: var(--weight-semibold);
  line-height: var(--line-heading);
  color: var(--green);
}

.plan-price {
  margin-top: 8px;
  white-space: nowrap;
  font-size: var(--type-h2);
  font-weight: var(--weight-semibold);
  line-height: var(--line-heading);
  color: var(--green);
}

.plan-unit {
  font-size: var(--type-secondary);
  line-height: var(--line-label);
}

.plan-note {
  margin-top: 12px;
  font-size: var(--type-body);
  line-height: var(--line-body);
}

.plan-meta {
  display: grid;
  gap: 8px;
  width: 100%;
  margin: 20px 0 0;
  padding-top: 16px;
  border-top: 1px solid var(--line-strong);
  font-size: var(--type-body);
  line-height: var(--line-body);
}

.plan-meta div {
  display: flex;
  justify-content: space-between;
  gap: 12px;
}

.plan-meta dt {
  color: var(--green);
  font-weight: var(--weight-semibold);
}

.plan-meta dd {
  margin: 0;
  text-align: right;
  white-space: nowrap;
}

.plan-cta {
  margin-top: auto;
  padding-top: 24px;
}

@media (max-width: 780px) {
  .plans-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
    max-width: 420px;
    margin-top: 16px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .plan {
    transition: none;
  }

  .plan:hover {
    transform: none;
  }
}
`

export default function Membership() {
  return (
    <section id="plans" className="sec">
      <Css>{css}</Css>
      <Reveal>
        <p className="label">PRICING</p>
      </Reveal>
      <Reveal>
        <h2 className="title">Our Plans</h2>
      </Reveal>
      <div className="plans-grid">
        {plans.map((p, i) => (
          <PlanCard key={p.name} {...p} timing={hours.timing} delay={(i % 3) * 0.12} />
        ))}
      </div>
    </section>
  )
}
