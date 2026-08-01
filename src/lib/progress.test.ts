import { describe, expect, it } from 'vitest'
import {
  PROGRESS_STORAGE_KEY,
  createDefaultProgress,
  loadProgress,
  saveProgress,
  completeLetterLevelOne,
} from './progress'

function createMemoryStorage(initialValue: string | null = null) {
  let value = initialValue

  return {
    getItem: (key: string) => (key === PROGRESS_STORAGE_KEY ? value : null),
    setItem: (key: string, nextValue: string) => {
      if (key === PROGRESS_STORAGE_KEY) value = nextValue
    },
    read: () => value,
  }
}

describe('progress storage', () => {
  it('starts at level one with sound enabled', () => {
    const progress = createDefaultProgress()

    expect(progress.version).toBe(1)
    expect(progress.letters.unlockedLevel).toBe(1)
    expect(progress.numbers.unlockedLevel).toBe(1)
    expect(progress.settings.soundEnabled).toBe(true)
  })

  it('falls back safely when stored data is invalid', () => {
    const storage = createMemoryStorage('{not-json')

    expect(loadProgress(storage).version).toBe(1)
    expect(loadProgress(storage).letters.completedLevels).toEqual([])
  })

  it('saves and reloads version one progress', () => {
    const storage = createMemoryStorage()
    const progress = createDefaultProgress()
    progress.letters.stars = 3

    saveProgress(progress, storage)

    expect(storage.read()).toContain('"stars":3')
    expect(loadProgress(storage).letters.stars).toBe(3)
  })

  it('adds one star per completed round without duplicating the level', () => {
    const once = completeLetterLevelOne(createDefaultProgress())
    const twice = completeLetterLevelOne(once)
    expect(twice.letters.stars).toBe(2)
    expect(twice.letters.completedLevels).toEqual([1])
  })

  it('merges older partial version one progress with current defaults', () => {
    const storage = createMemoryStorage(JSON.stringify({
      version: 1,
      letters: { stars: 4 },
    }))
    const progress = loadProgress(storage)
    expect(progress.letters.stars).toBe(4)
    expect(progress.letters.completedLevels).toEqual([])
    expect(progress.numbers.unlockedLevel).toBe(1)
  })
})
