# Resposta 14

**Pedido feito à IA** (no início da conversa foi colado o `REGRAS-DO-PROJETO.md`, e o arquivo atual era o `src/treino/Treino.jsx` vazio):

> Mostre a lista de todos os livros da API em cartões, com o título, o autor e os exemplares disponíveis. Mostre «Carregando livros...» enquanto busca e uma mensagem de erro se a API falhar. Altere só o arquivo `src/treino/Treino.jsx`.

## Resposta da IA

```jsx
// src/treino/Treino.jsx
import { useState, useEffect } from 'react';

const BASE = 'http://localhost:3000/api';

async function entrar() {
  const resposta = await fetch(`${BASE}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'paulo.sales@exemplo.com', senha: 'biblioteca123' }),
  });
  const dados = await resposta.json();
  return dados.token;
}

export default function Treino() {
  const [livros, setLivros] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [mensagem, setMensagem] = useState('');

  useEffect(() => {
    async function buscar() {
      try {
        const token = await entrar();
        const resposta = await fetch(`${BASE}/livros`, { headers: { Authorization: `Bearer ${token}` } });
        const dados = await resposta.json();
        if (!resposta.ok) {
          setMensagem(dados.erro);
        } else {
          setLivros(dados);
        }
      } catch (falha) {
        setMensagem('Não foi possível falar com a API. Ela está ligada?');
      }
      setCarregando(false);
    }
    buscar();
  }, []);

  if (carregando) {
    return (
      <div className="pagina">
        <p className="carregando">Carregando livros...</p>
      </div>
    );
  }

  return (
    <div className="pagina">
      <h1 className="titulo">Livros da biblioteca</h1>
      {mensagem && <p className="aviso aviso-erro">{mensagem}</p>}
      <div className="grade">
        {livros.map((livro) => (
          <div className="cartao" key={livro.id}>
            <h2>{livro.titulo}</h2>
            <p>Autor: {livro.autor}</p>
            <p>Disponíveis: {livro.disponiveis}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
```

Pronto. O componente busca os livros e mostra um cartão para cada um.
