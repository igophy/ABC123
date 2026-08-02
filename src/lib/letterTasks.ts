export const LETTER_LEVELS = [
  {
    id: 1,
    label: 'A, I og O',
    items: [
      { letter: 'A', lowercase: 'a', word: 'ape' },
      { letter: 'I', lowercase: 'i', word: 'is' },
      { letter: 'O', lowercase: 'o', word: 'orm' },
    ],
  },
  {
    id: 2,
    label: 'E, U og Å',
    items: [
      { letter: 'E', lowercase: 'e', word: 'eple' },
      { letter: 'U', lowercase: 'u', word: 'ugle' },
      { letter: 'Å', lowercase: 'å', word: 'ål' },
    ],
  },
  {
    id: 3,
    label: 'M, S, L og F',
    items: [
      { letter: 'M', lowercase: 'm', word: 'mus' },
      { letter: 'S', lowercase: 's', word: 'sol' },
      { letter: 'L', lowercase: 'l', word: 'løve' },
      { letter: 'F', lowercase: 'f', word: 'fisk' },
    ],
  },
  {
    id: 4,
    label: 'R, N, V og K',
    items: [
      { letter: 'R', lowercase: 'r', word: 'rev' },
      { letter: 'N', lowercase: 'n', word: 'nese' },
      { letter: 'V', lowercase: 'v', word: 'vott' },
      { letter: 'K', lowercase: 'k', word: 'katt' },
    ],
  },
  {
    id: 5,
    label: 'T, P, B og D',
    items: [
      { letter: 'T', lowercase: 't', word: 'tog' },
      { letter: 'P', lowercase: 'p', word: 'pære' },
      { letter: 'B', lowercase: 'b', word: 'ball' },
      { letter: 'D', lowercase: 'd', word: 'drage' },
    ],
  },
  {
    id: 6,
    label: 'G, H, J og C',
    items: [
      { letter: 'G', lowercase: 'g', word: 'gris' },
      { letter: 'H', lowercase: 'h', word: 'hus' },
      { letter: 'J', lowercase: 'j', word: 'jordbær' },
      { letter: 'C', lowercase: 'c', word: 'camping' },
    ],
  },
  {
    id: 7,
    label: 'Y, Æ og Ø',
    items: [
      { letter: 'Y', lowercase: 'y', word: 'yoghurt' },
      { letter: 'Æ', lowercase: 'æ', word: 'ærfugl' },
      { letter: 'Ø', lowercase: 'ø', word: 'øgle' },
    ],
  },
  {
    id: 8,
    label: 'Q, W, X og Z',
    items: [
      { letter: 'Q', lowercase: 'q', word: 'quiz' },
      { letter: 'W', lowercase: 'w', word: 'wok' },
      { letter: 'X', lowercase: 'x', word: 'xylofon' },
      { letter: 'Z', lowercase: 'z', word: 'zebra' },
    ],
  },
] as const

export type LetterLevel = (typeof LETTER_LEVELS)[number]
export type LetterItem = LetterLevel['items'][number]
export type Letter = LetterItem['letter']
export type Word = LetterItem['word']
export type TaskType = 'letter-to-image' | 'image-to-letter'
export type RandomSource = () => number

export interface LetterTask {
  id: string
  type: TaskType
  item: LetterItem
  options: LetterItem[]
}

export const LETTER_ITEMS: readonly LetterItem[] = LETTER_LEVELS.flatMap(
  (level) => [...level.items],
)

function safeRandom(random: RandomSource): number {
  const value = random()
  if (!Number.isFinite(value)) return 0
  return Math.min(Math.max(value, 0), 0.9999999999999999)
}

export function shuffle<T>(values: readonly T[], random: RandomSource = Math.random): T[] {
  const result = [...values]
  for (let index = result.length - 1; index > 0; index -= 1) {
    const target = Math.floor(safeRandom(random) * (index + 1))
    ;[result[index], result[target]] = [result[target], result[index]]
  }
  return result
}

export function getLetterLevel(levelId: number): LetterLevel {
  return LETTER_LEVELS.find((level) => level.id === levelId) ?? LETTER_LEVELS[0]
}

function createOptions(
  correctItem: LetterItem,
  levelItems: readonly LetterItem[],
  correctPosition: number,
  random: RandomSource,
): LetterItem[] {
  const distractors = shuffle(
    levelItems.filter((item) => item.letter !== correctItem.letter),
    random,
  ).slice(0, 2)
  distractors.splice(correctPosition, 0, correctItem)
  return distractors
}

export function createLetterRound(random?: RandomSource): LetterTask[]
export function createLetterRound(levelId?: number, random?: RandomSource): LetterTask[]
export function createLetterRound(
  levelOrRandom: number | RandomSource = 1,
  randomSource: RandomSource = Math.random,
): LetterTask[] {
  const levelId = typeof levelOrRandom === 'number' ? levelOrRandom : 1
  const random = typeof levelOrRandom === 'function' ? levelOrRandom : randomSource
  const level = getLetterLevel(levelId)
  const items = shuffle<LetterItem>(level.items, random)
  const baseTasks = items.map((item, index) => ({
    item,
    type: (index % 2 === 0 ? 'letter-to-image' : 'image-to-letter') as TaskType,
  }))

  const extrasNeeded = 5 - baseTasks.length
  const extraTasks = items.slice(0, extrasNeeded).map((item, index) => ({
    item,
    type: baseTasks[index].type === 'letter-to-image'
      ? 'image-to-letter' as const
      : 'letter-to-image' as const,
  }))

  const tasks = shuffle([...baseTasks, ...extraTasks], random)
  const correctPositions = shuffle([0, 1, 2, 0, 2], random)

  return tasks.map(({ item, type }, index) => ({
    id: `${level.id}-${item.letter}-${type}-${index}`,
    type,
    item,
    options: createOptions(item, level.items, correctPositions[index], random),
  }))
}

export function isCorrectAnswer(task: LetterTask, answer: Letter): boolean {
  return task.item.letter === answer
}
