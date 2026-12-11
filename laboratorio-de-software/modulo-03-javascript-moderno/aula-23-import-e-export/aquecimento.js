const cursos = ['Informática', 'Enfermagem'];
const livro = { titulo: 'Contos do Litoral', ano: 2015 };

function descrever(l) {
  return l.titulo + ' - ' + l.ano;
}

console.log(cursos.length);
console.log(descrever(livro));
console.log(cursos.includes('Direito'));

for (let i = cursos.length - 1; i >= 0; i--) {
  console.log(cursos[i]);
}
