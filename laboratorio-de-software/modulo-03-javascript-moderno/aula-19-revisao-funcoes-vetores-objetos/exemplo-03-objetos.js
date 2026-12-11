const aluno = {
  id: 1,
  nome: 'Ana Souza',
  matricula: '2026001',
  curso: 'Informática',
  serie: '1º ano',
};

console.log(aluno.nome);
console.log(aluno.curso);

aluno.serie = '2º ano';
console.log(aluno.serie);

const login = {
  token: 'abc123',
  funcionario: { id: 1, nome: 'Marta Ribeiro Lopes', cargo: 'Bibliotecária' },
};
console.log(login.funcionario.nome);

console.log(aluno);
