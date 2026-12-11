function disponiveis(quantidade, emprestados) {
  return quantidade - emprestados;
}

function resumoAluno(nome, curso) {
  return `${nome} - ${curso}`;
}

function avisar(mensagem) {
  console.log(`Aviso: ${mensagem}`);
}

console.log(disponiveis(4, 3));
const texto = resumoAluno('Ana Souza', 'Informática');
console.log(texto);

avisar('devolução amanhã');
const nada = avisar('de novo');
console.log(nada);
