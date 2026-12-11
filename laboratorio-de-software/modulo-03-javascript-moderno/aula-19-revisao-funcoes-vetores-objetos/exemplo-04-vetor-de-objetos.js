const livros = [
  { id: 5, titulo: 'Contos do Litoral', autor: 'Joana Prado', ano: 2015, quantidade: 3, editora_nome: 'Editora Vento Leste', disponiveis: 3 },
  { id: 6, titulo: 'O Farol e a Tempestade', autor: 'Miguel Torres', ano: 2017, quantidade: 1, editora_nome: 'Editora Farol do Norte', disponiveis: 0 },
  { id: 7, titulo: 'Poemas do Sertão', autor: 'Antônia Ramos', ano: 2012, quantidade: 2, editora_nome: 'Editora Vento Leste', disponiveis: 2 },
];

function resumoLivro(livro) {
  return `${livro.titulo} (${livro.ano})`;
}

console.log(livros[1].titulo);
console.log(resumoLivro(livros[0]));

let exemplares = 0;
for (let i = 0; i < livros.length; i++) {
  console.log(resumoLivro(livros[i]));
  exemplares += livros[i].quantidade;
}
console.log(`Exemplares no acervo: ${exemplares}`);
