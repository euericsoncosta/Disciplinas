const livro = { id: 6, titulo: 'O Farol e a Tempestade', autor: 'Miguel Torres', ano: 2017, disponiveis: 0 };

// do jeito que você já conhece
const tituloPonto = livro.titulo;
const autorPonto = livro.autor;
console.log(tituloPonto, autorPonto);

// desestruturando
const { titulo, autor, ano } = livro;
console.log(titulo, autor, ano);

const login = { token: 'abc123', funcionario: { id: 1, nome: 'Marta Ribeiro Lopes', cargo: 'Bibliotecária' } };
const { token, funcionario } = login;
console.log(token);
console.log(funcionario.nome);
