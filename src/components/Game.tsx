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
      physics: {
        default: 'arcade',
        arcade: {
          gravity: { y: 800 },
          debug: false
        }
      },
      scene: {
        preload: function() {
          this.load.image('chao', 'https://i.imgur.com/8Q1bXQy.png'); // Chão genérico
          this.load.image('player', '/personagens/player.png'); // Sprite 2D real do player
          this.load.image('enemy', '/personagens/enemy.png'); // Sprite 2D real do inimigo
        },
        create: function() {
          // Linha visual do chão
          const graphics = this.add.graphics();
          graphics.lineStyle(4, 0xffffff, 0.7);
          graphics.beginPath();
          graphics.moveTo(0, 612);
          graphics.lineTo(1280, 612);
          graphics.strokePath();

          // Chão físico
          const chao = this.physics.add.staticImage(640, 612, 'chao').setScale(2.5, 0.5).refreshBody();
          // Player
          const player = this.physics.add.sprite(300, 520, 'player').setScale(1.2);
          player.setCollideWorldBounds(true);
          player.body.setBoundsRectangle(new Phaser.Geom.Rectangle(20, 0, 1240, 720));
          this.physics.add.collider(player, chao);
          // Boneco de treino (inimigo parado)
          const treino = this.physics.add.sprite(900, 520, 'enemy').setScale(1.2);
          treino.setCollideWorldBounds(true);
          treino.body.setBoundsRectangle(new Phaser.Geom.Rectangle(20, 0, 1240, 720));
          treino.body.immovable = true;
          treino.body.moves = false;
          this.physics.add.collider(treino, chao);

          // Controles WASD para o player
          this.keys = this.input.keyboard.addKeys({
            W: Phaser.Input.Keyboard.KeyCodes.W,
            A: Phaser.Input.Keyboard.KeyCodes.A,
            S: Phaser.Input.Keyboard.KeyCodes.S,
            D: Phaser.Input.Keyboard.KeyCodes.D,
            SPACE: Phaser.Input.Keyboard.KeyCodes.SPACE
          });
          this.player = player;
        },
        update: function() {
          const player = this.player;
          const keys = this.keys;
          if (!player) return;
          // Movimento horizontal
          if (keys.A.isDown) {
            player.setVelocityX(-220);
          } else if (keys.D.isDown) {
            player.setVelocityX(220);
          } else {
            player.setVelocityX(0);
          }
          // Pular apenas com espaço
          if (keys.SPACE.isDown && player.body.touching.down) {
            player.setVelocityY(-400);
          }
          // Abaixa
          if (keys.S.isDown) {
            // Futuro: animação de abaixar
          }
          // Impede que o boneco ultrapasse a linha do chão
          if (player.y > 612) {
            player.y = 612;
            player.setVelocityY(0);
          }
        }
      }
    }

    const game = new Phaser.Game(config);

    // ESC para voltar ao menu
    const escListener = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onBack();
      }
    };
    window.addEventListener('keydown', escListener);

    return () => {
      game.destroy(true);
      window.removeEventListener('keydown', escListener);
    };
  }, [mode, onBack])

  return (
    <div className="game-container">
      <div className="hud">
        <div className="hud-bar hud-player">
          <span className="hud-nome">Player</span>
          <div className="hud-vida"><div className="hud-vida-fill" /></div>
          <div className="hud-especial"><div className="hud-especial-fill" /></div>
        </div>
        <div className="hud-tempo">90</div>
        <div className="hud-bar hud-inimigo">
          <span className="hud-nome">Inimigo</span>
          <div className="hud-vida"><div className="hud-vida-fill" /></div>
          <div className="hud-especial"><div className="hud-especial-fill" /></div>
        </div>
      </div>
      <div id="game-content" />
    </div>
  )
}

export default Game