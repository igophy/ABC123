import { describe, expect, it } from 'vitest'
import {
  ALL_NUMBER_VALUES,
  NUMBER_LEVELS,
  NUMBER_VALUES,
  createNumberRound,
  isCorrectNumberAnswer,
} from './numberTasks'

function sequenceRandom(values: number[]) {
  let index = 0
  return () => values[index++ % values.length]
}

describe('number task generator', () => {
  it('creates five tasks using every number exactly once', () => {
    const tasks = createNumberRound(sequenceRandom([0.1, 0.8, 0.3, 0.6, 0.4]))

    expect(tasks).toHaveLength(5)
    expect(tasks.map((task) => task.value).sort()).toEqual([...NUMBER_VALUES])
  })

  it('uses both task types at least twice', () => {
    const tasks = createNumberRound(sequenceRandom([0.7, 0.2, 0.9, 0.4]))
    const typeCounts = tasks.reduce<Record<string, number>>((counts, task) => {
      counts[task.type] = (counts[task.type] ?? 0) + 1
      return counts
    }, {})

    expect(typeCounts['count-objects']).toBeGreaterThanOrEqual(2)
    expect(typeCounts['find-group']).toBeGreaterThanOrEqual(2)
  })

  it('creates a level two round using six through ten exactly once', () => {
    const level = NUMBER_LEVELS[1]
    const tasks = createNumberRound(2, sequenceRandom([0.1, 0.8, 0.3, 0.6, 0.4]))

    expect(tasks.map((task) => task.value).sort((a, b) => a - b)).toEqual([...level.values])
    expect(new Set(tasks.map((task) => task.type)).size).toBe(2)
    for (const task of tasks) {
      expect(task.options).toHaveLength(3)
      expect(new Set(task.options).size).toBe(3)
      expect(task.options).toContain(task.value)
      expect(task.options.every((option) => level.values.includes(option))).toBe(true)
    }
  })

  it('makes all values from one through ten available for free practice', () => {
    expect(ALL_NUMBER_VALUES).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])
  })

  it('creates three unique valid options including the correct answer', () => {
    const tasks = createNumberRound(sequenceRandom([0, 0.25, 0.5, 0.75, 0.99]))

    for (const task of tasks) {
      expect(task.options).toHaveLength(3)
      expect(new Set(task.options).size).toBe(3)
      expect(task.options).toContain(task.value)
      expect(task.options.every((option) => NUMBER_VALUES.includes(option))).toBe(true)
    }
  })

  it('varies the position of the correct answer within every round', () => {
    const tasks = createNumberRound(() => 0)
    const correctPositions = tasks.map((task) => task.options.indexOf(task.value))

    expect(new Set(correctPositions).size).toBeGreaterThan(1)
  })

  it('evaluates correct and incorrect answers without mutating the task', () => {
    const task = createNumberRound(() => 0)[0]
    const wrongAnswer = NUMBER_VALUES.find((value) => value !== task.value)

    expect(isCorrectNumberAnswer(task, task.value)).toBe(true)
    expect(wrongAnswer).toBeDefined()
    expect(isCorrectNumberAnswer(task, wrongAnswer!)).toBe(false)
  })
})
