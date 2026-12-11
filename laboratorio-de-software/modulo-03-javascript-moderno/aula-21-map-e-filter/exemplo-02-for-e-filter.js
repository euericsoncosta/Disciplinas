const livros = [
  { id: 5, titulo: 'Contos do Litoral', autor: 'Joana Prado', ano: 2015, quantidade: 3, disponiveis: 3 },
  { id: 6, titulo: 'O Farol e a Tempestade', autor: 'Miguel Torres', ano: 2017, quantidade: 1, disponiveis: 0 },
  { id: 7, titulo: 'Poemas do Sertão', autor: 'Antônia Ramos', ano: 2012, quantidade: 2, disponiveis: 2 },
  { id: 14, titulo: 'React para Quem Está Começando', autor: 'Tiago Sampaio', ano: 2025, quantidade: 3, disponiveis: 2 },
];

// do jeito que você já conhece
const comExemplarFor = [];
for (let i = 0; i < livros.length; i++) {
  if (livros[i].disponiveis > 0) {
    comExemplarFor.push(livros[i]);
  }
}

// com filter
const comExemplar = livros.filter((livro) => livro.disponiveis > 0);

console.log(comExemplarFor.length);
console.log(comExemplar.length);
console.log(livros.length);
