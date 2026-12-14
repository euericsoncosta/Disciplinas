export default function Cabecalho({ nome, aoSair }) {
  return (
    <header className="cabecalho">
      <strong>Biblioteca</strong>
      <div className="cabecalho-usuario">
        <span>Olá, {nome}</span>
        <button className="botao botao-secundario" onClick={aoSair}>Sair</button>
      </div>
    </header>
  );
}
