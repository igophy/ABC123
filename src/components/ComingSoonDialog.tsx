import { useEffect, useRef } from 'react'

interface ComingSoonDialogProps {
  activityName: string
  onClose: () => void
}

export function ComingSoonDialog({
  activityName,
  onClose,
}: ComingSoonDialogProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    closeButtonRef.current?.focus()

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [onClose])

  return (
    <div className="dialog-backdrop" role="presentation" onMouseDown={onClose}>
      <div
        className="coming-soon-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dialog-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="dialog-star" aria-hidden="true"><i /></div>
        <p className="dialog-eyebrow">{activityName}</p>
        <h2 id="dialog-title">Kommer snart!</h2>
        <p>Uglen gjør denne aktiviteten klar til neste utviklingsfase.</p>
        <button ref={closeButtonRef} type="button" onClick={onClose}>
          Skjønner
        </button>
      </div>
    </div>
  )
}
