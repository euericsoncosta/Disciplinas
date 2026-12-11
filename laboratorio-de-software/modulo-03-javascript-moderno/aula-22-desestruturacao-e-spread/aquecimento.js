const aluno = { nome: 'Ana', serie: '1º ano' };
const notas = [7, 5, 9];

console.log(aluno.nome + ' - ' + aluno.serie);
console.log(notas[2] > notas[0]);
console.log(notas.length - 1);

const mostrar = ({ nome }) => nome;
console.log(mostrar(aluno));
