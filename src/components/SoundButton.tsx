interface SoundButtonProps { enabled: boolean; onToggle: () => void }

export function SoundButton({ enabled, onToggle }: SoundButtonProps) {
  return <button className="sound-button" type="button" onClick={onToggle} aria-pressed={enabled}>
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d={enabled ? 'M16 8c2 2 2 6 0 8M18.5 5.5c4 4 4 9 0 13' : 'm17 9 5 5m0-5-5 5'} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
    {enabled ? 'Lyd på' : 'Lyd av'}
  </button>
}
