import { useCallback, useState } from 'react'
import { ArrowIcon } from './ArrowIcon'
import { BackButton } from './BackButton'
import { ComingSoonDialog } from './ComingSoonDialog'
import type { ActivityMode, LearningSection } from '../types/navigation'
import { completeLetterLevelOne, loadProgress, saveProgress } from '../lib/progress'
import { loadSoundEnabled, saveSoundEnabled, stopSpeech } from '../lib/audio'
import { LetterLevelOverview } from './LetterLevelOverview'
import { LetterGame } from './LetterGame'
import { CelebrationScreen } from './CelebrationScreen'

interface SectionMenuProps {
  section: LearningSection
  onBack: () => void
}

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

const activityNames: Record<ActivityMode, string> = {
  levels: 'Spill nivåer',
  practice: 'Øv fritt',
}

export function SectionMenu({ section, onBack }: SectionMenuProps) {
  const [selectedActivity, setSelectedActivity] = useState<ActivityMode | null>(null)
  const [letterView, setLetterView] = useState<'menu' | 'levels' | 'game' | 'celebration'>('menu')
  const [progress, setProgress] = useState(loadProgress)
  const [soundEnabled, setSoundEnabled] = useState(loadSoundEnabled)
  const content = sectionContent[section]
  const closeDialog = useCallback(() => setSelectedActivity(null), [])

  function chooseActivity(activity: ActivityMode) {
    if (section === 'letters' && activity === 'levels') setLetterView('levels')
    else setSelectedActivity(activity)
  }

  function toggleSound() {
    const next = !soundEnabled
    setSoundEnabled(next)
    saveSoundEnabled(next)
    if (!next) stopSpeech()
  }

  function finishRound() {
    const next = completeLetterLevelOne(progress)
    saveProgress(next)
    setProgress(next)
    setLetterView('celebration')
  }

  if (section === 'letters' && letterView === 'levels') return <LetterLevelOverview stars={progress.letters.stars} completed={progress.letters.completedLevels.includes(1)} onStart={() => setLetterView('game')} onBack={() => setLetterView('menu')} />
  if (section === 'letters' && letterView === 'game') return <LetterGame soundEnabled={soundEnabled} onToggleSound={toggleSound} onComplete={finishRound} onBack={() => { stopSpeech(); setLetterView('levels') }} />
  if (section === 'letters' && letterView === 'celebration') return <CelebrationScreen stars={progress.letters.stars} onReplay={() => setLetterView('game')} onBack={() => setLetterView('levels')} />

  return (
    <main className={`screen section-screen section-screen--${section}`}>
      <div className="section-topbar">
        <BackButton onClick={onBack} />
        <span className="mini-brand" aria-label="ABC 123">ABC<span>123</span></span>
      </div>

      <header className="section-heading">
        <div className="section-heading__symbol" aria-hidden="true">
          {content.symbol}
        </div>
        <div>
          <p className="eyebrow">Lek og lær</p>
          <h1>{content.title}</h1>
          <p>{content.prompt}</p>
        </div>
      </header>

      <section className="activity-grid" aria-label={`Velg aktivitet for ${content.title.toLowerCase()}`}>
        <button
          className="activity-card activity-card--levels"
          type="button"
          onClick={() => chooseActivity('levels')}
        >
          <span className="level-symbol" aria-hidden="true">
            <i>1</i><i>2</i><i>3</i>
          </span>
          <span>
            <strong>Spill nivåer</strong>
            <small>Spill fem oppgaver</small>
          </span>
          <span className="activity-arrow" aria-hidden="true"><ArrowIcon /></span>
        </button>

        <button
          className="activity-card activity-card--practice"
          type="button"
          onClick={() => chooseActivity('practice')}
        >
          <span className="practice-symbol" aria-hidden="true"><i /></span>
          <span>
            <strong>Øv fritt</strong>
            <small>Velg selv hva du vil øve på</small>
          </span>
          <span className="activity-arrow" aria-hidden="true"><ArrowIcon /></span>
        </button>
      </section>

      <aside className="owl-tip">
        <img src={`${import.meta.env.BASE_URL}app-icon.png`} alt="" aria-hidden="true" />
        <p><strong>Ugle-tips:</strong> Du kan prøve så mange ganger du vil.</p>
      </aside>

      {selectedActivity && (
        <ComingSoonDialog
          activityName={activityNames[selectedActivity]}
          onClose={closeDialog}
        />
      )}
    </main>
  )
}
