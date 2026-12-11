const alunos = ['Ana', 'Bruno', 'Carla'];
const ano = 2022;
let total = 0;

console.log(alunos[1]);
console.log(ano > 2020 && alunos.length === 3);

for (let i = 0; i < alunos.length; i++) {
  total += i;
}
console.log(total);

function inicial(nome) {
  return nome[0];
}
console.log(inicial(alunos[2]));
