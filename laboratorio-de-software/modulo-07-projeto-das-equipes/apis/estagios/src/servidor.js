// Ponto de partida da API (npm start).
// Primeiro confere a versão do Node.js. Só depois carrega a API (ligar-api.js),
// que usa recursos que um Node.js antigo nem consegue ler.

import './versao-do-node.js';

import('./ligar-api.js').catch(function (erro) {
  console.error(erro);
  process.exit(1);
});
