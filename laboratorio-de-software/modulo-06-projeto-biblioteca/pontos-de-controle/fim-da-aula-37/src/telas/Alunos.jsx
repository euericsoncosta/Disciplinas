import { useState, useEffect } from 'react';
import { chamarApi } from '../servicos/api.js';

export default function Alunos() {
  const [alunos, setAlunos] = useState(null);
  const [erro, setErro] = useState('');
  const [busca, setBusca] = useState('');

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

  const carregando = alunos === null && erro === '';

  return (
    <div className="pagina">
      <h1 className="titulo">Alunos</h1>
      {erro && <p className="aviso aviso-erro">{erro}</p>}

      <form className="barra-busca" onSubmit={buscar}>
        <label className="campo">
          Buscar por nome ou matrícula
          <input type="text" value={busca} onChange={(e) => setBusca(e.target.value)} />
        </label>
        <button className="botao" type="submit">Buscar</button>
      </form>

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
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
