// npm run banco
// Primeiro confere a versão do Node.js. Só depois carrega o script que
// apaga e cria de novo o banco (recriar.js).

import '../src/versao-do-node.js';

import('./recriar.js').catch(function (erro) {
  console.error(erro);
  process.exit(1);
});
