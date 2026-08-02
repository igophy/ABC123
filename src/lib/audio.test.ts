import { describe, expect, it } from 'vitest'
import { SETTINGS_STORAGE_KEY, loadSoundEnabled, saveSoundEnabled } from './audio'

function memoryStorage(value: string | null = null) {
  let saved = value
  return {
    getItem: (key: string) => key === SETTINGS_STORAGE_KEY ? saved : null,
    setItem: (_key: string, next: string) => { saved = next },
    read: () => saved,
  }
}

describe('sound setting', () => {
  it('uses one shared settings key for all activities', () => {
    expect(SETTINGS_STORAGE_KEY).toBe('abc123-settings-v1')
  })

  it('is enabled by default and survives storage', () => {
    const storage = memoryStorage()
    expect(loadSoundEnabled(storage)).toBe(true)
    saveSoundEnabled(false, storage)
    expect(storage.read()).toContain('"soundEnabled":false')
    expect(loadSoundEnabled(storage)).toBe(false)
  })

  it('falls back safely for invalid settings', () => {
    expect(loadSoundEnabled(memoryStorage('{broken'))).toBe(true)
  })
})
