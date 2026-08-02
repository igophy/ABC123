import { useEffect, useState } from 'react'
import { speakNorwegian, stopSpeech } from '../lib/audio'
import { LETTER_ITEMS, type LetterItem } from '../lib/letterTasks'
import { BackButton } from './BackButton'
import { LetterIllustration } from './LetterIllustration'
import { SoundButton } from './SoundButton'

interface LetterPracticeProps {
  soundEnabled: boolean
  onToggleSound: () => void
  onBack: () => void
}

function capitalize(value: string): string {
  return value[0].toUpperCase() + value.slice(1)
}

function speechForItem(item: LetterItem): string {
  return `${item.letter}. ${capitalize(item.word)} begynner med ${item.letter}.`
}

export function LetterPractice({
  soundEnabled,
  onToggleSound,
  onBack,
}: LetterPracticeProps) {
  const [selected, setSelected] = useState<LetterItem>(LETTER_ITEMS[0])

  useEffect(() => {
    if (soundEnabled) speakNorwegian(speechForItem(selected))
    return stopSpeech
  }, [selected, soundEnabled])

  function choose(item: LetterItem) {
    if (item.letter === selected.letter) {
      if (soundEnabled) speakNorwegian(speechForItem(item))
      return
    }
    setSelected(item)
  }

  return (
    <main className="screen practice-screen practice-screen--letters">
      <div className="game-topbar">
        <BackButton onClick={onBack} />
        <SoundButton enabled={soundEnabled} onToggle={onToggleSound} />
      </div>
      <header className="practice-heading">
        <p className="eyebrow">Bokstaver</p>
        <h1>Øv fritt</h1>
        <p>Velg en bokstav og hør bokstaven og ordet.</p>
      </header>

      <section className="practice-detail letter-practice-detail" aria-live="polite">
        <LetterIllustration word={selected.word} />
        <div>
          <p className="practice-letter" aria-label={`${selected.letter}, ${selected.lowercase}`}>
            {selected.letter}<small>{selected.lowercase}</small>
          </p>
          <h2>{capitalize(selected.word)}</h2>
          <p>{capitalize(selected.word)} begynner med {selected.letter}.</p>
          <button
            className="listen-button"
            type="button"
            disabled={!soundEnabled}
            onClick={() => speakNorwegian(speechForItem(selected))}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" />
              <path d="M16 8c2 2 2 6 0 8" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
            Hør igjen
          </button>
        </div>
      </section>

      <section className="practice-picker" aria-labelledby="letter-picker-title">
        <h2 id="letter-picker-title">Velg en bokstav</h2>
        <div className="alphabet-grid">
          {LETTER_ITEMS.map((item) => (
            <button
              key={item.letter}
              type="button"
              aria-pressed={item.letter === selected.letter}
              aria-label={`${item.letter}, ${item.lowercase}, ${item.word}`}
              onClick={() => choose(item)}
            >
              {item.letter}<small>{item.lowercase}</small>
            </button>
          ))}
        </div>
      </section>
      <p className="practice-note">Fri øving gir ikke stjerner og endrer ikke nivåene.</p>
    </main>
  )
}
