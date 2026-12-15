// Confere o token enviado no cabeçalho Authorization: Bearer <token>.
// Se estiver tudo certo, guarda o funcionário logado em req.funcionario.

import jwt from 'jsonwebtoken';
import { config } from '../config.js';
import { consultar } from '../banco.js';
import { responderErro } from '../respostas.js';

export async function exigirToken(req, res, next) {
  const cabecalho = req.headers.authorization || '';
  const [tipo, token] = cabecalho.split(' ');

  if (tipo !== 'Bearer' || !token) {
    return responderErro(res, 401, 'Token não enviado. Faça login e envie o cabeçalho Authorization: Bearer <token>.');
  }

  let dados;
  try {
    dados = jwt.verify(token, config.jwtSegredo);
  } catch (erro) {
    if (erro.name === 'TokenExpiredError') {
      return responderErro(res, 401, 'Sessão expirada. Faça login novamente.');
    }
    return responderErro(res, 401, 'Token inválido. Faça login novamente.');
  }

  try {
    const [funcionario] = await consultar(
      'SELECT id, nome, email, cargo FROM funcionarios WHERE id = ?',
      [dados.id],
    );
    if (!funcionario) {
      return responderErro(res, 401, 'O funcionário deste token não existe mais. Faça login novamente.');
    }
    req.funcionario = funcionario;
    next();
  } catch (erro) {
    next(erro);
  }
}
