export type Letter = 'A' | 'I' | 'O'
export type Word = 'ape' | 'is' | 'orm'
export type TaskType = 'letter-to-image' | 'image-to-letter'

export interface LetterItem {
  letter: Letter
  lowercase: string
  word: Word
}

export interface LetterTask {
  id: string
  type: TaskType
  item: LetterItem
  options: LetterItem[]
}

export const LETTER_ITEMS: LetterItem[] = [
  { letter: 'A', lowercase: 'a', word: 'ape' },
  { letter: 'I', lowercase: 'i', word: 'is' },
  { letter: 'O', lowercase: 'o', word: 'orm' },
]

export type RandomSource = () => number

export function shuffle<T>(values: readonly T[], random: RandomSource = Math.random): T[] {
  const result = [...values]
  for (let index = result.length - 1; index > 0; index -= 1) {
    const target = Math.floor(random() * (index + 1))
    ;[result[index], result[target]] = [result[target], result[index]]
  }
  return result
}

export function createLetterRound(random: RandomSource = Math.random): LetterTask[] {
  const allTasks = LETTER_ITEMS.flatMap((item) =>
    (['letter-to-image', 'image-to-letter'] as const).map((type) => ({
      id: `${item.letter}-${type}`,
      type,
      item,
      options: shuffle(LETTER_ITEMS, random),
    })),
  )

  // Removing any one of the six tasks still guarantees every letter and both types.
  return shuffle(allTasks, random).slice(0, 5)
}

export function isCorrectAnswer(task: LetterTask, answer: Letter): boolean {
  return task.item.letter === answer
}
