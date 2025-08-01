import React from 'react';

interface SelecionarPersonagemProps {
  personagens: string[];
  onSelecionar: (personagem: string) => void;
  onVoltar?: () => void;
}

const efeitoAudio = new Audio('/select.mp3'); // Adicione um arquivo select.mp3 na pasta public

const SelecionarPersonagem: React.FC<SelecionarPersonagemProps> = ({ personagens, onSelecionar, onVoltar }) => {
  const handleClick = (nome: string) => {
    efeitoAudio.currentTime = 0;
    efeitoAudio.play();
    onSelecionar(nome);
  };

  return (
    <div className="selecao-personagem-container">
      {onVoltar && (
        <button className="voltar-personagem" onClick={onVoltar}>Voltar</button>
      )}
      <h2>Selecione seu personagem</h2>
      <div className="personagem-grid">
        {personagens.map((nome) => (
          <div key={nome} className="personagem-card-wrapper">
            <button className="personagem-card" onClick={() => handleClick(nome)}>
              {/* <img src={`/personagens/${nome.toLowerCase()}.png`} alt={nome} className="personagem-img" /> */}
            </button>
            <div className="personagem-nome">{nome}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SelecionarPersonagem;
