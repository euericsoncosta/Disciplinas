const livros = [
  { id: 5, titulo: 'Contos do Litoral', ano: 2015 },
  { id: 6, titulo: 'O Farol e a Tempestade', ano: 2017 },
  { id: 7, titulo: 'Poemas do Sertão', ano: 2012 },
];

function percorrer(lista, acao) {
  for (let i = 0; i < lista.length; i++) {
    acao(lista[i]);
  }
}

// a ação escrita com function
percorrer(livros, function (livro) {
  console.log(livro.titulo);
});

// a mesma ação, com arrow function curta
percorrer(livros, (livro) => console.log(`${livro.titulo} (${livro.ano})`));

// uma ação com mais de uma linha
percorrer(livros, (livro) => {
  if (livro.ano < 2016) {
    console.log(`Antigo: ${livro.titulo}`);
  }
});
