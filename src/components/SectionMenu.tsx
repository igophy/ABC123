import { useEffect, useState } from 'react'
import { ArrowIcon } from './ArrowIcon'
import { BackButton } from './BackButton'
import type { ActivityMode, LearningSection } from '../types/navigation'
import { completeLevel, loadProgress, saveProgress } from '../lib/progress'
import { loadSoundEnabled, saveSoundEnabled, stopSpeech } from '../lib/audio'
import { LETTER_LEVELS } from '../lib/letterTasks'
import { NUMBER_LEVELS } from '../lib/numberTasks'
import { LetterLevelOverview } from './LetterLevelOverview'
import { LetterGame } from './LetterGame'
import { CelebrationScreen } from './CelebrationScreen'
import { NumberLevelOverview } from './NumberLevelOverview'
import { NumberGame } from './NumberGame'
import { LetterPractice } from './LetterPractice'
import { NumberPractice } from './NumberPractice'

interface SectionMenuProps {
  section: LearningSection
  onBack: () => void
}

type SectionView = 'menu' | 'levels' | 'game' | 'practice' | 'celebration'

const sectionContent = {
  letters: {
    title: 'Bokstaver',
    prompt: 'Hvordan vil du øve på bokstavene?',
    symbol: 'Aa',
  },
  numbers: {
    title: 'Tall',
    prompt: 'Hvordan vil du øve på tallene?',
    symbol: '123',
  },
} as const

export function SectionMenu({ section, onBack }: SectionMenuProps) {
  const [view, setView] = useState<SectionView>('menu')
  const [activeLevel, setActiveLevel] = useState(1)
  const [progress, setProgress] = useState(loadProgress)
  const [soundEnabled, setSoundEnabled] = useState(loadSoundEnabled)
  const content = sectionContent[section]

  useEffect(() => stopSpeech, [])

  function chooseActivity(activity: ActivityMode) {
    setView(activity === 'levels' ? 'levels' : 'practice')
  }

  function startLevel(level: number) {
    setActiveLevel(level)
    setView('game')
  }

  function toggleSound() {
    const next = !soundEnabled
    setSoundEnabled(next)
    saveSoundEnabled(next)
    if (!next) stopSpeech()
  }

  function finishRound(completedSection: 'letters' | 'numbers') {
    const totalLevels = completedSection === 'letters'
      ? LETTER_LEVELS.length
      : NUMBER_LEVELS.length
    const next = completeLevel(progress, completedSection, activeLevel, totalLevels)
    saveProgress(next)
    setProgress(next)
    setView('celebration')
  }

  function leaveActivity(nextView: SectionView) {
    stopSpeech()
    setView(nextView)
  }

  if (section === 'letters' && view === 'levels') {
    return <LetterLevelOverview stars={progress.letters.stars} unlockedLevel={progress.letters.unlockedLevel} completedLevels={progress.letters.completedLevels} onStart={startLevel} onBack={() => leaveActivity('menu')} />
  }
  if (section === 'letters' && view === 'game') {
    return <LetterGame level={activeLevel} soundEnabled={soundEnabled} onToggleSound={toggleSound} onComplete={() => finishRound('letters')} onBack={() => leaveActivity('levels')} />
  }
  if (section === 'letters' && view === 'practice') {
    return <LetterPractice soundEnabled={soundEnabled} onToggleSound={toggleSound} onBack={() => leaveActivity('menu')} />
  }
  if (section === 'letters' && view === 'celebration') {
    return <CelebrationScreen stars={progress.letters.stars} onReplay={() => setView('game')} onBack={() => setView('levels')} />
  }
  if (section === 'numbers' && view === 'levels') {
    return <NumberLevelOverview stars={progress.numbers.stars} unlockedLevel={progress.numbers.unlockedLevel} completedLevels={progress.numbers.completedLevels} onStart={startLevel} onBack={() => leaveActivity('menu')} />
  }
  if (section === 'numbers' && view === 'game') {
    return <NumberGame level={activeLevel} soundEnabled={soundEnabled} onToggleSound={toggleSound} onComplete={() => finishRound('numbers')} onBack={() => leaveActivity('levels')} />
  }
  if (section === 'numbers' && view === 'practice') {
    return <NumberPractice soundEnabled={soundEnabled} onToggleSound={toggleSound} onBack={() => leaveActivity('menu')} />
  }
  if (section === 'numbers' && view === 'celebration') {
    return <CelebrationScreen stars={progress.numbers.stars} title="Flott telt!" backLabel="Tilbake til tallnivåer" theme="numbers" onReplay={() => setView('game')} onBack={() => setView('levels')} />
  }

  return (
    <main className={`screen section-screen section-screen--${section}`}>
      <div className="section-topbar">
        <BackButton onClick={onBack} />
        <span className="mini-brand" aria-label="ABC 123">ABC<span>123</span></span>
      </div>

      <header className="section-heading">
        <div className="section-heading__symbol" aria-hidden="true">{content.symbol}</div>
        <div>
          <p className="eyebrow">Lek og lær</p>
          <h1>{content.title}</h1>
          <p>{content.prompt}</p>
        </div>
      </header>

      <section className="activity-grid" aria-label={`Velg aktivitet for ${content.title.toLowerCase()}`}>
        <button className="activity-card activity-card--levels" type="button" onClick={() => chooseActivity('levels')}>
          <span className="level-symbol" aria-hidden="true"><i>1</i><i>2</i><i>3</i></span>
          <span><strong>Spill nivåer</strong><small>Spill fem oppgaver</small></span>
          <span className="activity-arrow" aria-hidden="true"><ArrowIcon /></span>
        </button>

        <button className="activity-card activity-card--practice" type="button" onClick={() => chooseActivity('practice')}>
          <span className="practice-symbol" aria-hidden="true"><i /></span>
          <span><strong>Øv fritt</strong><small>Velg selv hva du vil øve på</small></span>
          <span className="activity-arrow" aria-hidden="true"><ArrowIcon /></span>
        </button>
      </section>

      <aside className="owl-tip">
        <img src={`${import.meta.env.BASE_URL}app-icon.png`} alt="" aria-hidden="true" />
        <p><strong>Ugle-tips:</strong> Du kan prøve så mange ganger du vil.</p>
      </aside>
    </main>
  )
}
