const aluno = { id: 1, nome: 'Ana Souza', matricula: '2026001', curso: 'Informática' };

const bomDia = () => 'Bom dia, biblioteca!';
const ehAtrasado = (dias) => dias > 0;
const resumoAluno = (aluno) => `${aluno.nome} - ${aluno.curso}`;
const cartao = (aluno) => ({ nome: aluno.nome, matricula: aluno.matricula });

console.log(bomDia());
console.log(ehAtrasado(5));
console.log(resumoAluno(aluno));
console.log(cartao(aluno));
