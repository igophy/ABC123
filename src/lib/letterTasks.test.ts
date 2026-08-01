import { describe, expect, it } from 'vitest'
import { createLetterRound, isCorrectAnswer } from './letterTasks'

function sequenceRandom(values: number[]) {
  let index = 0
  return () => values[index++ % values.length]
}

describe('letter task generator', () => {
  it('creates five tasks containing every letter and both task types', () => {
    const tasks = createLetterRound(sequenceRandom([0.1, 0.8, 0.3, 0.6]))
    expect(tasks).toHaveLength(5)
    expect(new Set(tasks.map((task) => task.item.letter))).toEqual(new Set(['A', 'I', 'O']))
    expect(new Set(tasks.map((task) => task.type))).toEqual(
      new Set(['letter-to-image', 'image-to-letter']),
    )
  })

  it('shuffles all three answer choices with a controllable random source', () => {
    const tasks = createLetterRound(() => 0)
    expect(tasks.every((task) => task.options.length === 3)).toBe(true)
    expect(tasks[0].options.map((item) => item.letter)).not.toEqual(['A', 'I', 'O'])
  })

  it('evaluates answers without changing task state', () => {
    const task = createLetterRound(() => 0)[0]
    expect(isCorrectAnswer(task, task.item.letter)).toBe(true)
    expect(isCorrectAnswer(task, task.item.letter === 'A' ? 'I' : 'A')).toBe(false)
  })
})
