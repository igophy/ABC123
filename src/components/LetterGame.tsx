import { useEffect, useMemo, useRef, useState } from 'react'
import { playSuccessSound, speakNorwegian, stopSpeech } from '../lib/audio'
import { createLetterRound, isCorrectAnswer, type Letter } from '../lib/letterTasks'
import { BackButton } from './BackButton'
import { LetterIllustration } from './LetterIllustration'
import { SoundButton } from './SoundButton'

interface Props { level: number; soundEnabled: boolean; onToggleSound: () => void; onComplete: () => void; onBack: () => void }
export function LetterGame({ level, soundEnabled, onToggleSound, onComplete, onBack }: Props) {
  const tasks = useMemo(() => createLetterRound(level), [level])
  const [index, setIndex] = useState(0)
  const [feedback, setFeedback] = useState<'idle' | 'wrong' | 'correct'>('idle')
  const transitionTimer = useRef<number | null>(null)
  const task = tasks[index]
  const question = task.type === 'letter-to-image'
    ? `Hvilket bilde begynner med ${task.item.letter}?`
    : `Hvilken bokstav begynner ${task.item.word} med?`

  useEffect(() => {
    if (soundEnabled) speakNorwegian(`${question} ${task.item.letter}, ${task.item.word}.`)
    return stopSpeech
  }, [index, question, soundEnabled, task.item.letter, task.item.word])

  useEffect(() => () => {
    if (transitionTimer.current !== null) window.clearTimeout(transitionTimer.current)
  }, [])

  function answer(letter: Letter) {
    if (feedback === 'correct') return
    if (!isCorrectAnswer(task, letter)) { setFeedback('wrong'); return }
    setFeedback('correct')
    if (soundEnabled) playSuccessSound()
    transitionTimer.current = window.setTimeout(() => {
      if (index === tasks.length - 1) onComplete()
      else { setIndex((value) => value + 1); setFeedback('idle') }
    }, 950)
  }

  return <main className="screen game-screen">
    <div className="game-topbar"><BackButton onClick={onBack} /><SoundButton enabled={soundEnabled} onToggle={onToggleSound} /></div>
      <div className="progress-row"><strong>Nivå {level} · Oppgave {index + 1} av 5</strong><div className="progress-dots" aria-hidden="true">{tasks.map((item, dot) => <i key={item.id} className={dot <= index ? 'active' : ''} />)}</div></div>
    <section className={`task-card task-card--${feedback}`} aria-live="polite">
      {task.type === 'letter-to-image' ? <div className="letter-prompt" aria-label={`${task.item.letter}, ${task.item.lowercase}`}>{task.item.letter} <small>{task.item.lowercase}</small></div> : <LetterIllustration word={task.item.word} />}
      <h1>{question}</h1>
      <button className="listen-button" type="button" disabled={!soundEnabled} onClick={() => speakNorwegian(`${question} ${task.item.letter}, ${task.item.word}.`)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8c2 2 2 6 0 8" fill="none" stroke="currentColor" strokeWidth="2"/></svg>Hør igjen</button>
      <div className="answer-grid">{task.options.map((item) => <button key={item.letter} disabled={feedback === 'correct'} className={feedback === 'correct' && item.letter === task.item.letter ? 'correct' : ''} type="button" onClick={() => answer(item.letter)} aria-label={task.type === 'letter-to-image' ? item.word : `${item.letter}, ${item.lowercase}`}>{task.type === 'letter-to-image' ? <LetterIllustration word={item.word} decorative /> : <span className="letter-answer">{item.letter} <small>{item.lowercase}</small></span>}</button>)}</div>
      {feedback !== 'idle' && <img className={`feedback-owl feedback-owl--${feedback}`} src={`${import.meta.env.BASE_URL}app-icon.png`} alt={feedback === 'correct' ? 'Uglen er glad' : 'Uglen heier på deg'} />}
      <p className="feedback" role="status">{feedback === 'wrong' ? 'Prøv en gang til' : feedback === 'correct' ? `Ja! ${task.item.word[0].toUpperCase() + task.item.word.slice(1)} begynner med ${task.item.letter}.` : '\u00a0'}</p>
    </section>
  </main>
}
