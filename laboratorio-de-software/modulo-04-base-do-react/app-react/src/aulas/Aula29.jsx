// Aula 29: useEffect para buscar dados da API.
// A API da Biblioteca precisa estar ligada (npm start, na pasta api-biblioteca).
// Você lê este arquivo, prevê o que aparece na tela e depois faz as alterações do README.

import { useState, useEffect } from 'react';

const BASE = 'http://localhost:3000/api';

export default function Aula29() {
  const [livros, setLivros] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    async function carregar() {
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
          setLivros(dados);
        } else {
          setErro(dados.erro);
        }
      } catch (falha) {
        setErro('Não foi possível falar com a API. Ela está ligada?');
      }
      setCarregando(false);
    }

    carregar();
  }, []);

  return (
    <div className="pagina">
      <h1 className="titulo">Aula 29: buscar dados da API</h1>

      {carregando && <p className="carregando">Carregando livros...</p>}
      {erro && <p className="aviso aviso-erro">{erro}</p>}

      {!carregando && !erro && <p>{livros.length} livros recebidos da API.</p>}

      <div className="grade">
        {livros.map((livro) => (
          <div className="cartao" key={livro.id}>
            <h2>{livro.titulo}</h2>
            <p>Autor: {livro.autor}</p>
            <p>Exemplares disponíveis: {livro.disponiveis}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
