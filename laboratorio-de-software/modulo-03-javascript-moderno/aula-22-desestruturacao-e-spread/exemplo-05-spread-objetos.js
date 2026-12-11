const aluno = { id: 1, nome: 'Ana Souza', curso: 'Informática', serie: '1º ano' };

// copiar à mão, campo por campo
const copiaMao = { id: aluno.id, nome: aluno.nome, curso: aluno.curso, serie: aluno.serie };
console.log(copiaMao);

// copiar com spread e já trocar um campo
const promovida = { ...aluno, serie: '2º ano' };
console.log(promovida);
console.log(aluno.serie);

// sem spread: os dois nomes são o mesmo objeto
const mesmo = aluno;
mesmo.serie = '3º ano';
console.log(aluno.serie);
