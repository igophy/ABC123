import { NUMBER_LEVELS } from '../lib/numberTasks'
import { BackButton } from './BackButton'

interface NumberLevelOverviewProps {
  stars: number
  unlockedLevel: number
  completedLevels: number[]
  onStart: (level: number) => void
  onBack: () => void
}

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 10V8a5 5 0 0 1 10 0v2" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="5" y="10" width="14" height="11" rx="3" fill="currentColor" />
      <circle cx="12" cy="15.5" r="1.5" fill="#fff" />
    </svg>
  )
}

export function NumberLevelOverview({
  stars,
  unlockedLevel,
  completedLevels,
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
        <p>Fullfør et nivå for å åpne det neste.</p>
        <div className="level-star-total" aria-label={`${stars} tallstjerner`}>
          <span aria-hidden="true">★</span>
          {stars} {stars === 1 ? 'stjerne' : 'stjerner'}
        </div>
      </header>
      <section className="level-grid" aria-label="Velg tallnivå">
        {NUMBER_LEVELS.map((level) => {
          const completed = completedLevels.includes(level.id)
          const locked = level.id > unlockedLevel

          return (
            <article
              key={level.id}
              className={`level-card${completed ? ' level-card--completed' : ''}${locked ? ' level-card--locked' : ''}`}
              aria-label={`Nivå ${level.id}, ${level.label}${locked ? ', låst' : ''}`}
            >
              <div className="level-card__top">
                <span className="level-number">{level.id}</span>
                <div>
                  <h2>Nivå {level.id}</h2>
                  <p>{level.label}</p>
                </div>
                {completed && <span className="completed-badge">Fullført</span>}
                {locked && <span className="locked-badge"><LockIcon /> Låst</span>}
              </div>
              <button
                className="primary-button"
                type="button"
                disabled={locked}
                onClick={() => onStart(level.id)}
              >
                {completed ? 'Spill igjen' : locked ? `Fullfør nivå ${level.id - 1}` : 'Start'}
              </button>
            </article>
          )
        })}
      </section>
    </main>
  )
}
