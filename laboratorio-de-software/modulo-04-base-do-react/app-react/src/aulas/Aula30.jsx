// Aula 30: atividade de leitura e alteração. Junta tudo o que o módulo ensinou.
// Siga o README da aula: ler, prever, rodar, alterar e explicar.
// A API da Biblioteca precisa estar ligada (npm start, na pasta api-biblioteca).

import { useState, useEffect } from 'react';

const BASE = 'http://localhost:3000/api';

function CartaoLivro({ titulo, autor, disponiveis }) {
  return (
    <div className={disponiveis === 0 ? 'cartao esgotado' : 'cartao'}>
      <h2>{titulo}</h2>
      <p>Autor: {autor}</p>
      <p>Exemplares disponíveis: {disponiveis}</p>
      {disponiveis === 0 && <p className="aviso aviso-erro">Sem exemplares</p>}
    </div>
  );
}

export default function Aula30() {
  const [livros, setLivros] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [soDisponiveis, setSoDisponiveis] = useState(false);
  const [curtidos, setCurtidos] = useState(0);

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

  const mostrados = soDisponiveis ? livros.filter((livro) => livro.disponiveis > 0) : livros;

  return (
    <div className="pagina">
      <h1 className="titulo">Aula 30: painel de livros</h1>

      {carregando && <p className="carregando">Carregando livros...</p>}
      {erro && <p className="aviso aviso-erro">{erro}</p>}

      {!carregando && !erro && (
        <div>
          <label className="campo-marcar">
            <input
              type="checkbox"
              checked={soDisponiveis}
              onChange={(evento) => setSoDisponiveis(evento.target.checked)}
            />{' '}
            Mostrar só os livros com exemplares disponíveis
          </label>

          <p>
            Mostrando {mostrados.length} de {livros.length} livros.
          </p>

          <button className="botao" onClick={() => setCurtidos(curtidos + 1)}>
            Curtir o acervo
          </button>
          <span> Curtidas: {curtidos}</span>

          {mostrados.length === 0 && <p className="aviso aviso-erro">Nenhum livro para mostrar.</p>}

          <div className="grade">
            {mostrados.map((livro) => (
              <CartaoLivro
                key={livro.id}
                titulo={livro.titulo}
                autor={livro.autor}
                disponiveis={livro.disponiveis}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
