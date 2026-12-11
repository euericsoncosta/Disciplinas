// do jeito que você já conhece
function disponiveis(quantidade, emprestados) {
  return quantidade - emprestados;
}

// arrow function, com chaves e return
const disponiveisArrow = (quantidade, emprestados) => {
  return quantidade - emprestados;
};

// arrow function curta: sem chaves, o resultado já é devolvido
const disponiveisCurta = (quantidade, emprestados) => quantidade - emprestados;

console.log(disponiveis(4, 3));
console.log(disponiveisArrow(4, 3));
console.log(disponiveisCurta(4, 3));
