// Rotas dos funcionários (quem usa o sistema).
// A senha nunca volta nas respostas: só o hash fica no banco.

import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { consultar } from '../banco.js';
import { responderErro, responderInvalido, juntarErros, lerId } from '../respostas.js';
import { textoObrigatorio, emailValido, limpar } from '../validacao.js';

export const rotasFuncionarios = Router();

const CAMPOS = 'id, nome, email, cargo';

// No cadastro a senha é obrigatória. Na alteração, só muda se for enviada.
function validarFuncionario(corpo, senhaObrigatoria) {
  let erroSenha = null;
  const temSenha = corpo.senha !== undefined && corpo.senha !== null && corpo.senha !== '';
  if (!temSenha && senhaObrigatoria) {
    erroSenha = 'A senha é obrigatória.';
  } else if (temSenha && (typeof corpo.senha !== 'string' || corpo.senha.length < 6)) {
    erroSenha = 'A senha deve ter pelo menos 6 caracteres.';
  } else if (temSenha && corpo.senha.length > 60) {
    erroSenha = 'A senha deve ter no máximo 60 caracteres.';
  }
  return juntarErros(
    textoObrigatorio(corpo.nome, 'O nome', 'o', 100),
    emailValido(corpo.email, true),
    textoObrigatorio(corpo.cargo, 'O cargo', 'o', 60),
    erroSenha,
  );
}

async function buscarFuncionario(id) {
  const [funcionario] = await consultar(`SELECT ${CAMPOS} FROM funcionarios WHERE id = ?`, [id]);
  return funcionario;
}

async function emailRepetido(email, idAtual) {
  const [outro] = await consultar('SELECT id FROM funcionarios WHERE email = ? AND id <> ?', [email, idAtual]);
  return Boolean(outro);
}

rotasFuncionarios.get('/funcionarios', async (req, res) => {
  const busca = limpar(req.query.busca || '');
  const funcionarios = await consultar(
    `SELECT ${CAMPOS} FROM funcionarios WHERE nome LIKE ? OR email LIKE ? ORDER BY nome`,
    [`%${busca}%`, `%${busca}%`],
  );
  res.json(funcionarios);
});

rotasFuncionarios.get('/funcionarios/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  const funcionario = await buscarFuncionario(id);
  if (!funcionario) {
    return responderErro(res, 404, 'Funcionário não encontrado.');
  }
  res.json(funcionario);
});

rotasFuncionarios.post('/funcionarios', async (req, res) => {
  const corpo = req.body || {};
  const erros = validarFuncionario(corpo, true);
  if (erros.length > 0) {
    return responderInvalido(res, erros);
  }
  const email = limpar(corpo.email).toLowerCase();
  if (await emailRepetido(email, 0)) {
    return responderErro(res, 409, 'Já existe um funcionário com este e-mail.');
  }
  const senhaHash = await bcrypt.hash(corpo.senha, 10);
  const resultado = await consultar(
    'INSERT INTO funcionarios (nome, email, senha_hash, cargo) VALUES (?, ?, ?, ?)',
    [limpar(corpo.nome), email, senhaHash, limpar(corpo.cargo)],
  );
  res.status(201).json(await buscarFuncionario(resultado.insertId));
});

rotasFuncionarios.put('/funcionarios/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  if (!(await buscarFuncionario(id))) {
    return responderErro(res, 404, 'Funcionário não encontrado.');
  }
  const corpo = req.body || {};
  const erros = validarFuncionario(corpo, false);
  if (erros.length > 0) {
    return responderInvalido(res, erros);
  }
  const email = limpar(corpo.email).toLowerCase();
  if (await emailRepetido(email, id)) {
    return responderErro(res, 409, 'Já existe um funcionário com este e-mail.');
  }
  await consultar(
    'UPDATE funcionarios SET nome = ?, email = ?, cargo = ? WHERE id = ?',
    [limpar(corpo.nome), email, limpar(corpo.cargo), id],
  );
  if (corpo.senha) {
    const senhaHash = await bcrypt.hash(corpo.senha, 10);
    await consultar('UPDATE funcionarios SET senha_hash = ? WHERE id = ?', [senhaHash, id]);
  }
  res.json(await buscarFuncionario(id));
});

rotasFuncionarios.delete('/funcionarios/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  if (!(await buscarFuncionario(id))) {
    return responderErro(res, 404, 'Funcionário não encontrado.');
  }
  if (id === req.funcionario.id) {
    return responderErro(res, 409, 'Você não pode excluir o seu próprio usuário.');
  }
  const [emprestimo] = await consultar('SELECT id FROM emprestimos WHERE funcionario_id = ? LIMIT 1', [id]);
  if (emprestimo) {
    return responderErro(res, 409, 'Este funcionário registrou empréstimos e não pode ser excluído.');
  }
  await consultar('DELETE FROM funcionarios WHERE id = ?', [id]);
  res.status(204).end();
});
