// Rotas dos alunos: listar, buscar um, cadastrar, alterar e excluir.

import { Router } from 'express';
import { consultar } from '../banco.js';
import { responderErro, responderInvalido, juntarErros, lerId } from '../respostas.js';
import { textoObrigatorio, emailValido, limpar } from '../validacao.js';

export const rotasAlunos = Router();

const CAMPOS = 'id, nome, matricula, email, curso, serie';

function validarAluno(corpo) {
  return juntarErros(
    textoObrigatorio(corpo.nome, 'O nome', 'o', 100),
    textoObrigatorio(corpo.matricula, 'A matrícula', 'a', 20),
    emailValido(corpo.email, false),
    textoObrigatorio(corpo.curso, 'O curso', 'o', 60),
    textoObrigatorio(corpo.serie, 'A série', 'a', 20),
  );
}

function dadosDoAluno(corpo) {
  return {
    nome: limpar(corpo.nome),
    matricula: limpar(corpo.matricula),
    email: corpo.email ? limpar(corpo.email).toLowerCase() : null,
    curso: limpar(corpo.curso),
    serie: limpar(corpo.serie),
  };
}

// Confere se a matrícula ou o e-mail já são de outro aluno.
async function conferirRepetidos(aluno, idAtual) {
  const [mesmaMatricula] = await consultar(
    'SELECT id FROM alunos WHERE matricula = ? AND id <> ?',
    [aluno.matricula, idAtual],
  );
  if (mesmaMatricula) {
    return 'Já existe um aluno com esta matrícula.';
  }
  if (aluno.email) {
    const [mesmoEmail] = await consultar('SELECT id FROM alunos WHERE email = ? AND id <> ?', [aluno.email, idAtual]);
    if (mesmoEmail) {
      return 'Já existe um aluno com este e-mail.';
    }
  }
  return null;
}

async function buscarAluno(id) {
  const [aluno] = await consultar(`SELECT ${CAMPOS} FROM alunos WHERE id = ?`, [id]);
  return aluno;
}

rotasAlunos.get('/alunos', async (req, res) => {
  const busca = limpar(req.query.busca || '');
  const alunos = await consultar(
    `SELECT ${CAMPOS} FROM alunos WHERE nome LIKE ? OR matricula LIKE ? ORDER BY nome`,
    [`%${busca}%`, `%${busca}%`],
  );
  res.json(alunos);
});

rotasAlunos.get('/alunos/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  const aluno = await buscarAluno(id);
  if (!aluno) {
    return responderErro(res, 404, 'Aluno não encontrado.');
  }
  res.json(aluno);
});

rotasAlunos.post('/alunos', async (req, res) => {
  const corpo = req.body || {};
  const erros = validarAluno(corpo);
  if (erros.length > 0) {
    return responderInvalido(res, erros);
  }
  const aluno = dadosDoAluno(corpo);
  const repetido = await conferirRepetidos(aluno, 0);
  if (repetido) {
    return responderErro(res, 409, repetido);
  }
  const resultado = await consultar(
    'INSERT INTO alunos (nome, matricula, email, curso, serie) VALUES (?, ?, ?, ?, ?)',
    [aluno.nome, aluno.matricula, aluno.email, aluno.curso, aluno.serie],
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
  const aluno = dadosDoAluno(corpo);
  const repetido = await conferirRepetidos(aluno, id);
  if (repetido) {
    return responderErro(res, 409, repetido);
  }
  await consultar(
    'UPDATE alunos SET nome = ?, matricula = ?, email = ?, curso = ?, serie = ? WHERE id = ?',
    [aluno.nome, aluno.matricula, aluno.email, aluno.curso, aluno.serie, id],
  );
  res.json(await buscarAluno(id));
});

rotasAlunos.delete('/alunos/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  if (!(await buscarAluno(id))) {
    return responderErro(res, 404, 'Aluno não encontrado.');
  }
  const [emprestimo] = await consultar('SELECT id FROM emprestimos WHERE aluno_id = ? LIMIT 1', [id]);
  if (emprestimo) {
    return responderErro(res, 409, 'Este aluno tem empréstimos registrados e não pode ser excluído.');
  }
  await consultar('DELETE FROM alunos WHERE id = ?', [id]);
  res.status(204).end();
});
