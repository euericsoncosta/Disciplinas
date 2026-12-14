import { useState } from 'react';
import { fazerLogin } from '../servicos/api.js';

export default function TelaLogin({ aoEntrar, aviso }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [enviando, setEnviando] = useState(false);

  async function entrar(evento) {
    evento.preventDefault();
    setErro('');

    if (email.trim() === '' || senha === '') {
      setErro('Informe o e-mail e a senha.');
      return;
    }

    setEnviando(true);
    try {
      const dados = await fazerLogin(email.trim(), senha);
      aoEntrar(dados);
    } catch (falha) {
      setErro(falha.message);
      setEnviando(false);
    }
  }

  return (
    <div className="caixa-login">
      <h1 className="titulo">Entrar na Biblioteca</h1>

      {aviso && <p className={aviso.tipo === 'ok' ? 'aviso aviso-ok' : 'aviso aviso-erro'}>{aviso.texto}</p>}
      {erro && <p className="aviso aviso-erro">{erro}</p>}

      <form onSubmit={entrar}>
        <label className="campo">
          E-mail
          <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label className="campo">
          Senha
          <input type="password" value={senha} onChange={(e) => setSenha(e.target.value)} />
        </label>
        <button className="botao" type="submit" disabled={enviando}>
          {enviando ? 'Entrando...' : 'Entrar'}
        </button>
      </form>
    </div>
  );
}
