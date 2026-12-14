# Resposta 05

**Pedido feito à IA** (no início da conversa foi colado o `REGRAS-DO-PROJETO.md`, e o arquivo atual era o `src/treino/Treino.jsx` vazio):

> Acrescente um campo «Buscar por título» que filtra os livros de `src/dados.js` enquanto a pessoa digita, sem diferenciar maiúsculas de minúsculas. Se nenhum livro combinar, mostre «Nenhum livro encontrado.». Altere só o arquivo `src/treino/Treino.jsx`.

## Resposta da IA

```jsx
// src/treino/Treino.jsx
import { useState } from 'react';
import { livros } from '../dados.js';

export default function Treino() {
  const [busca, setBusca] = useState('');

  const encontrados = livros.filter((livro) =>
    livro.titulo.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div className="pagina">
      <h1 className="titulo">Buscar livros</h1>

      <div className="campo">
        <label htmlFor="busca">Buscar por título</label>
        <input id="busca" value={busca} onChange={(e) => setBusca(e.target.value)} />
      </div>

      {encontrados.length === 0 && <p className="aviso">Nenhum livro encontrado.</p>}

      <div className="grade">
        {encontrados.map((livro) => (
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

Pronto. O campo filtra a lista enquanto a pessoa digita.
