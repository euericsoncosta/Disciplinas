const titulos = ['Contos do Litoral', 'Poemas do Sertão', 'Histórias da Jangada'];

// do jeito que você já conhece
const primeiroIndice = titulos[0];
const segundoIndice = titulos[1];
console.log(primeiroIndice, '|', segundoIndice);

// desestruturando
const [primeiro, segundo] = titulos;
console.log(primeiro, '|', segundo);

// uma função que devolve dois valores, em um vetor
const contar = (lista) => [lista.length, lista[0]];
const [quantos, inicio] = contar(titulos);
console.log(quantos, inicio);
