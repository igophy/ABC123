interface Props {
  stars: number
  onReplay: () => void
  onBack: () => void
  title?: string
  backLabel?: string
  theme?: 'letters' | 'numbers'
}

export function CelebrationScreen({
  stars,
  onReplay,
  onBack,
  title = 'Flott jobbet!',
  backLabel = 'Tilbake til bokstavnivåer',
  theme = 'letters',
}: Props) {
  return <main className={`screen celebration-screen celebration-screen--${theme}`}><img src={`${import.meta.env.BASE_URL}app-icon.png`} alt="Glad gul ugle"/><p className="celebration-star" aria-label="Én ny stjerne">★</p><h1>{title}</h1><p>Du fikk én ny stjerne! Nå har du {stars}.</p><div><button className="primary-button" type="button" onClick={onReplay}>Spill igjen</button><button className="secondary-button" type="button" onClick={onBack}>{backLabel}</button></div></main>
}
