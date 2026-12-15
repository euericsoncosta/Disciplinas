// Rotas dos alunos: listar, buscar um aluno, cadastrar, alterar e excluir.

import { Router } from 'express';
import { consultar } from '../banco.js';
import { responderErro, responderInvalido, juntarErros, lerId } from '../respostas.js';
import { textoObrigatorio, limpar } from '../validacao.js';

export const rotasAlunos = Router();

const SELECT_ALUNOS = `
  SELECT t.id, t.nome, t.matricula, t.turma
  FROM alunos t`;

function validarAluno(corpo) {
  return juntarErros(
    textoObrigatorio(corpo.nome, 'O nome', 'o', 100),
    textoObrigatorio(corpo.matricula, 'A matrícula', 'a', 20),
    textoObrigatorio(corpo.turma, 'A turma', 'a', 40),
  );
}

function dadosDoAluno(corpo) {
  return {
    nome: limpar(corpo.nome),
    matricula: limpar(corpo.matricula),
    turma: limpar(corpo.turma),
  };
}

// Confere se a matrícula já é de outro aluno.
async function conferirRepetidos(item, idAtual) {
  const [mesmoMatricula] = await consultar(
    'SELECT id FROM alunos WHERE matricula = ? AND id <> ?',
    [item.matricula, idAtual],
  );
  if (mesmoMatricula) {
    return 'Já existe um aluno com esta matrícula.';
  }
  return null;
}

async function buscarAluno(id) {
  const [item] = await consultar(`${SELECT_ALUNOS} WHERE t.id = ?`, [id]);
  return item;
}

rotasAlunos.get('/alunos', async (req, res) => {
  const busca = limpar(req.query.busca || '');
  const itens = await consultar(
    `${SELECT_ALUNOS} WHERE t.nome LIKE ? OR t.matricula LIKE ? ORDER BY t.nome`,
    [`%${busca}%`, `%${busca}%`],
  );
  res.json(itens);
});

rotasAlunos.get('/alunos/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  const item = await buscarAluno(id);
  if (!item) {
    return responderErro(res, 404, 'Aluno não encontrado.');
  }
  res.json(item);
});

rotasAlunos.post('/alunos', async (req, res) => {
  const corpo = req.body || {};
  const erros = validarAluno(corpo);
  if (erros.length > 0) {
    return responderInvalido(res, erros);
  }
  const item = dadosDoAluno(corpo);
  const repetido = await conferirRepetidos(item, 0);
  if (repetido) {
    return responderErro(res, 409, repetido);
  }
  const resultado = await consultar(
    'INSERT INTO alunos (nome, matricula, turma) VALUES (?, ?, ?)',
    [item.nome, item.matricula, item.turma],
  );
  res.status(201).json(await buscarAluno(resultado.insertId));
});

rotasAlunos.put('/alunos/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  if (!(await buscarAluno(id))) {
    return responderErro(res, 404, 'Aluno não encontrado.');
  }
  const corpo = req.body || {};
  const erros = validarAluno(corpo);
  if (erros.length > 0) {
    return responderInvalido(res, erros);
  }
  const item = dadosDoAluno(corpo);
  const repetido = await conferirRepetidos(item, id);
  if (repetido) {
    return responderErro(res, 409, repetido);
  }
  await consultar(
    'UPDATE alunos SET nome = ?, matricula = ?, turma = ? WHERE id = ?',
    [item.nome, item.matricula, item.turma, id],
  );
  res.json(await buscarAluno(id));
});

rotasAlunos.delete('/alunos/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  if (!(await buscarAluno(id))) {
    return responderErro(res, 404, 'Aluno não encontrado.');
  }
  const [usoNotas] = await consultar('SELECT id FROM notas WHERE aluno_id = ? LIMIT 1', [id]);
  if (usoNotas) {
    return responderErro(res, 409, 'Este aluno tem notas lançadas e não pode ser excluído.');
  }
  await consultar('DELETE FROM alunos WHERE id = ?', [id]);
  res.status(204).end();
});
