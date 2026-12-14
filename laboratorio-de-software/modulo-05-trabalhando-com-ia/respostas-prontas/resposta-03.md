# Resposta 03

**Pedido feito à IA** (no início da conversa foi colado o `REGRAS-DO-PROJETO.md`, e o arquivo atual era o `src/treino/Treino.jsx` vazio):

> Mostre só os livros que têm exemplares disponíveis (use os dados de `src/dados.js`), em cartões com o título e o autor. Acima dos cartões, uma linha «N livros disponíveis». Altere só o arquivo `src/treino/Treino.jsx`.

## Resposta da IA

```jsx
// src/treino/Treino.jsx
import { livros } from '../dados.js';

export default function Treino() {
  const disponiveis = livros.filter((livro) => livro.disponiveis > 0);

  return (
    <div className="pagina">
      <h1 className="titulo">Livros disponíveis</h1>
      <p>{disponiveis.length} livros disponíveis</p>

      <div className="grade">
        {disponiveis.map((livro) => (
          <div className="cartao" key={livro.id}>
            <h2>{livro.titulo}</h2>
            <p>Autor: {livro.autor}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
```

Pronto. Filtrei os livros e mostrei o contador acima dos cartões.
