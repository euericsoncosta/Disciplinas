// Rotas das turmas: listar, buscar uma turma, cadastrar, alterar e excluir.

import { Router } from 'express';
import { consultar } from '../banco.js';
import { responderErro, responderInvalido, juntarErros, lerId } from '../respostas.js';
import { inteiroEntre, textoObrigatorio, limpar } from '../validacao.js';

export const rotasTurmas = Router();

const SELECT_TURMAS = `
  SELECT t.id, t.nome, t.curso, t.quantidade_alunos
  FROM turmas t`;

function validarTurma(corpo) {
  return juntarErros(
    textoObrigatorio(corpo.nome, 'O nome', 'o', 60),
    textoObrigatorio(corpo.curso, 'O curso', 'o', 60),
    inteiroEntre(corpo.quantidade_alunos, 'A quantidade de alunos', 'a', 1, 60),
  );
}

function dadosDaTurma(corpo) {
  return {
    nome: limpar(corpo.nome),
    curso: limpar(corpo.curso),
    quantidade_alunos: corpo.quantidade_alunos,
  };
}

// Confere se o nome já é de outra turma.
async function conferirRepetidos(item, idAtual) {
  const [mesmoNome] = await consultar(
    'SELECT id FROM turmas WHERE nome = ? AND id <> ?',
    [item.nome, idAtual],
  );
  if (mesmoNome) {
    return 'Já existe uma turma com este nome.';
  }
  return null;
}

async function buscarTurma(id) {
  const [item] = await consultar(`${SELECT_TURMAS} WHERE t.id = ?`, [id]);
  return item;
}

rotasTurmas.get('/turmas', async (req, res) => {
  const busca = limpar(req.query.busca || '');
  const itens = await consultar(
    `${SELECT_TURMAS} WHERE t.nome LIKE ? OR t.curso LIKE ? ORDER BY t.nome`,
    [`%${busca}%`, `%${busca}%`],
  );
  res.json(itens);
});

rotasTurmas.get('/turmas/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  const item = await buscarTurma(id);
  if (!item) {
    return responderErro(res, 404, 'Turma não encontrada.');
  }
  res.json(item);
});

rotasTurmas.post('/turmas', async (req, res) => {
  const corpo = req.body || {};
  const erros = validarTurma(corpo);
  if (erros.length > 0) {
    return responderInvalido(res, erros);
  }
  const item = dadosDaTurma(corpo);
  const repetido = await conferirRepetidos(item, 0);
  if (repetido) {
    return responderErro(res, 409, repetido);
  }
  const resultado = await consultar(
    'INSERT INTO turmas (nome, curso, quantidade_alunos) VALUES (?, ?, ?)',
    [item.nome, item.curso, item.quantidade_alunos],
  );
  res.status(201).json(await buscarTurma(resultado.insertId));
});

rotasTurmas.put('/turmas/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  if (!(await buscarTurma(id))) {
    return responderErro(res, 404, 'Turma não encontrada.');
  }
  const corpo = req.body || {};
  const erros = validarTurma(corpo);
  if (erros.length > 0) {
    return responderInvalido(res, erros);
  }
  const item = dadosDaTurma(corpo);
  const repetido = await conferirRepetidos(item, id);
  if (repetido) {
    return responderErro(res, 409, repetido);
  }
  await consultar(
    'UPDATE turmas SET nome = ?, curso = ?, quantidade_alunos = ? WHERE id = ?',
    [item.nome, item.curso, item.quantidade_alunos, id],
  );
  res.json(await buscarTurma(id));
});

rotasTurmas.delete('/turmas/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  if (!(await buscarTurma(id))) {
    return responderErro(res, 404, 'Turma não encontrada.');
  }
  const [usoReservas] = await consultar('SELECT id FROM reservas WHERE turma_id = ? LIMIT 1', [id]);
  if (usoReservas) {
    return responderErro(res, 409, 'Esta turma tem reservas registradas e não pode ser excluída.');
  }
  await consultar('DELETE FROM turmas WHERE id = ?', [id]);
  res.status(204).end();
});
