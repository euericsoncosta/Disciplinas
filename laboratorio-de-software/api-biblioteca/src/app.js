// Monta a aplicação Express: CORS, leitura de JSON, rotas e erros.

import express from 'express';
import cors from 'cors';
import { config } from './config.js';
import { exigirToken } from './middlewares/autenticacao.js';
import { rotaNaoEncontrada, tratarErros } from './middlewares/erros.js';
import { rotasLogin } from './rotas/login.js';
import { rotasPerfil } from './rotas/perfil.js';
import { rotasAlunos } from './rotas/alunos.js';
import { rotasFuncionarios } from './rotas/funcionarios.js';
import { rotasEditoras } from './rotas/editoras.js';
import { rotasLivros } from './rotas/livros.js';
import { rotasEmprestimos } from './rotas/emprestimos.js';
import { rotasResumo } from './rotas/resumo.js';

export const app = express();

// Só as páginas destes endereços podem chamar a API pelo navegador.
app.use(cors({ origin: config.origensCors }));
app.use(express.json({ limit: '100kb' }));

// O login é a única rota sem token.
app.use('/api', rotasLogin);

// Daqui para baixo, todas as rotas /api exigem o token.
app.use('/api', exigirToken);
app.use('/api', rotasPerfil);
app.use('/api', rotasAlunos);
app.use('/api', rotasFuncionarios);
app.use('/api', rotasEditoras);
app.use('/api', rotasLivros);
app.use('/api', rotasEmprestimos);
app.use('/api', rotasResumo);

app.use(rotaNaoEncontrada);
app.use(tratarErros);
