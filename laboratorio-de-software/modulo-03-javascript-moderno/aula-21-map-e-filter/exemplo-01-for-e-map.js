const livros = [
  { id: 5, titulo: 'Contos do Litoral', autor: 'Joana Prado', ano: 2015, quantidade: 3, disponiveis: 3 },
  { id: 6, titulo: 'O Farol e a Tempestade', autor: 'Miguel Torres', ano: 2017, quantidade: 1, disponiveis: 0 },
  { id: 7, titulo: 'Poemas do Sertão', autor: 'Antônia Ramos', ano: 2012, quantidade: 2, disponiveis: 2 },
  { id: 14, titulo: 'React para Quem Está Começando', autor: 'Tiago Sampaio', ano: 2025, quantidade: 3, disponiveis: 2 },
];

// do jeito que você já conhece
const titulosFor = [];
for (let i = 0; i < livros.length; i++) {
  titulosFor.push(livros[i].titulo);
}

// com map
const titulosMap = livros.map((livro) => livro.titulo);

console.log(titulosFor);
console.log(titulosMap);

// o map pode devolver qualquer coisa de cada item: números, textos, objetos
console.log(livros.map((livro) => livro.ano));
console.log(livros.map((livro) => ({ id: livro.id, rotulo: `${livro.titulo} (${livro.ano})` })));
