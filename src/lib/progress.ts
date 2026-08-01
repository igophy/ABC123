export const PROGRESS_STORAGE_KEY = 'abc123-progress-v1'

interface SectionProgress {
  unlockedLevel: number
  completedLevels: number[]
  stars: number
}
export interface ProgressV1 {
  version: 1
  letters: SectionProgress
  numbers: SectionProgress
  settings: {
    soundEnabled: boolean
  }
  updatedAt: string
}

type StorageLike = Pick<Storage, 'getItem' | 'setItem'>

export function createDefaultProgress(): ProgressV1 {
  return {
    version: 1,
    letters: {
      unlockedLevel: 1,
      completedLevels: [],
      stars: 0,
    },
    numbers: {
      unlockedLevel: 1,
      completedLevels: [],
      stars: 0,
    },
    settings: {
      soundEnabled: true,
    },
    updatedAt: new Date().toISOString(),
  }
}

export function loadProgress(storage: StorageLike = window.localStorage): ProgressV1 {
  try {
    const savedProgress = storage.getItem(PROGRESS_STORAGE_KEY)

    if (!savedProgress) {
      return createDefaultProgress()
    }

    const parsedProgress = JSON.parse(savedProgress) as Partial<ProgressV1>

    if (parsedProgress.version !== 1) {
      return createDefaultProgress()
    }

    const defaults = createDefaultProgress()
    return {
      ...defaults,
      ...parsedProgress,
      letters: { ...defaults.letters, ...parsedProgress.letters },
      numbers: { ...defaults.numbers, ...parsedProgress.numbers },
      settings: { ...defaults.settings, ...parsedProgress.settings },
    }
  } catch {
    return createDefaultProgress()
  }
}

export function completeLetterLevelOne(progress: ProgressV1): ProgressV1 {
  return {
    ...progress,
    letters: {
      ...progress.letters,
      completedLevels: Array.from(new Set([...progress.letters.completedLevels, 1])),
      stars: progress.letters.stars + 1,
    },
  }
}

export function saveProgress(
  progress: ProgressV1,
  storage: StorageLike = window.localStorage,
) {
  storage.setItem(
    PROGRESS_STORAGE_KEY,
    JSON.stringify({ ...progress, updatedAt: new Date().toISOString() }),
  )
}
