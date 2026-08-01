import { FeatureCard } from './FeatureCard'
import type { Screen } from '../types/navigation'

interface HomeScreenProps {
  onNavigate: (screen: Screen) => void
}
export function HomeScreen({ onNavigate }: HomeScreenProps) {
  return (
    <main className="screen home-screen">
      <section className="home-hero" aria-labelledby="app-title">
        <div className="brand-copy">
          <p className="eyebrow">Lek og lær</p>
          <h1 id="app-title" className="app-title" aria-label="ABC 123">
            <span>ABC</span>
            <span>123</span>
          </h1>
          <p className="welcome-copy">Hva vil du øve på i dag?</p>
        </div>

        <div className="mascot-frame">
          <span className="spark spark--one" aria-hidden="true" />
          <span className="spark spark--two" aria-hidden="true" />
          <img
            className="mascot-image"
            src={`${import.meta.env.BASE_URL}app-icon.png`}
            alt="Glad gul ugle som holder bokstaven A og tallet 3"
          />
        </div>
      </section>

      <section className="feature-grid" aria-label="Velg hva du vil lære">
        <FeatureCard
          title="Bokstaver"
          description="Lær bokstaver og lyder"
          className="feature-card--letters"
          symbol={<><b>A</b><small>a</small></>}
          onClick={() => onNavigate('letters')}
        />
        <FeatureCard
          title="Tall"
          description="Tell og finn riktig tall"
          className="feature-card--numbers"
          symbol={<><b>1</b><b>2</b><b>3</b></>}
          onClick={() => onNavigate('numbers')}
        />
      </section>
    </main>
  )
}
