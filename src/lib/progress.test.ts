import { describe, expect, it } from 'vitest'
import {
  PROGRESS_STORAGE_KEY,
  createDefaultProgress,
  loadProgress,
  saveProgress,
  completeLetterLevelOne,
  completeNumberLevelOne,
  completeLevel,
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

  it('unlocks the next level while adding one star per completed round', () => {
    const firstRound = completeLevel(createDefaultProgress(), 'letters', 1, 8)
    const replay = completeLevel(firstRound, 'letters', 1, 8)
    const secondLevel = completeLevel(replay, 'letters', 2, 8)

    expect(firstRound.letters.unlockedLevel).toBe(2)
    expect(secondLevel.letters.unlockedLevel).toBe(3)
    expect(secondLevel.letters.completedLevels).toEqual([1, 2])
    expect(secondLevel.letters.stars).toBe(3)
  })

  it('does not unlock beyond the final level', () => {
    const progress = createDefaultProgress()
    progress.numbers.unlockedLevel = 2

    const completed = completeLevel(progress, 'numbers', 2, 2)

    expect(completed.numbers.unlockedLevel).toBe(2)
    expect(completed.numbers.completedLevels).toEqual([2])
  })

  it('stores number stars without changing letter progress', () => {
    const progress = createDefaultProgress()
    progress.letters.completedLevels = [1]
    progress.letters.stars = 3

    const completed = completeNumberLevelOne(progress)

    expect(completed.numbers.completedLevels).toEqual([1])
    expect(completed.numbers.stars).toBe(1)
    expect(completed.letters.completedLevels).toEqual([1])
    expect(completed.letters.stars).toBe(3)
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

  it('unlocks the next level for progress saved by the older one-level app', () => {
    const storage = createMemoryStorage(JSON.stringify({
      version: 1,
      letters: { unlockedLevel: 1, stars: 2, completedLevels: [1] },
      numbers: { unlockedLevel: 1, stars: 1, completedLevels: [1] },
    }))
    const progress = loadProgress(storage)

    expect(progress.letters.unlockedLevel).toBe(2)
    expect(progress.numbers.unlockedLevel).toBe(2)
    expect(progress.letters.stars).toBe(2)
    expect(progress.numbers.stars).toBe(1)
  })

  it('normalizes invalid section values without crashing', () => {
    const storage = createMemoryStorage(JSON.stringify({
      version: 1,
      letters: { stars: -2, completedLevels: 'wrong' },
      numbers: { unlockedLevel: 0, stars: 'many', completedLevels: [1, 1, -3, '2'] },
      settings: { soundEnabled: 'yes' },
    }))
    const progress = loadProgress(storage)

    expect(progress.letters.stars).toBe(0)
    expect(progress.letters.completedLevels).toEqual([])
    expect(progress.numbers.unlockedLevel).toBe(2)
    expect(progress.numbers.stars).toBe(0)
    expect(progress.numbers.completedLevels).toEqual([1])
    expect(progress.settings.soundEnabled).toBe(true)
  })

  it('preserves unknown version one progress fields', () => {
    const storage = createMemoryStorage(JSON.stringify({
      version: 1,
      letters: { stars: 2, legacyReward: 'owl-hat' },
      numbers: { stars: 1, futureSetting: true },
      profileHint: 'keep-me',
    }))
    const progress = loadProgress(storage)
    const completed = completeNumberLevelOne(progress)

    expect(completed.profileHint).toBe('keep-me')
    expect(completed.letters.legacyReward).toBe('owl-hat')
    expect(completed.numbers.futureSetting).toBe(true)
  })
})
