# Resposta 11

**Pedido feito à IA** (no início da conversa foi colado o `REGRAS-DO-PROJETO.md`, e o arquivo atual era o `src/treino/Treino.jsx` vazio):

> Mostre a lista de todos os livros da API em cartões, com o título, o autor e os exemplares disponíveis. Mostre «Carregando livros...» enquanto busca e uma mensagem de erro se a API falhar. Altere só o arquivo `src/treino/Treino.jsx`.

## Resposta da IA

```jsx
// src/treino/Treino.jsx
import { Component } from 'react';

const BASE = 'http://localhost:3000/api';

export default class Treino extends Component {
  constructor(props) {
    super(props);
    this.state = { livros: [], carregando: true, erro: '' };
  }

  async componentDidMount() {
    try {
      const respostaLogin = await fetch(`${BASE}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'paulo.sales@exemplo.com', senha: 'biblioteca123' }),
      });
      const { token } = await respostaLogin.json();

      const resposta = await fetch(`${BASE}/livros`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const dados = await resposta.json();

      if (resposta.ok) {
        this.setState({ livros: dados });
      } else {
        this.setState({ erro: dados.erro });
      }
    } catch (falha) {
      this.setState({ erro: 'Não foi possível falar com a API. Ela está ligada?' });
    }
    this.setState({ carregando: false });
  }

  render() {
    const { livros, carregando, erro } = this.state;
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
}
```

Pronto. Usei um componente de classe, com o estado em `this.state`.
