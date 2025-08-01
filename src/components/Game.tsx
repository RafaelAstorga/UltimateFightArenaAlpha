import React, { useEffect } from 'react'
import Phaser from 'phaser'

interface GameProps {
  mode: string
  onBack: () => void
}

function Game({ mode, onBack }: GameProps) {
  useEffect(() => {
    const config: Phaser.Types.Core.GameConfig = {
      type: Phaser.AUTO,
      width: 1280,
      height: 720,
      parent: 'game-content',
      scene: {
        preload: function() {
          // Load assets based on game mode
          console.log(`Loading assets for ${mode} mode`)
        },
        create: function() {
          // Initialize game based on mode
          console.log(`Initializing ${mode} mode`)
        },
        update: function() {
          // Game loop
        }
      }
    }

    const game = new Phaser.Game(config)

    return () => {
      game.destroy(true)
    }
  }, [mode])

  return (
    <div className="game-container">
      <div id="game-content" />
      <div className="game-controls">
        <button className="back-button" onClick={onBack}>
          Voltar ao Menu
        </button>
      </div>
    </div>
  )
}

export default Game