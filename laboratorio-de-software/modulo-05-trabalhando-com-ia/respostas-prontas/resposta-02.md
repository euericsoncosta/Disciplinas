# Resposta 02

**Pedido feito à IA** (no início da conversa foi colado o `REGRAS-DO-PROJETO.md`, e o arquivo atual era o `src/treino/Treino.jsx` vazio):

> Mostre a lista de todos os livros da API em cartões, com o título, o autor e os exemplares disponíveis. Mostre «Carregando livros...» enquanto busca e uma mensagem de erro se a API falhar. Altere só o arquivo `src/treino/Treino.jsx`.

## Resposta da IA

```jsx
// src/treino/Treino.jsx
import { useState, useEffect } from 'react';
import axios from 'axios';

const BASE = 'http://localhost:3000/api';

export default function Treino() {
  const [livros, setLivros] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    async function carregar() {
      try {
        const login = await axios.post(`${BASE}/login`, { email: 'paulo.sales@exemplo.com', senha: 'biblioteca123' });
        const resposta = await axios.get(`${BASE}/livros`, {
          headers: { Authorization: `Bearer ${login.data.token}` },
        });
        setLivros(resposta.data);
      } catch (falha) {
        setErro('Não foi possível falar com a API. Ela está ligada?');
      }
      setCarregando(false);
    }

    carregar();
  }, []);

  return (
    <div className="pagina">
      <h1 className="titulo">Livros da biblioteca</h1>

      {carregando && <p className="carregando">Carregando livros...</p>}
      {erro && <p className="aviso aviso-erro">{erro}</p>}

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

Pronto. Usei o axios para deixar as requisições mais curtas.
