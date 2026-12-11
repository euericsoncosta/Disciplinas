const titulos = ['Contos do Litoral', 'Poemas do Sertão', 'Histórias da Jangada'];

console.log(titulos[0]);
console.log(titulos.length);
console.log(titulos[titulos.length - 1]);

titulos.push('Atlas do Ceará Imaginário');
console.log(titulos.length);

for (let i = 0; i < titulos.length; i++) {
  console.log(`${i + 1}. ${titulos[i]}`);
}

console.log(titulos.includes('Poemas do Sertão'));
console.log(titulos.includes('Dom Casmurro'));
