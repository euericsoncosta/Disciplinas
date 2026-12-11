const livros = [
  { id: 5, titulo: 'Contos do Litoral', autor: 'Joana Prado', ano: 2015 },
  { id: 6, titulo: 'O Farol e a Tempestade', autor: 'Miguel Torres', ano: 2017 },
];

// com o ponto
const resumoPonto = (livro) => `${livro.titulo} - ${livro.autor}`;

// desestruturando no parâmetro
const resumoDesestruturado = ({ titulo, autor }) => `${titulo} - ${autor}`;

console.log(resumoPonto(livros[0]));
console.log(resumoDesestruturado(livros[0]));
console.log(livros.map(({ titulo, ano }) => `${titulo} (${ano})`));
