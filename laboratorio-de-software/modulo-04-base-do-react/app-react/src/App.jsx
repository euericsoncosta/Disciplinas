// Menu das aulas. Arquivo pronto: não é material de estudo.
// Aulas 25 a 30 (módulo 04): você edita só o arquivo da aula, na pasta src/aulas.
// Aulas 32 e 33 (módulo 05): você cola o código no arquivo src/treino/Treino.jsx.
import { useState } from 'react';
import Aula25 from './aulas/Aula25.jsx';
import Aula26 from './aulas/Aula26.jsx';
import Aula27 from './aulas/Aula27.jsx';
import Aula28 from './aulas/Aula28.jsx';
import Aula29 from './aulas/Aula29.jsx';
import Aula30 from './aulas/Aula30.jsx';
import Treino from './treino/Treino.jsx';

const telas = {
  25: Aula25,
  26: Aula26,
  27: Aula27,
  28: Aula28,
  29: Aula29,
  30: Aula30,
  treino: Treino,
};

function telaDoEndereco() {
  const endereco = window.location.hash.replace('#', '');
  if (endereco === 'treino') {
    return 'treino';
  }
  const numero = Number(endereco.replace('aula', ''));
  return telas[numero] ? String(numero) : '25';
}

export default function App() {
  const [chave, setChave] = useState(telaDoEndereco());
  const Tela = telas[chave];

  function escolher(novaChave) {
    window.location.hash = novaChave === 'treino' ? 'treino' : `aula${novaChave}`;
    setChave(novaChave);
  }

  return (
    <div>
      <nav className="menu">
        {Object.keys(telas).map((k) => (
          <button
            key={k}
            className={k === chave ? 'menu-item menu-atual' : 'menu-item'}
            onClick={() => escolher(k)}
          >
            {k === 'treino' ? 'Treino' : `Aula ${k}`}
          </button>
        ))}
      </nav>
      <Tela />
    </div>
  );
}
