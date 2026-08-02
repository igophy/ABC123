import { useEffect, useState } from 'react'
import { speakNorwegian, stopSpeech } from '../lib/audio'
import {
  COUNTING_OBJECT_LABELS,
  ALL_NUMBER_VALUES,
  NUMBER_WORDS,
  type NumberValue,
} from '../lib/numberTasks'
import { BackButton } from './BackButton'
import { NumberIllustration } from './NumberIllustration'
import { SoundButton } from './SoundButton'

interface NumberPracticeProps {
  soundEnabled: boolean
  onToggleSound: () => void
  onBack: () => void
}

export function NumberPractice({
  soundEnabled,
  onToggleSound,
  onBack,
}: NumberPracticeProps) {
  const [selected, setSelected] = useState<NumberValue>(1)
  const [countedItems, setCountedItems] = useState<number[]>([])
  const objectLabels = COUNTING_OBJECT_LABELS.apple

  useEffect(() => {
    if (soundEnabled) speakNorwegian(`${selected}. ${NUMBER_WORDS[selected]}.`)
    return stopSpeech
  }, [selected, soundEnabled])

  function choose(value: NumberValue) {
    if (value === selected) {
      if (soundEnabled) speakNorwegian(`${value}. ${NUMBER_WORDS[value]}.`)
      return
    }
    setCountedItems([])
    setSelected(value)
  }

  function countObject(index: number) {
    if (countedItems.includes(index)) return
    const nextCount = countedItems.length + 1 as NumberValue
    setCountedItems((items) => [...items, index])
    if (soundEnabled) speakNorwegian(NUMBER_WORDS[nextCount])
  }

  function resetCounting() {
    setCountedItems([])
    stopSpeech()
    if (soundEnabled) speakNorwegian('Tell på nytt.')
  }

  return (
    <main className="screen practice-screen practice-screen--numbers">
      <div className="game-topbar">
        <BackButton onClick={onBack} />
        <SoundButton enabled={soundEnabled} onToggle={onToggleSound} />
      </div>
      <header className="practice-heading">
        <p className="eyebrow">Tall</p>
        <h1>Øv fritt</h1>
        <p>Velg et tall og trykk på eplene for å telle.</p>
      </header>

      <section className="practice-detail number-practice-detail" aria-live="polite">
        <div className="practice-number" aria-label={NUMBER_WORDS[selected]}>{selected}</div>
        <div className="practice-counting">
          <h2>{NUMBER_WORDS[selected]}</h2>
          <div className="counting-object-grid" role="group" aria-label={`Tell ${objectLabels.plural}`}>
            {Array.from({ length: selected }, (_, index) => {
              const counted = countedItems.includes(index)
              return (
                <button
                  key={index}
                  className="counting-object-button"
                  type="button"
                  aria-pressed={counted}
                  aria-label={`Eple ${index + 1}, ${counted ? 'telt' : 'ikke telt'}`}
                  onClick={() => countObject(index)}
                >
                  <NumberIllustration kind="apple" decorative />
                  <span className="counted-mark" aria-hidden="true" />
                </button>
              )
            })}
          </div>
          <div className="counting-actions">
            <span aria-live="polite">Talt: {countedItems.length}</span>
            <button type="button" onClick={resetCounting}>Tell på nytt</button>
            <button
              type="button"
              disabled={!soundEnabled}
              onClick={() => speakNorwegian(`${selected}. ${NUMBER_WORDS[selected]}.`)}
            >
              Hør tallet
            </button>
          </div>
        </div>
      </section>

      <section className="practice-picker" aria-labelledby="number-picker-title">
        <h2 id="number-picker-title">Velg et tall</h2>
        <div className="number-picker-grid">
          {ALL_NUMBER_VALUES.map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={value === selected}
              aria-label={`${value}, ${NUMBER_WORDS[value]}`}
              onClick={() => choose(value)}
            >
              {value}
            </button>
          ))}
        </div>
      </section>
      <p className="practice-note">Fri øving gir ikke stjerner og endrer ikke nivåene.</p>
    </main>
  )
}
