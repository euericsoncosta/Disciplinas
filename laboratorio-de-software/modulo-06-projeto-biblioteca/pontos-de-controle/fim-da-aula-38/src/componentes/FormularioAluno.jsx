import { useState } from 'react';
import { enviarJson } from '../servicos/api.js';

export default function FormularioAluno({ aoCancelar, aoSalvo }) {
  const [campos, setCampos] = useState({ nome: '', matricula: '', email: '', curso: '', serie: '' });
  const [mensagens, setMensagens] = useState([]);
  const [enviando, setEnviando] = useState(false);

  function mudar(campo, valor) {
    setCampos({ ...campos, [campo]: valor });
  }

  async function salvar(evento) {
    evento.preventDefault();
    setMensagens([]);
    setEnviando(true);
    try {
      await enviarJson('POST', '/alunos', campos);
      aoSalvo('Aluno cadastrado com sucesso.');
    } catch (falha) {
      const detalhes = falha.detalhes || [];
      setMensagens(detalhes.length > 0 ? detalhes : [falha.message]);
      setEnviando(false);
    }
  }

  return (
    <div className="formulario">
      <h2 className="subtitulo">Novo aluno</h2>

      {mensagens.map((mensagem) => (
        <p className="aviso aviso-erro" key={mensagem}>{mensagem}</p>
      ))}

      <form onSubmit={salvar}>
        <label className="campo">
          Nome
          <input type="text" value={campos.nome} onChange={(e) => mudar('nome', e.target.value)} />
        </label>
        <label className="campo">
          Matrícula
          <input type="text" value={campos.matricula} onChange={(e) => mudar('matricula', e.target.value)} />
        </label>
        <label className="campo">
          E-mail
          <input type="text" value={campos.email} onChange={(e) => mudar('email', e.target.value)} />
        </label>
        <label className="campo">
          Curso
          <input type="text" value={campos.curso} onChange={(e) => mudar('curso', e.target.value)} />
        </label>
        <label className="campo">
          Série
          <input type="text" value={campos.serie} onChange={(e) => mudar('serie', e.target.value)} />
        </label>

        <div className="botoes">
          <button className="botao" type="submit" disabled={enviando}>{enviando ? 'Salvando...' : 'Salvar'}</button>
          <button className="botao botao-secundario" type="button" onClick={aoCancelar}>Cancelar</button>
        </div>
      </form>
    </div>
  );
}
