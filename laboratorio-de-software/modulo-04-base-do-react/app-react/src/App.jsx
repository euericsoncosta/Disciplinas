// Menu das aulas. Arquivo pronto: não é material de estudo.
// Você edita só os arquivos da pasta src/aulas.
import { useState } from 'react';
import Aula25 from './aulas/Aula25.jsx';
import Aula26 from './aulas/Aula26.jsx';
import Aula27 from './aulas/Aula27.jsx';
import Aula28 from './aulas/Aula28.jsx';
import Aula29 from './aulas/Aula29.jsx';
import Aula30 from './aulas/Aula30.jsx';

const aulas = {
  25: Aula25,
  26: Aula26,
  27: Aula27,
  28: Aula28,
  29: Aula29,
  30: Aula30,
};

function aulaDoEndereco() {
  const numero = Number(window.location.hash.replace('#aula', ''));
  return aulas[numero] ? numero : 25;
}

export default function App() {
  const [numero, setNumero] = useState(aulaDoEndereco());
  const Aula = aulas[numero];

  function escolher(novoNumero) {
    window.location.hash = `aula${novoNumero}`;
    setNumero(novoNumero);
  }

  return (
    <div>
      <nav className="menu">
        {Object.keys(aulas).map((n) => (
          <button
            key={n}
            className={Number(n) === numero ? 'menu-item menu-atual' : 'menu-item'}
            onClick={() => escolher(Number(n))}
          >
            Aula {n}
          </button>
        ))}
      </nav>
      <Aula />
    </div>
  );
}
