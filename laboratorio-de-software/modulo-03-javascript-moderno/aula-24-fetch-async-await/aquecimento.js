const livro = { titulo: 'Contos do Litoral', ano: 2015, disponiveis: 3 };
const titulos = ['Contos do Litoral', 'Poemas do Sertão'];

function podeAgendar(l) {
  if (l.disponiveis > 0) {
    return 'sim';
  }
  return 'não';
}

console.log(podeAgendar(livro));
console.log(titulos.includes(livro.titulo));
console.log(`${livro.titulo} (${livro.ano})`);
for (let i = 0; i < titulos.length; i++) {
  console.log(i, titulos[i]);
}
