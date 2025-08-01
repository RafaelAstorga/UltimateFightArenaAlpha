import React, { useState } from 'react';

interface MenuInicialProps {
  onStartGame: (mode: string, config?: { dificuldade: string, tempo: number }) => void;
}

function MenuInicial({ onStartGame }: MenuInicialProps) {
  const [selectedMode, setSelectedMode] = useState<string | null>(null);
  const [showConfig, setShowConfig] = useState(false);
  const [dificuldade, setDificuldade] = useState('médio');
  const [tempo, setTempo] = useState(90);

  return (
    <div className="menu-container">
      {!selectedMode && !showConfig ? (
        <>
          <h1>UltimateFightArena</h1>
          <div className="menu-buttons">
            <button onClick={() => setSelectedMode('survival')}>Modo Sobrevivência</button>
            <button onClick={() => setSelectedMode('versus')}>Modo Versus</button>
            <button onClick={() => setShowConfig(true)}>Configurações</button>
          </div>
        </>
      ) : null}
      {showConfig && (
        <div className="config-panel">
          <h2>Configurações</h2>
          <div className="config-row">
            <div className="config-group">
              <label>Dificuldade:</label>
              <select value={dificuldade} onChange={e => setDificuldade(e.target.value)}>
                <option value="fácil">Fácil</option>
                <option value="médio">Médio</option>
                <option value="difícil">Difícil</option>
                <option value="super difícil">Super Difícil</option>
              </select>
            </div>
            <div className="config-group">
              <label>Tempo de partida:</label>
              <select value={tempo} onChange={e => setTempo(Number(e.target.value))}>
                <option value={10}>10 segundos</option>
                <option value={20}>20 segundos</option>
                <option value={30}>30 segundos</option>
                <option value={40}>40 segundos</option>
                <option value={50}>50 segundos</option>
                <option value={60}>60 segundos</option>
                <option value={70}>70 segundos</option>
                <option value={80}>80 segundos</option>
                <option value={90}>90 segundos</option>
                <option value={0}>Infinito</option>
              </select>
            </div>
          </div>
          <div className="menu-buttons config-actions">
            <button onClick={() => setShowConfig(false)}>Voltar</button>
            <button onClick={() => { setShowConfig(false); onStartGame('config', { dificuldade, tempo }); }}>Salvar</button>
          </div>
        </div>
      )}
      {selectedMode && !showConfig && (
        <div className="mode-select">
          <h2>{selectedMode === 'survival' ? 'Modo Sobrevivência' : 'Modo Versus'}</h2>
          <div className="menu-buttons">
            {selectedMode === 'versus' && (
              <>
                <button onClick={() => onStartGame('pvp')}>Jogador vs Jogador</button>
                <button onClick={() => onStartGame('cpu')}>Jogador vs CPU</button>
              </>
            )}
            {selectedMode === 'survival' && (
              <button onClick={() => onStartGame('survival')}>Começar</button>
            )}
            <button className="back-button" onClick={() => setSelectedMode(null)}>Voltar</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default MenuInicial;