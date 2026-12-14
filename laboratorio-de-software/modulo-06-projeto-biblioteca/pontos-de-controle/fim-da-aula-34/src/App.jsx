import { useState } from 'react';
import TelaLogin from './telas/TelaLogin.jsx';

export default function App() {
  const [funcionario, setFuncionario] = useState(null);

  function entrar(dados) {
    setFuncionario(dados.funcionario);
  }

  if (funcionario === null) {
    return <TelaLogin aoEntrar={entrar} />;
  }

  return (
    <div className="pagina">
      <p className="aviso aviso-ok">Login feito. Olá, {funcionario.nome}!</p>
    </div>
  );
}
