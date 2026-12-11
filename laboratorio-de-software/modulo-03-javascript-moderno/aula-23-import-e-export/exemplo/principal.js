import { alunos, livros } from './dados.js';
import { nomesDoCurso, semExemplar } from './funcoes.js';
import cabecalho from './cabecalho.js';

console.log(cabecalho('Alunos de Informática'));
console.log(nomesDoCurso(alunos, 'Informática'));

console.log(cabecalho('Livros sem exemplar'));
console.log(semExemplar(livros));
