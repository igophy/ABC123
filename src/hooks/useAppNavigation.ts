import { useCallback, useEffect, useState } from 'react'
import type { Screen } from '../types/navigation'

const screenByHash: Record<string, Screen> = {
  '#bokstaver': 'letters',
  '#tall': 'numbers',
}
const hashByScreen: Record<Screen, string> = {
  home: '',
  letters: '#bokstaver',
  numbers: '#tall',
}

function screenFromLocation(): Screen {
  return screenByHash[window.location.hash] ?? 'home'
}

export function useAppNavigation() {
  const [screen, setScreen] = useState<Screen>(screenFromLocation)

  useEffect(() => {
    const handleHashChange = () => setScreen(screenFromLocation())

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const navigate = useCallback((nextScreen: Screen) => {
    const nextHash = hashByScreen[nextScreen]

    if (window.location.hash === nextHash) {
      setScreen(nextScreen)
      return
    }

    if (nextScreen === 'home') {
      window.history.pushState(null, '', `${window.location.pathname}${window.location.search}`)
      setScreen('home')
      return
    }

    window.location.hash = nextHash
  }, [])

  return { screen, navigate }
}
