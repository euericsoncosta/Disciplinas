// Aula 26: props e listas com map e key.
// Você lê este arquivo, prevê o que aparece na tela e depois faz as alterações do README.

import { livros } from '../dados.js';

function CartaoLivro({ titulo, autor, disponiveis }) {
  return (
    <div className="cartao">
      <h2>{titulo}</h2>
      <p>Autor: {autor}</p>
      <p>Exemplares disponíveis: {disponiveis}</p>
    </div>
  );
}

export default function Aula26() {
  return (
    <div className="pagina">
      <h1 className="titulo">Aula 26: props e listas</h1>

      <h2 className="subtitulo">Três cartões escritos um por um</h2>
      <CartaoLivro titulo="Contos do Litoral" autor="Joana Prado" disponiveis={3} />
      <CartaoLivro titulo="Poemas do Sertão" autor="Antônia Ramos" disponiveis={2} />
      <CartaoLivro titulo="O Farol e a Tempestade" autor="Miguel Torres" disponiveis={0} />

      <h2 className="subtitulo">Os cartões do vetor livros</h2>
      <div className="grade">
        {livros.map((livro) => (
          <CartaoLivro
            key={livro.id}
            titulo={livro.titulo}
            autor={livro.autor}
            disponiveis={livro.disponiveis}
          />
        ))}
      </div>
    </div>
  );
}
