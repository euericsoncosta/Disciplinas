import { useState, useEffect } from 'react';
import TelaLogin from './telas/TelaLogin.jsx';
import { chamarApi, definirAoExpirar } from './servicos/api.js';
import { guardarSessao, lerSessao, apagarSessao } from './servicos/sessao.js';

export default function App() {
  const [sessao, setSessao] = useState(lerSessao());
  const [aviso, setAviso] = useState(null);

  // Se a API disser que a sessão acabou, volta para o login com a mensagem.
  useEffect(() => {
    definirAoExpirar((mensagem) => {
      setSessao(null);
      setAviso({ tipo: 'erro', texto: mensagem });
    });
  }, []);

  // Com sessão guardada, confirma na API que o token ainda vale.
  useEffect(() => {
    async function confirmarSessao() {
      try {
        await chamarApi('/perfil');
      } catch (falha) {
        // API desligada: continua com o que está guardado.
      }
    }
    if (sessao !== null) {
      confirmarSessao();
    }
  }, [sessao]);

  function entrar(dados) {
    guardarSessao(dados.token, dados.funcionario);
    setAviso(null);
    setSessao({ token: dados.token, funcionario: dados.funcionario });
  }

  function sair() {
    apagarSessao();
    setSessao(null);
    setAviso({ tipo: 'ok', texto: 'Você saiu do sistema.' });
  }

  if (sessao === null) {
    return <TelaLogin aoEntrar={entrar} aviso={aviso} />;
  }

  return (
    <div className="pagina">
      <h1 className="titulo">Biblioteca</h1>
      <p>Olá, {sessao.funcionario.nome}</p>
      <button className="botao botao-secundario" onClick={sair}>Sair</button>
    </div>
  );
}
