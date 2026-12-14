import { useState, useEffect } from 'react';
import TelaLogin from './telas/TelaLogin.jsx';
import Painel from './telas/Painel.jsx';
import Alunos from './telas/Alunos.jsx';
import EmConstrucao from './telas/EmConstrucao.jsx';
import Cabecalho from './componentes/Cabecalho.jsx';
import Menu from './componentes/Menu.jsx';
import { chamarApi, definirAoExpirar } from './servicos/api.js';
import { guardarSessao, lerSessao, apagarSessao } from './servicos/sessao.js';

export default function App() {
  const [sessao, setSessao] = useState(lerSessao());
  const [aviso, setAviso] = useState(null);
  const [tela, setTela] = useState('Painel');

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
    setTela('Painel');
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
    <div>
      <Cabecalho nome={sessao.funcionario.nome} aoSair={sair} />
      <Menu telaAtual={tela} aoMudar={setTela} />
      {tela === 'Painel' && <Painel />}
      {tela === 'Alunos' && <Alunos />}
      {tela === 'Livros' && <EmConstrucao titulo="Livros" />}
    </div>
  );
}
