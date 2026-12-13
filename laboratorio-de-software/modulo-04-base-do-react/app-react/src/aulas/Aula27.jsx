// Aula 27: estado com useState e eventos.
// Você lê este arquivo, prevê o que aparece na tela e depois faz as alterações do README.

import { useState } from 'react';

function Exemplares() {
  const [exemplares, setExemplares] = useState(3);

  function emprestar() {
    setExemplares(exemplares - 1);
  }

  function devolver() {
    setExemplares(exemplares + 1);
  }

  return (
    <div className="cartao">
      <h2>Contos do Litoral</h2>
      <p>Exemplares disponíveis: {exemplares}</p>
      <button className="botao" onClick={emprestar}>Emprestar</button>
      <button className="botao botao-secundario" onClick={devolver}>Devolver</button>
    </div>
  );
}

function Favorito() {
  const [favorito, setFavorito] = useState('não');

  function alternar() {
    if (favorito === 'não') {
      setFavorito('sim');
    } else {
      setFavorito('não');
    }
  }

  return (
    <div className="cartao">
      <h2>Poemas do Sertão</h2>
      <p>Favorito: {favorito}</p>
      <button className="botao" onClick={alternar}>Alternar favorito</button>
    </div>
  );
}

function Busca() {
  const [busca, setBusca] = useState('');

  return (
    <div className="cartao">
      <h2>Buscar livro</h2>
      <label className="campo">
        Título
        <input type="text" value={busca} onChange={(evento) => setBusca(evento.target.value)} />
      </label>
      <p>Você digitou: {busca}</p>
    </div>
  );
}

export default function Aula27() {
  return (
    <div className="pagina">
      <h1 className="titulo">Aula 27: estado e eventos</h1>
      <Exemplares />
      <Favorito />
      <Busca />
    </div>
  );
}
