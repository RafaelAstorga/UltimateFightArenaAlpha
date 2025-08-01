import React, { useState } from 'react';
import SelecionarPersonagem from './SelecionarPersonagem';
import SelecionarMapa from './SelecionarMapa';

interface MenuInicialProps {
  onStartGame: (mode: string, config?: { dificuldade: string, tempo: number }, personagem?: string) => void;
}

const personagens = [
  'Naruto',
  'Sasuke',
  'Goku',
  'Vegeta',
  'Luffy',
  'Tanjiro'
];

const mapas = [
  'Cidade em Ruínas',
  'Templo do Dragão'
];

function MenuInicial({ onStartGame }: MenuInicialProps) {
  const [selectedMode, setSelectedMode] = useState<string | null>(null);
  const [showConfig, setShowConfig] = useState(false);
  const [dificuldade, setDificuldade] = useState('médio');
  const [tempo, setTempo] = useState(90);
  const [showPersonagem, setShowPersonagem] = useState(false);
  const [showMapa, setShowMapa] = useState(false);
  const [personagemSelecionado, setPersonagemSelecionado] = useState<string | null>(null);

  const handleSelecionarModo = (modo: string) => {
    setSelectedMode(modo);
    setShowPersonagem(true);
  };

  const handleSelecionarPersonagem = (personagem: string) => {
    setShowPersonagem(false);
    setPersonagemSelecionado(personagem);
    setShowMapa(true);
  };

  const handleSelecionarMapa = (mapa: string) => {
    setShowMapa(false);
    onStartGame(selectedMode!, { dificuldade, tempo }, personagemSelecionado!);
    // Aqui você pode passar o mapa selecionado para o Game futuramente
  };

  return (
    <div className="menu-container">
      {!selectedMode && !showConfig ? (
        <>
          <h1>UltimateFightArena</h1>
          <div className="menu-buttons">
            <button onClick={() => handleSelecionarModo('survival')}>Modo Sobrevivência</button>
            <button onClick={() => handleSelecionarModo('versus')}>Modo Versus</button>
            <button onClick={() => handleSelecionarModo('treino')}>Treino</button>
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
      {showPersonagem && !showMapa && (
        <SelecionarPersonagem 
          personagens={personagens} 
          onSelecionar={handleSelecionarPersonagem} 
          onVoltar={() => { setShowPersonagem(false); setSelectedMode(null); }}
        />
      )}
      {showMapa && (
        <SelecionarMapa 
          mapas={mapas} 
          onSelecionar={handleSelecionarMapa} 
          onVoltar={() => { setShowMapa(false); setShowPersonagem(true); }}
        />
      )}
    </div>
  );
}

export default MenuInicial;