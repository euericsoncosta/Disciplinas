// Confere a versão do Node.js antes de carregar o resto da API.
// Escrito só com recursos antigos, para dar uma mensagem clara até no
// Node.js do apt (12 no Linux Mint 21, 18 no Linux Mint 22).

var versao = Number(process.versions.node.split('.')[0]);
if (versao < 22) {
  console.error('Esta API precisa do Node.js 22 ou mais novo, e este computador tem o ' + process.version +
    '. Instale o Node.js 24 LTS (veja a aula 01).');
  process.exit(1);
}
