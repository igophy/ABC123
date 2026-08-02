import { describe, expect, it } from 'vitest'
import {
  LETTER_ITEMS,
  LETTER_LEVELS,
  createLetterRound,
  getLetterLevel,
  isCorrectAnswer,
} from './letterTasks'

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

  it('covers all 29 Norwegian alphabet letters exactly once in the curriculum', () => {
    const letters = LETTER_ITEMS.map((item) => item.letter)

    expect(letters).toHaveLength(29)
    expect(new Set(letters).size).toBe(29)
    expect(letters).toEqual(expect.arrayContaining(['A', 'Z', 'Æ', 'Ø', 'Å']))
  })

  it('creates a valid five-task round for every level', () => {
    for (const level of LETTER_LEVELS) {
      const tasks = createLetterRound(level.id, sequenceRandom([0.1, 0.8, 0.3, 0.6]))
      const levelLetters = level.items.map((item) => item.letter)

      expect(tasks).toHaveLength(5)
      expect(new Set(tasks.map((task) => task.item.letter))).toEqual(new Set(levelLetters))
      expect(new Set(tasks.map((task) => task.type))).toEqual(
        new Set(['letter-to-image', 'image-to-letter']),
      )
      for (const task of tasks) {
        expect(task.options).toHaveLength(3)
        expect(new Set(task.options.map((item) => item.letter)).size).toBe(3)
        expect(task.options.map((item) => item.letter)).toContain(task.item.letter)
        expect(task.options.every((item) => levelLetters.includes(item.letter))).toBe(true)
      }
    }
  })

  it('falls back safely when an unknown level is requested', () => {
    expect(getLetterLevel(999).id).toBe(1)
    expect(createLetterRound(999, () => 0)).toHaveLength(5)
  })

  it('shuffles all three answer choices with a controllable random source', () => {
    const tasks = createLetterRound(() => 0)
    expect(tasks.every((task) => task.options.length === 3)).toBe(true)
    const correctPositions = tasks.map((task) => (
      task.options.findIndex((item) => item.letter === task.item.letter)
    ))
    expect(new Set(correctPositions)).toEqual(new Set([0, 1, 2]))
  })

  it('evaluates answers without changing task state', () => {
    const task = createLetterRound(() => 0)[0]
    expect(isCorrectAnswer(task, task.item.letter)).toBe(true)
    expect(isCorrectAnswer(task, task.item.letter === 'A' ? 'I' : 'A')).toBe(false)
  })
})
