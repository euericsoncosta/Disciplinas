// Liga a API: confere o banco e começa a ouvir a porta.
// Quem chama este arquivo é o servidor.js (npm start), depois de conferir a versão do Node.js.

import { app } from './app.js';
import { config } from './config.js';
import { conexoes, consultar, mensagemDeConexao } from './banco.js';

try {
  await consultar('SELECT COUNT(*) AS total FROM funcionarios');
} catch (erro) {
  let mensagem = mensagemDeConexao(erro);
  if (!mensagem && erro.code === 'ER_NO_SUCH_TABLE') {
    mensagem = `O banco "${config.banco.database}" existe, mas está sem as tabelas. Recrie o banco com: npm run banco`;
  }
  console.error(mensagem || erro);
  await conexoes.end();
  process.exit(1);
}

// No Express 5, se a porta não puder ser usada, o erro chega neste mesmo callback.
app.listen(config.porta, async (erro) => {
  if (erro) {
    if (erro.code === 'EADDRINUSE') {
      console.error(
        `A porta ${config.porta} já está em uso. Feche o outro programa (talvez outro terminal com a API) ou mude PORTA no arquivo .env.`,
      );
    } else {
      console.error(erro);
    }
    await conexoes.end();
    process.exit(1);
  }
  console.log(`API da Reserva de Laboratórios rodando em http://localhost:${config.porta}`);
  console.log('Para parar, aperte Ctrl+C neste terminal.');
});
