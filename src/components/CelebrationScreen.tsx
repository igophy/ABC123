interface Props { stars: number; onReplay: () => void; onBack: () => void }
export function CelebrationScreen({ stars, onReplay, onBack }: Props) {
  return <main className="screen celebration-screen"><img src={`${import.meta.env.BASE_URL}app-icon.png`} alt="Glad gul ugle"/><p className="celebration-star" aria-label="Én ny stjerne">★</p><h1>Flott jobbet!</h1><p>Du fikk én ny stjerne! Nå har du {stars}.</p><div><button className="primary-button" type="button" onClick={onReplay}>Spill igjen</button><button className="secondary-button" type="button" onClick={onBack}>Tilbake til bokstavnivåer</button></div></main>
}
