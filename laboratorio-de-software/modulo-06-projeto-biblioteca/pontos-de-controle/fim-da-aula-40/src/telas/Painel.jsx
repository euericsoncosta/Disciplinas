import { useState, useEffect } from 'react';
import { chamarApi } from '../servicos/api.js';

const CARTOES = [
  { campo: 'alunos', rotulo: 'Alunos' },
  { campo: 'livros', rotulo: 'Livros' },
  { campo: 'exemplares', rotulo: 'Exemplares' },
  { campo: 'disponiveis', rotulo: 'Disponíveis' },
  { campo: 'agendados', rotulo: 'Agendados' },
  { campo: 'emprestados', rotulo: 'Emprestados' },
  { campo: 'atrasados', rotulo: 'Atrasados' },
  { campo: 'devolvidos', rotulo: 'Devolvidos' },
];

export default function Painel() {
  const [resumo, setResumo] = useState(null);
  const [erro, setErro] = useState('');

  useEffect(() => {
    async function carregar() {
      try {
        const dados = await chamarApi('/resumo');
        setResumo(dados);
      } catch (falha) {
        setErro(falha.message);
      }
    }
    carregar();
  }, []);

  return (
    <div className="pagina">
      <h1 className="titulo">Painel</h1>

      {resumo === null && erro === '' && <p className="carregando">Carregando painel...</p>}
      {erro && <p className="aviso aviso-erro">{erro}</p>}

      {resumo !== null && (
        <div className="painel-grade">
          {CARTOES.map((cartao) => (
            <div className="painel-cartao" key={cartao.campo}>
              <p className="painel-numero">{resumo[cartao.campo]}</p>
              <p className="painel-rotulo">{cartao.rotulo}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
