export const SETTINGS_STORAGE_KEY = 'abc123-settings-v1'

type StorageLike = Pick<Storage, 'getItem' | 'setItem'>

export function loadSoundEnabled(storage: StorageLike = window.localStorage): boolean {
  try {
    const parsed = JSON.parse(storage.getItem(SETTINGS_STORAGE_KEY) ?? 'null') as unknown
    return typeof parsed === 'object' && parsed !== null && 'soundEnabled' in parsed
      ? (parsed as { soundEnabled: unknown }).soundEnabled !== false
      : true
  } catch {
    return true
  }
}

export function saveSoundEnabled(enabled: boolean, storage: StorageLike = window.localStorage) {
  storage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify({ version: 1, soundEnabled: enabled }))
}

export function stopSpeech() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel()
}

export function speakNorwegian(text: string) {
  if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) return
  stopSpeech()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'nb-NO'
  utterance.rate = 0.82
  window.speechSynthesis.speak(utterance)
}

export function playSuccessSound() {
  const AudioContextClass = window.AudioContext
  if (!AudioContextClass) return
  const context = new AudioContextClass()
  const oscillator = context.createOscillator()
  const gain = context.createGain()
  oscillator.frequency.setValueAtTime(523, context.currentTime)
  oscillator.frequency.linearRampToValueAtTime(784, context.currentTime + 0.14)
  gain.gain.setValueAtTime(0.08, context.currentTime)
  gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.22)
  oscillator.connect(gain).connect(context.destination)
  oscillator.start()
  oscillator.stop(context.currentTime + 0.22)
  oscillator.addEventListener('ended', () => void context.close())
}
