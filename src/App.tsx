import { HomeScreen } from './components/HomeScreen'
import { SectionMenu } from './components/SectionMenu'
import { useAppNavigation } from './hooks/useAppNavigation'

function App() {
  const { screen, navigate } = useAppNavigation()

  return (
    <div className="app-shell">
      <div className="background-shape background-shape--one" aria-hidden="true" />
      <div className="background-shape background-shape--two" aria-hidden="true" />

      {screen === 'home' ? (
        <HomeScreen onNavigate={navigate} />
      ) : (
        <SectionMenu section={screen} onBack={() => navigate('home')} />
      )}
    </div>
  )
}

export default App
