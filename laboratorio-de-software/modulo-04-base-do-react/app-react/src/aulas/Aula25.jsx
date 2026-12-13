// Aula 25: componente e JSX.
// Você lê este arquivo, prevê o que aparece na tela e depois faz as alterações do README.

import { livro } from '../dados.js';

function CartaoLivro() {
  return (
    <div className="cartao">
      <h2>{livro.titulo}</h2>
      <p>Autor: {livro.autor}</p>
      <p>Ano: {livro.ano}</p>
      <p>Exemplares disponíveis: {livro.disponiveis}</p>
    </div>
  );
}

export default function Aula25() {
  return (
    <div className="pagina">
      <h1 className="titulo">Aula 25: componente e JSX</h1>
      <CartaoLivro />
    </div>
  );
}
