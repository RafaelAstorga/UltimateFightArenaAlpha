import React from 'react';

interface SelecionarMapaProps {
  mapas: string[];
  onSelecionar: (mapa: string) => void;
  onVoltar?: () => void;
}

const SelecionarMapa: React.FC<SelecionarMapaProps> = ({ mapas, onSelecionar, onVoltar }) => {
  return (
    <div className="selecao-mapa-container">
      {onVoltar && (
        <button className="voltar-personagem" onClick={onVoltar}>Voltar</button>
      )}
      <h2>Selecione o mapa</h2>
      <div className="mapa-grid">
        {mapas.map((nome) => (
          <button key={nome} className="mapa-card" onClick={() => onSelecionar(nome)}>
            {nome}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SelecionarMapa;
