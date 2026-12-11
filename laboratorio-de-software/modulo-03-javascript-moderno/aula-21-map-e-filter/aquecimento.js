const livros = [
  { titulo: 'Contos do Litoral', ano: 2015 },
  { titulo: 'Poemas do Sertão', ano: 2012 },
];
const dobrar = (n) => n * 2;

let antigos = 0;
for (let i = 0; i < livros.length; i++) {
  if (livros[i].ano < 2014) {
    antigos++;
  }
}
console.log(antigos);
console.log(livros[0].titulo.length > 10);
console.log(dobrar(dobrar(3)));
console.log(`${livros.length} livros`);
