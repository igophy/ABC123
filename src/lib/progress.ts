export const PROGRESS_STORAGE_KEY = 'abc123-progress-v1'

interface SectionProgress {
  unlockedLevel: number
  completedLevels: number[]
  stars: number
  [key: string]: unknown
}
export interface ProgressV1 {
  version: 1
  letters: SectionProgress
  numbers: SectionProgress
  settings: {
    soundEnabled: boolean
    [key: string]: unknown
  }
  updatedAt: string
  [key: string]: unknown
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

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function positiveInteger(value: unknown, fallback: number): number {
  return Number.isInteger(value) && Number(value) > 0 ? Number(value) : fallback
}

function nonNegativeInteger(value: unknown, fallback: number): number {
  return Number.isInteger(value) && Number(value) >= 0 ? Number(value) : fallback
}

function normalizeCompletedLevels(value: unknown, fallback: number[]): number[] {
  if (!Array.isArray(value)) return fallback
  return Array.from(new Set(value.filter(
    (level): level is number => Number.isInteger(level) && Number(level) > 0,
  )))
}

function normalizeSection(value: unknown, fallback: SectionProgress): SectionProgress {
  const saved = isRecord(value) ? value : {}
  const completedLevels = normalizeCompletedLevels(
    saved.completedLevels,
    fallback.completedLevels,
  )
  let nextIncompleteLevel = 1
  while (completedLevels.includes(nextIncompleteLevel)) nextIncompleteLevel += 1

  return {
    ...fallback,
    ...saved,
    unlockedLevel: Math.max(
      positiveInteger(saved.unlockedLevel, fallback.unlockedLevel),
      nextIncompleteLevel,
    ),
    completedLevels,
    stars: nonNegativeInteger(saved.stars, fallback.stars),
  }
}

export function loadProgress(storage: StorageLike = window.localStorage): ProgressV1 {
  try {
    const savedProgress = storage.getItem(PROGRESS_STORAGE_KEY)

    if (!savedProgress) {
      return createDefaultProgress()
    }

    const parsedProgress = JSON.parse(savedProgress) as unknown

    if (!isRecord(parsedProgress) || parsedProgress.version !== 1) {
      return createDefaultProgress()
    }

    const defaults = createDefaultProgress()
    const savedSettings = isRecord(parsedProgress.settings) ? parsedProgress.settings : {}
    return {
      ...defaults,
      ...parsedProgress,
      version: 1,
      letters: normalizeSection(parsedProgress.letters, defaults.letters),
      numbers: normalizeSection(parsedProgress.numbers, defaults.numbers),
      settings: {
        ...defaults.settings,
        ...savedSettings,
        soundEnabled: typeof savedSettings.soundEnabled === 'boolean'
          ? savedSettings.soundEnabled
          : defaults.settings.soundEnabled,
      },
      updatedAt: typeof parsedProgress.updatedAt === 'string'
        ? parsedProgress.updatedAt
        : defaults.updatedAt,
    }
  } catch {
    return createDefaultProgress()
  }
}

export function completeLevel(
  progress: ProgressV1,
  section: 'letters' | 'numbers',
  level: number,
  totalLevels: number,
): ProgressV1 {
  const completedLevels = Array.from(new Set([
    ...progress[section].completedLevels,
    level,
  ])).sort((a, b) => a - b)

  return {
    ...progress,
    [section]: {
      ...progress[section],
      completedLevels,
      unlockedLevel: Math.max(
        progress[section].unlockedLevel,
        Math.min(level + 1, totalLevels),
      ),
      stars: progress[section].stars + 1,
    },
  }
}

export function completeLetterLevelOne(progress: ProgressV1): ProgressV1 {
  return completeLevel(progress, 'letters', 1, 1)
}

export function completeNumberLevelOne(progress: ProgressV1): ProgressV1 {
  return completeLevel(progress, 'numbers', 1, 1)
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
