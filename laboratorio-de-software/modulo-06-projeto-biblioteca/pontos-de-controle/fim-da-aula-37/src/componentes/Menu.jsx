const TELAS = ['Painel', 'Alunos', 'Livros'];

export default function Menu({ telaAtual, aoMudar }) {
  return (
    <nav className="menu">
      {TELAS.map((tela) => (
        <button
          key={tela}
          className={tela === telaAtual ? 'menu-botao menu-botao-ativo' : 'menu-botao'}
          onClick={() => aoMudar(tela)}
        >
          {tela}
        </button>
      ))}
    </nav>
  );
}
