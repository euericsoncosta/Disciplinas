// Chamado pelo recriar-banco.js (npm run banco), depois de conferir a versão do Node.js.
// Apaga e cria de novo o banco desta API (escola_diario), com os dados de exemplo.
// Usa o arquivo banco/diario-de-notas.sql e as configurações do .env.
// Só mexe em bancos cujo nome começa com "escola_": o banco da biblioteca nunca é tocado.

import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import mysql from 'mysql2/promise';
import { config } from '../src/config.js';
import { mensagemDeConexao } from '../src/banco.js';

const pastaDaApi = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const nome = config.banco.database;

if (!/^[A-Za-z0-9_]+$/.test(nome)) {
  console.error('DB_NOME só pode ter letras sem acento, números e _.');
  process.exit(1);
}
if (!nome.startsWith('escola_')) {
  console.error(`DB_NOME="${nome}" não serve para esta API: o nome do banco precisa começar com escola_ (o usuário do banco só tem permissão nesses bancos, e assim o banco de outra API nunca é apagado por engano). Confira o arquivo .env.`);
  process.exit(1);
}

// O script usa o nome "escola_diario". Se o .env pedir outro nome, troca nas 3 linhas do começo.
let sql = readFileSync(path.join(pastaDaApi, 'banco', 'diario-de-notas.sql'), 'utf8');
sql = sql
  .replace('DROP DATABASE IF EXISTS escola_diario;', `DROP DATABASE IF EXISTS ${nome};`)
  .replace('CREATE DATABASE escola_diario ', `CREATE DATABASE ${nome} `)
  .replace('USE escola_diario;', `USE ${nome};`);

let conexao;
try {
  // Conecta sem escolher banco, porque o banco ainda pode não existir.
  conexao = await mysql.createConnection({
    host: config.banco.host,
    port: config.banco.port,
    user: config.banco.user,
    password: config.banco.password,
    multipleStatements: true,
  });
  console.log(`Recriando o banco "${nome}" em ${config.banco.host}:${config.banco.port}...`);
  await conexao.query(sql);

  const [totais] = await conexao.query(`
    SELECT
      (SELECT COUNT(*) FROM funcionarios) AS funcionarios,
      (SELECT COUNT(*) FROM alunos) AS alunos,
      (SELECT COUNT(*) FROM disciplinas) AS disciplinas,
      (SELECT COUNT(*) FROM avaliacoes) AS avaliacoes,
      (SELECT COUNT(*) FROM notas) AS notas`);
  const t = totais[0];
  console.log(`Pronto! ${t.funcionarios} funcionários, ${t.alunos} alunos, ${t.disciplinas} disciplinas, ${t.avaliacoes} avaliações e ${t.notas} notas.`);
} catch (erro) {
  console.error(mensagemDeConexao(erro) || `Erro ao rodar o script: ${erro.message}`);
  process.exitCode = 1;
} finally {
  if (conexao) await conexao.end();
}
