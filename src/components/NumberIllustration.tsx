import {
  COUNTING_OBJECT_LABELS,
  type CountingObject,
} from '../lib/numberTasks'

interface NumberIllustrationProps {
  kind: CountingObject
  decorative?: boolean
}

export function NumberIllustration({ kind, decorative = false }: NumberIllustrationProps) {
  const accessibilityProps = decorative
    ? { 'aria-hidden': true as const }
    : { role: 'img', 'aria-label': COUNTING_OBJECT_LABELS[kind].singular }

  if (kind === 'ball') {
    return (
      <svg className="counting-illustration" viewBox="0 0 100 100" {...accessibilityProps}>
        <circle cx="50" cy="50" r="42" fill="#ff735f" stroke="#b63e3a" strokeWidth="5" />
        <path d="M15 35c20 4 50 4 70 0M26 80c8-17 9-43 1-61M74 81c-8-17-9-44-1-62" fill="none" stroke="#fff4d7" strokeWidth="6" strokeLinecap="round" />
      </svg>
    )
  }

  if (kind === 'apple') {
    return (
      <svg className="counting-illustration" viewBox="0 0 100 100" {...accessibilityProps}>
        <path d="M49 30c-2-10 2-18 10-24" fill="none" stroke="#69472a" strokeWidth="7" strokeLinecap="round" />
        <path d="M55 19c7-9 18-9 25-3-5 9-15 13-25 3z" fill="#55a95e" />
        <path d="M50 29c25-14 42 5 37 31-5 27-22 36-37 28-15 8-32-1-37-28-5-26 12-45 37-31z" fill="#ef4f4f" stroke="#ac3038" strokeWidth="5" />
        <path d="M29 45c3-7 8-10 14-11" fill="none" stroke="#ff9e89" strokeWidth="6" strokeLinecap="round" />
      </svg>
    )
  }

  return (
    <svg className="counting-illustration" viewBox="0 0 100 100" {...accessibilityProps}>
      <path d="M50 54v36M50 72c-10-10-18-9-25-6M50 78c9-9 17-8 24-5" fill="none" stroke="#3c9d63" strokeWidth="7" strokeLinecap="round" />
      <ellipse cx="50" cy="30" rx="14" ry="23" fill="#ff7eb2" />
      <ellipse cx="50" cy="30" rx="14" ry="23" fill="#ff9d35" transform="rotate(72 50 30)" />
      <ellipse cx="50" cy="30" rx="14" ry="23" fill="#8c72e8" transform="rotate(144 50 30)" />
      <ellipse cx="50" cy="30" rx="14" ry="23" fill="#38bed0" transform="rotate(216 50 30)" />
      <ellipse cx="50" cy="30" rx="14" ry="23" fill="#ffd351" transform="rotate(288 50 30)" />
      <circle cx="50" cy="30" r="13" fill="#7c4b27" />
    </svg>
  )
}
