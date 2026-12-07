// Conexão com o MariaDB.

import mysql from 'mysql2/promise';
import { config } from './config.js';

// dateStrings: as datas chegam como texto "AAAA-MM-DD", sem fuso horário.
export const conexoes = mysql.createPool({
  ...config.banco,
  dateStrings: true,
  connectionLimit: 10,
});

// Roda um comando SQL e devolve as linhas (ou o resultado de INSERT, UPDATE, DELETE).
// Os valores entram no lugar de cada "?", sempre escapados.
export async function consultar(sql, valores = []) {
  const [resultado] = await conexoes.query(sql, valores);
  return resultado;
}

// Data de hoje segundo o banco, no formato "AAAA-MM-DD".
export async function hoje() {
  const [linha] = await consultar('SELECT CURDATE() AS hoje');
  return linha.hoje;
}

// Mensagem clara para os erros de conexão mais comuns.
export function mensagemDeConexao(erro) {
  const { host, port, user, database } = config.banco;
  if (erro.code === 'ECONNREFUSED') {
    return `Não foi possível conectar ao MariaDB em ${host}:${port}. Confira se o serviço do MariaDB está rodando.`;
  }
  if (erro.code === 'ER_ACCESS_DENIED_ERROR' || erro.code === 'ER_ACCESS_DENIED_NO_PASSWORD_ERROR') {
    return `O MariaDB recusou o usuário "${user}" ou a senha. Confira DB_USUARIO e DB_SENHA no arquivo .env.`;
  }
  if (erro.code === 'ER_DBACCESS_DENIED_ERROR') {
    return `O usuário "${user}" não tem permissão no banco "${database}". Peça ao professor para conferir a preparação do laboratório (README da API).`;
  }
  if (erro.code === 'ER_BAD_DB_ERROR') {
    return `O banco "${database}" não existe. Crie o banco com: npm run banco`;
  }
  return null;
}
