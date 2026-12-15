// Monta a aplicação Express: CORS, leitura de JSON, rotas e erros.

import express from 'express';
import cors from 'cors';
import { config } from './config.js';
import { exigirToken } from './middlewares/autenticacao.js';
import { rotaNaoEncontrada, tratarErros } from './middlewares/erros.js';
import { rotasIdentidade } from './rotas/identidade.js';
import { rotasLogin } from './rotas/login.js';
import { rotasPerfil } from './rotas/perfil.js';
import { rotasAlunos } from './rotas/alunos.js';
import { rotasEmpresas } from './rotas/empresas.js';
import { rotasVagas } from './rotas/vagas.js';
import { rotasCandidaturas } from './rotas/candidaturas.js';
import { rotasRecomendacao } from './rotas/recomendacao.js';
import { rotasResumo } from './rotas/resumo.js';

export const app = express();

// Só as páginas destes endereços podem chamar a API pelo navegador.
app.use(cors({ origin: config.origensCors }));
app.use(express.json({ limit: '100kb' }));

// O login e a identificação da API são as únicas rotas sem token.
app.use('/api', rotasIdentidade);
app.use('/api', rotasLogin);

// Daqui para baixo, todas as rotas /api exigem o token.
app.use('/api', exigirToken);
app.use('/api', rotasPerfil);
app.use('/api', rotasAlunos);
app.use('/api', rotasEmpresas);
app.use('/api', rotasVagas);
app.use('/api', rotasCandidaturas);
app.use('/api', rotasRecomendacao);
app.use('/api', rotasResumo);

app.use(rotaNaoEncontrada);
app.use(tratarErros);
