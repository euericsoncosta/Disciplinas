// Apoio aos testes: usa um banco separado ("escola_reservas_teste"),
// recria esse banco do zero e sobe a API numa porta livre.
// Assim os testes nunca mexem no banco "escola_reservas" de uso normal.

import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

process.env.DB_NOME = process.env.DB_NOME_TESTE || 'escola_reservas_teste';

const pastaDaApi = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');

export const EMAIL = 'coordenacao@exemplo.com';
export const SENHA = 'reservas123';

// Recria o banco de teste rodando o mesmo "npm run banco".
export function recriarBanco() {
  const resultado = spawnSync(process.execPath, ['scripts/recriar-banco.js'], {
    cwd: pastaDaApi,
    env: process.env,
    encoding: 'utf8',
  });
  if (resultado.status !== 0) {
    throw new Error(`Não foi possível recriar o banco de teste:\n${resultado.stdout}${resultado.stderr}`);
  }
}

let servidor;
let endereco;

export async function iniciar() {
  recriarBanco();
  const { app } = await import('../src/app.js');
  await new Promise((pronto) => {
    servidor = app.listen(0, pronto);
  });
  endereco = `http://127.0.0.1:${servidor.address().port}`;
}

export async function encerrar() {
  const { conexoes } = await import('../src/banco.js');
  await new Promise((pronto) => servidor.close(pronto));
  await conexoes.end();
}

// Faz uma requisição e devolve { status, corpo, cabecalhos }.
export async function pedir(metodo, caminho, { corpo, token, texto, cabecalhos = {} } = {}) {
  const opcoes = { method: metodo, headers: { ...cabecalhos } };
  if (token) {
    opcoes.headers.Authorization = `Bearer ${token}`;
  }
  if (corpo !== undefined) {
    opcoes.headers['Content-Type'] = 'application/json';
    opcoes.body = JSON.stringify(corpo);
  }
  if (texto !== undefined) {
    opcoes.headers['Content-Type'] = 'application/json';
    opcoes.body = texto;
  }
  const resposta = await fetch(`${endereco}${caminho}`, opcoes);
  const conteudo = await resposta.text();
  return {
    status: resposta.status,
    corpo: conteudo ? JSON.parse(conteudo) : null,
    cabecalhos: resposta.headers,
  };
}

export async function entrar(email = EMAIL, senha = SENHA) {
  const resposta = await pedir('POST', '/api/login', { corpo: { email, senha } });
  if (resposta.status !== 200) {
    throw new Error(`Login falhou: ${JSON.stringify(resposta.corpo)}`);
  }
  return resposta.corpo.token;
}

// Data de hoje + "dias", no formato AAAA-MM-DD, pelo relógio do banco.
export async function dataDaqui(dias) {
  const { consultar } = await import('../src/banco.js');
  const [linha] = await consultar('SELECT DATE_ADD(CURDATE(), INTERVAL ? DAY) AS data', [dias]);
  return linha.data;
}
