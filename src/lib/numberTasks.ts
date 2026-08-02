export type NumberValue = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10
export type NumberTaskType = 'count-objects' | 'find-group'
export type CountingObject = 'ball' | 'apple' | 'flower'
export type RandomSource = () => number

export interface NumberLevel {
  id: number
  label: string
  values: readonly NumberValue[]
}

export interface NumberTask {
  id: string
  type: NumberTaskType
  value: NumberValue
  object: CountingObject
  options: NumberValue[]
}

export const NUMBER_VALUES: readonly NumberValue[] = [1, 2, 3, 4, 5]
export const ALL_NUMBER_VALUES: readonly NumberValue[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
export const NUMBER_LEVELS: readonly NumberLevel[] = [
  { id: 1, label: 'Tallene 1–5', values: NUMBER_VALUES },
  { id: 2, label: 'Tallene 6–10', values: [6, 7, 8, 9, 10] },
]
export const COUNTING_OBJECTS: readonly CountingObject[] = ['ball', 'apple', 'flower']

export const NUMBER_WORDS: Record<NumberValue, string> = {
  1: 'én',
  2: 'to',
  3: 'tre',
  4: 'fire',
  5: 'fem',
  6: 'seks',
  7: 'sju',
  8: 'åtte',
  9: 'ni',
  10: 'ti',
}

export const COUNTING_OBJECT_LABELS: Record<
  CountingObject,
  { singular: string; plural: string }
> = {
  ball: { singular: 'ball', plural: 'baller' },
  apple: { singular: 'eple', plural: 'epler' },
  flower: { singular: 'blomst', plural: 'blomster' },
}

function safeRandom(random: RandomSource): number {
  const value = random()
  if (!Number.isFinite(value)) return 0
  return Math.min(Math.max(value, 0), 0.9999999999999999)
}

function shuffle<T>(values: readonly T[], random: RandomSource): T[] {
  const result = [...values]
  for (let index = result.length - 1; index > 0; index -= 1) {
    const target = Math.floor(safeRandom(random) * (index + 1))
    ;[result[index], result[target]] = [result[target], result[index]]
  }
  return result
}

export function getNumberLevel(levelId: number): NumberLevel {
  return NUMBER_LEVELS.find((level) => level.id === levelId) ?? NUMBER_LEVELS[0]
}

function createOptions(
  value: NumberValue,
  levelValues: readonly NumberValue[],
  correctPosition: number,
  random: RandomSource,
): NumberValue[] {
  const distractors = shuffle(
    levelValues.filter((candidate) => candidate !== value),
    random,
  ).slice(0, 2)
  distractors.splice(correctPosition, 0, value)
  return distractors
}

export function createNumberRound(random?: RandomSource): NumberTask[]
export function createNumberRound(levelId?: number, random?: RandomSource): NumberTask[]
export function createNumberRound(
  levelOrRandom: number | RandomSource = 1,
  randomSource: RandomSource = Math.random,
): NumberTask[] {
  const levelId = typeof levelOrRandom === 'number' ? levelOrRandom : 1
  const random = typeof levelOrRandom === 'function' ? levelOrRandom : randomSource
  const level = getNumberLevel(levelId)
  const values = shuffle(level.values, random)
  const majorityType: NumberTaskType = safeRandom(random) < 0.5
    ? 'count-objects'
    : 'find-group'
  const minorityType: NumberTaskType = majorityType === 'count-objects'
    ? 'find-group'
    : 'count-objects'
  const types = shuffle<NumberTaskType>(
    [majorityType, majorityType, majorityType, minorityType, minorityType],
    random,
  )

  // Every round uses all three answer positions, including with a predictable random source.
  const correctPositions = shuffle([0, 1, 2, 0, 2], random)

  return values.map((value, index) => {
    const objectIndex = Math.floor(safeRandom(random) * COUNTING_OBJECTS.length)
    const object = COUNTING_OBJECTS[objectIndex]

    return {
      id: `${level.id}-${value}-${types[index]}-${index}`,
      type: types[index],
      value,
      object,
      options: createOptions(value, level.values, correctPositions[index], random),
    }
  })
}

export function isCorrectNumberAnswer(task: NumberTask, answer: NumberValue): boolean {
  return task.value === answer
}
