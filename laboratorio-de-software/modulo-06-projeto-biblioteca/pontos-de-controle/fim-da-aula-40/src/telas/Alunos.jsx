import { useState, useEffect } from 'react';
import { chamarApi } from '../servicos/api.js';
import FormularioAluno from '../componentes/FormularioAluno.jsx';

export default function Alunos() {
  const [alunos, setAlunos] = useState(null);
  const [erro, setErro] = useState('');
  const [busca, setBusca] = useState('');
  const [aviso, setAviso] = useState(null);
  const [formulario, setFormulario] = useState(null);
  const [excluindo, setExcluindo] = useState(null);

  async function carregar(texto) {
    setErro('');
    try {
      const dados = await chamarApi(`/alunos?busca=${encodeURIComponent(texto)}`);
      setAlunos(dados);
    } catch (falha) {
      setErro(falha.message);
    }
  }

  useEffect(() => {
    carregar('');
  }, []);

  function buscar(evento) {
    evento.preventDefault();
    carregar(busca.trim());
  }

  function depoisDeSalvar(mensagem) {
    setFormulario(null);
    setAviso({ tipo: 'ok', texto: mensagem });
    carregar(busca.trim());
  }

  async function confirmarExclusao() {
    const aluno = excluindo;
    setExcluindo(null);
    try {
      await chamarApi(`/alunos/${aluno.id}`, { method: 'DELETE' });
      setAviso({ tipo: 'ok', texto: 'Aluno excluído com sucesso.' });
      carregar(busca.trim());
    } catch (falha) {
      setAviso({ tipo: 'erro', texto: falha.message });
    }
  }

  if (formulario !== null) {
    return (
      <div className="pagina">
        <h1 className="titulo">Alunos</h1>
        <FormularioAluno aluno={formulario.aluno} aoCancelar={() => setFormulario(null)} aoSalvo={depoisDeSalvar} />
      </div>
    );
  }

  const carregando = alunos === null && erro === '';

  return (
    <div className="pagina">
      <h1 className="titulo">Alunos</h1>

      {aviso !== null && <p className={aviso.tipo === 'ok' ? 'aviso aviso-ok' : 'aviso aviso-erro'}>{aviso.texto}</p>}
      {erro && <p className="aviso aviso-erro">{erro}</p>}

      <form className="barra-busca" onSubmit={buscar}>
        <label className="campo">
          Buscar por nome ou matrícula
          <input type="text" value={busca} onChange={(e) => setBusca(e.target.value)} />
        </label>
        <button className="botao" type="submit">Buscar</button>
      </form>
      <button className="botao" onClick={() => { setAviso(null); setFormulario({ aluno: null }); }}>Novo aluno</button>

      {excluindo !== null && (
        <div className="confirmacao">
          <p>Excluir o aluno {excluindo.nome}?</p>
          <div className="botoes">
            <button className="botao botao-perigo" onClick={confirmarExclusao}>Confirmar exclusão</button>
            <button className="botao botao-secundario" onClick={() => setExcluindo(null)}>Cancelar</button>
          </div>
        </div>
      )}

      {carregando && <p className="carregando">Carregando alunos...</p>}
      {alunos !== null && alunos.length === 0 && erro === '' && <p className="vazio">Nenhum aluno encontrado.</p>}
      {alunos !== null && alunos.length > 0 && (
        <table className="tabela">
          <thead>
            <tr>
              <th>Nome</th>
              <th>Matrícula</th>
              <th>E-mail</th>
              <th>Curso</th>
              <th>Série</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {alunos.map((aluno) => (
              <tr key={aluno.id}>
                <td>{aluno.nome}</td>
                <td>{aluno.matricula}</td>
                <td>{aluno.email || '—'}</td>
                <td>{aluno.curso}</td>
                <td>{aluno.serie}</td>
                <td className="tabela-acoes">
                  <button className="botao botao-secundario" onClick={() => { setAviso(null); setFormulario({ aluno }); }}>Editar</button>
                  <button className="botao botao-perigo" onClick={() => { setAviso(null); setExcluindo(aluno); }}>Excluir</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
