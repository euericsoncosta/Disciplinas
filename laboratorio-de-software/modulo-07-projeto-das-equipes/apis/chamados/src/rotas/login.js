// POST /api/login: confere e-mail e senha e devolve um token.

import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { config } from '../config.js';
import { consultar } from '../banco.js';
import { responderErro, responderInvalido, juntarErros } from '../respostas.js';
import { emailValido, limpar } from '../validacao.js';

export const rotasLogin = Router();

rotasLogin.post('/login', async (req, res) => {
  const corpo = req.body || {};
  const erros = juntarErros(
    emailValido(corpo.email, true),
    typeof corpo.senha === 'string' && corpo.senha !== '' ? null : 'A senha é obrigatória.',
  );
  if (erros.length > 0) {
    return responderInvalido(res, erros);
  }

  const [funcionario] = await consultar(
    'SELECT id, nome, email, cargo, senha_hash FROM funcionarios WHERE email = ?',
    [limpar(corpo.email).toLowerCase()],
  );
  const senhaCerta = funcionario && (await bcrypt.compare(corpo.senha, funcionario.senha_hash));
  if (!senhaCerta) {
    return responderErro(res, 401, 'E-mail ou senha incorretos.');
  }

  const token = jwt.sign({ id: funcionario.id }, config.jwtSegredo, { expiresIn: config.jwtValidade });
  res.json({
    token,
    funcionario: {
      id: funcionario.id,
      nome: funcionario.nome,
      email: funcionario.email,
      cargo: funcionario.cargo,
    },
  });
});

