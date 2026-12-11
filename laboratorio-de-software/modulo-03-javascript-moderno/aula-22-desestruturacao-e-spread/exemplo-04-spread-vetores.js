const informatica = ['Ana Souza', 'Bruno Lima'];
const enfermagem = ['Carla Dias'];

// juntar à mão
const juntosFor = [];
for (let i = 0; i < informatica.length; i++) {
  juntosFor.push(informatica[i]);
}
for (let i = 0; i < enfermagem.length; i++) {
  juntosFor.push(enfermagem[i]);
}

// com spread
const juntos = [...informatica, ...enfermagem];
console.log(juntosFor);
console.log(juntos);

// acrescentar um item: o push muda o vetor original; o spread cria um vetor novo
const estante = ['Contos do Litoral', 'Poemas do Sertão'];
const estanteNova = [...estante, 'Atlas do Ceará Imaginário'];
console.log(estante.length, estanteNova.length);
estante.push('Histórias da Jangada');
console.log(estante.length, estanteNova.length);
