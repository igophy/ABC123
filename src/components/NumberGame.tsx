import { useEffect, useMemo, useRef, useState } from 'react'
import { playSuccessSound, speakNorwegian, stopSpeech } from '../lib/audio'
import {
  COUNTING_OBJECT_LABELS,
  NUMBER_WORDS,
  createNumberRound,
  isCorrectNumberAnswer,
  type NumberTask,
  type NumberValue,
} from '../lib/numberTasks'
import { BackButton } from './BackButton'
import { NumberIllustration } from './NumberIllustration'
import { SoundButton } from './SoundButton'

interface NumberGameProps {
  level: number
  soundEnabled: boolean
  onToggleSound: () => void
  onComplete: () => void
  onBack: () => void
}

function questionForTask(task: NumberTask): string {
  return task.type === 'count-objects'
    ? 'Hvor mange er det?'
    : `Hvilken gruppe har ${task.value}?`
}

function speechForTask(task: NumberTask): string {
  return task.type === 'count-objects'
    ? 'Hvor mange er det?'
    : `Hvilken gruppe har ${NUMBER_WORDS[task.value]}?`
}

function capitalize(value: string): string {
  return value[0].toUpperCase() + value.slice(1)
}

export function NumberGame({
  level,
  soundEnabled,
  onToggleSound,
  onComplete,
  onBack,
}: NumberGameProps) {
  const tasks = useMemo(() => createNumberRound(level), [level])
  const [index, setIndex] = useState(0)
  const [feedback, setFeedback] = useState<'idle' | 'wrong' | 'correct'>('idle')
  const [countedItems, setCountedItems] = useState<number[]>([])
  const transitionTimer = useRef<number | null>(null)
  const task = tasks[index]
  const question = questionForTask(task)
  const spokenQuestion = speechForTask(task)
  const objectLabels = COUNTING_OBJECT_LABELS[task.object]

  useEffect(() => {
    if (soundEnabled) speakNorwegian(spokenQuestion)
    return stopSpeech
  }, [index, soundEnabled, spokenQuestion])

  useEffect(() => () => {
    if (transitionTimer.current !== null) window.clearTimeout(transitionTimer.current)
  }, [])

  function countObject(objectIndex: number) {
    if (feedback === 'correct' || countedItems.includes(objectIndex)) return

    const nextCount = countedItems.length + 1
    setCountedItems((items) => [...items, objectIndex])
    if (soundEnabled) speakNorwegian(NUMBER_WORDS[nextCount as NumberValue])
  }

  function resetCounting() {
    setCountedItems([])
    stopSpeech()
    if (soundEnabled) speakNorwegian('Tell på nytt.')
  }

  function answer(value: NumberValue) {
    if (feedback === 'correct') return
    if (!isCorrectNumberAnswer(task, value)) {
      setFeedback('wrong')
      return
    }

    setFeedback('correct')
    if (soundEnabled) {
      playSuccessSound()
      speakNorwegian(`Ja! Det er ${NUMBER_WORDS[task.value]}.`)
    }

    transitionTimer.current = window.setTimeout(() => {
      if (index === tasks.length - 1) {
        onComplete()
        return
      }

      setIndex((valueIndex) => valueIndex + 1)
      setCountedItems([])
      setFeedback('idle')
    }, 1100)
  }

  return (
    <main className="screen game-screen number-game-screen">
      <div className="game-topbar">
        <BackButton onClick={onBack} />
        <SoundButton enabled={soundEnabled} onToggle={onToggleSound} />
      </div>
      <div className="progress-row">
        <strong>Nivå {level} · Oppgave {index + 1} av 5</strong>
        <div className="progress-dots" aria-hidden="true">
          {tasks.map((item, dot) => <i key={item.id} className={dot <= index ? 'active' : ''} />)}
        </div>
      </div>
      <section className={`task-card task-card--${feedback}`} aria-live="polite">
        {task.type === 'find-group' && (
          <div className="number-prompt" aria-label={NUMBER_WORDS[task.value]}>{task.value}</div>
        )}
        <h1>{question}</h1>
        <button
          className="listen-button"
          type="button"
          disabled={!soundEnabled}
          onClick={() => speakNorwegian(spokenQuestion)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" />
            <path d="M16 8c2 2 2 6 0 8" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
          Hør igjen
        </button>

        {task.type === 'count-objects' && (
          <div className="counting-stage">
            <div className="counting-object-grid" role="group" aria-label={`Tell ${objectLabels.plural}`}>
              {Array.from({ length: task.value }, (_, objectIndex) => {
                const counted = countedItems.includes(objectIndex)
                return (
                  <button
                    key={objectIndex}
                    className="counting-object-button"
                    type="button"
                    disabled={feedback === 'correct'}
                    aria-pressed={counted}
                    aria-label={`${capitalize(objectLabels.singular)} ${objectIndex + 1}, ${counted ? 'telt' : 'ikke telt'}`}
                    onClick={() => countObject(objectIndex)}
                  >
                    <NumberIllustration kind={task.object} decorative />
                    <span className="counted-mark" aria-hidden="true" />
                  </button>
                )
              })}
            </div>
            <div className="counting-actions">
              <span aria-live="polite">Talt: {countedItems.length}</span>
              <button type="button" onClick={resetCounting}>Tell på nytt</button>
            </div>
          </div>
        )}

        {task.type === 'count-objects' ? (
          <div className="number-answer-grid" aria-label="Velg riktig tall">
            {task.options.map((option) => (
              <button
                key={option}
                type="button"
                disabled={feedback === 'correct'}
                className={feedback === 'correct' && option === task.value ? 'correct' : ''}
                aria-label={NUMBER_WORDS[option]}
                onClick={() => answer(option)}
              >
                {option}
              </button>
            ))}
          </div>
        ) : (
          <div className="group-answer-grid" aria-label="Velg riktig gruppe">
            {task.options.map((option) => (
              <button
                key={option}
                className={feedback === 'correct' && option === task.value ? 'correct' : ''}
                type="button"
                disabled={feedback === 'correct'}
                aria-label={`${NUMBER_WORDS[option]} ${option === 1 ? objectLabels.singular : objectLabels.plural}`}
                onClick={() => answer(option)}
              >
                <span className="counting-object-grid counting-object-grid--small" aria-hidden="true">
                  {Array.from({ length: option }, (_, objectIndex) => (
                    <NumberIllustration key={objectIndex} kind={task.object} decorative />
                  ))}
                </span>
              </button>
            ))}
          </div>
        )}

        {feedback !== 'idle' && (
          <img
            className={`feedback-owl feedback-owl--${feedback}`}
            src={`${import.meta.env.BASE_URL}app-icon.png`}
            alt={feedback === 'correct' ? 'Uglen er glad' : 'Uglen heier på deg'}
          />
        )}
        <p className="feedback" role="status">
          {feedback === 'wrong'
            ? 'Prøv en gang til'
            : feedback === 'correct'
              ? `Ja! Det er ${NUMBER_WORDS[task.value]}.`
              : '\u00a0'}
        </p>
      </section>
    </main>
  )
}
