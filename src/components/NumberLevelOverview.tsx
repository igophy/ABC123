import { BackButton } from './BackButton'

interface NumberLevelOverviewProps {
  stars: number
  completed: boolean
  onStart: () => void
  onBack: () => void
}

export function NumberLevelOverview({
  stars,
  completed,
  onStart,
  onBack,
}: NumberLevelOverviewProps) {
  return (
    <main className="screen level-screen number-level-screen">
      <div className="section-topbar">
        <BackButton onClick={onBack} />
        <span className="mini-brand">ABC<span>123</span></span>
      </div>
      <header className="level-heading">
        <p className="eyebrow">Tall</p>
        <h1>Tallnivåer</h1>
        <p>Velg et nivå og start telleleken.</p>
      </header>
      <section className={`level-card${completed ? ' level-card--completed' : ''}`} aria-label="Nivå 1">
        <div className="level-card__top">
          <span className="level-number">1</span>
          <div>
            <h2>Nivå 1</h2>
            <p>Tallene 1–5</p>
          </div>
          {completed && <span className="completed-badge">Fullført</span>}
        </div>
        <div className="star-total" aria-label={`${stars} stjerner`}>
          <span aria-hidden="true">★</span> {stars} {stars === 1 ? 'stjerne' : 'stjerner'}
        </div>
        <button className="primary-button" type="button" onClick={onStart}>Start</button>
      </section>
    </main>
  )
}
