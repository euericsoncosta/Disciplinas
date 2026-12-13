// Aula 28: renderização condicional e formulário controlado.
// Você lê este arquivo, prevê o que aparece na tela e depois faz as alterações do README.

import { useState } from 'react';
import { livros, alunos as alunosIniciais } from '../dados.js';

function Disponibilidade({ disponiveis }) {
  return (
    <div>
      {disponiveis > 0 && <p className="aviso aviso-ok">Disponível</p>}
      {disponiveis === 0 && <p className="aviso aviso-erro">Sem exemplares</p>}
    </div>
  );
}

function EmailDoAluno({ email }) {
  return <span>{email ? email : 'sem e-mail cadastrado'}</span>;
}

function CadastroAluno() {
  const [nome, setNome] = useState('');
  const [erro, setErro] = useState('');
  const [alunos, setAlunos] = useState(alunosIniciais);

  function enviar(evento) {
    evento.preventDefault();
    if (nome.trim() === '') {
      setErro('Digite o nome do aluno.');
      return;
    }
    setAlunos([...alunos, { id: alunos.length + 1, nome: nome.trim(), email: null }]);
    setNome('');
    setErro('');
  }

  return (
    <form className="cartao" onSubmit={enviar}>
      <h2>Cadastrar aluno</h2>
      <label className="campo">
        Nome do aluno
        <input type="text" value={nome} onChange={(evento) => setNome(evento.target.value)} />
      </label>
      {erro && <p className="aviso aviso-erro">{erro}</p>}
      <button className="botao" type="submit">Cadastrar</button>

      {alunos.length === 0 ? (
        <p>Nenhum aluno cadastrado.</p>
      ) : (
        <ul className="lista">
          {alunos.map((aluno) => (
            <li key={aluno.id}>
              {aluno.nome}: <EmailDoAluno email={aluno.email} />
            </li>
          ))}
        </ul>
      )}
    </form>
  );
}

export default function Aula28() {
  return (
    <div className="pagina">
      <h1 className="titulo">Aula 28: condições e formulário</h1>

      <h2 className="subtitulo">Disponibilidade dos livros</h2>
      {livros.map((livro) => (
        <div className="cartao" key={livro.id}>
          <h2>{livro.titulo}</h2>
          <Disponibilidade disponiveis={livro.disponiveis} />
        </div>
      ))}

      <h2 className="subtitulo">Alunos</h2>
      <CadastroAluno />
    </div>
  );
}
