import { useState } from 'react'
import './styles.css'
import MenuInicial from './components/MenuInicial'
import Game from './components/Game'

function App() {
  const [gameMode, setGameMode] = useState<string | null>(null)

  return (
    <div className="app-container">
      {!gameMode ? (
        <MenuInicial onStartGame={(mode) => setGameMode(mode)} />
      ) : (
        <Game mode={gameMode} onBack={() => setGameMode(null)} />
      )}
    </div>
  )
}

export default App