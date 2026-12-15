// Lê as configurações do arquivo .env (na pasta da API).
// Uma variável que já existe no ambiente vale mais que a do arquivo.

import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const pastaDaApi = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const arquivoEnv = path.join(pastaDaApi, '.env');

if (existsSync(arquivoEnv)) {
  process.loadEnvFile(arquivoEnv);
} else if (!process.env.JWT_SEGREDO) {
  console.error('Arquivo .env não encontrado. Copie o arquivo .env.example com o nome .env (veja o README).');
  process.exit(1);
}

if (!process.env.JWT_SEGREDO) {
  console.error('Falta o JWT_SEGREDO no arquivo .env. Copie a linha do .env.example.');
  process.exit(1);
}

export const config = {
  porta: Number(process.env.PORTA || 3003),
  banco: {
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORTA || 3306),
    user: process.env.DB_USUARIO || 'biblioteca',
    password: process.env.DB_SENHA || '',
    database: process.env.DB_NOME || 'escola_chamados',
  },
  jwtSegredo: process.env.JWT_SEGREDO,
  jwtValidade: process.env.JWT_VALIDADE || '8h',
  origensCors: (process.env.CORS_ORIGENS || 'http://localhost:5173,http://127.0.0.1:5173')
    .split(',')
    .map((origem) => origem.trim()),
};
