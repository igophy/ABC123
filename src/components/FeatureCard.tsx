import type { ReactNode } from 'react'
import { ArrowIcon } from './ArrowIcon'

interface FeatureCardProps {
  title: string
  description: string
  className: string
  symbol: ReactNode
  onClick: () => void
}

export function FeatureCard({
  title,
  description,
  className,
  symbol,
  onClick,
}: FeatureCardProps) {
  return (
    <button
      className={`feature-card ${className}`}
      type="button"
      onClick={onClick}
    >
      <span className="feature-card__symbol" aria-hidden="true">
        {symbol}
      </span>
      <span className="feature-card__copy">
        <strong>{title}</strong>
        <span>{description}</span>
      </span>
      <span className="feature-card__arrow" aria-hidden="true">
        <ArrowIcon />
      </span>
    </button>
  )
}
