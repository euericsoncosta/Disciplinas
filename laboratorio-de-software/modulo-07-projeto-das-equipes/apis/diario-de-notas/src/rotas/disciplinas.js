// Rotas das disciplinas: listar, buscar uma disciplina, cadastrar, alterar e excluir.

import { Router } from 'express';
import { consultar } from '../banco.js';
import { responderErro, responderInvalido, juntarErros, lerId } from '../respostas.js';
import { textoObrigatorio, limpar } from '../validacao.js';

export const rotasDisciplinas = Router();

const SELECT_DISCIPLINAS = `
  SELECT t.id, t.nome, t.professor
  FROM disciplinas t`;

function validarDisciplina(corpo) {
  return juntarErros(
    textoObrigatorio(corpo.nome, 'O nome', 'o', 60),
    textoObrigatorio(corpo.professor, 'O professor', 'o', 100),
  );
}

function dadosDaDisciplina(corpo) {
  return {
    nome: limpar(corpo.nome),
    professor: limpar(corpo.professor),
  };
}

// Confere se o nome já é de outra disciplina.
async function conferirRepetidos(item, idAtual) {
  const [mesmoNome] = await consultar(
    'SELECT id FROM disciplinas WHERE nome = ? AND id <> ?',
    [item.nome, idAtual],
  );
  if (mesmoNome) {
    return 'Já existe uma disciplina com este nome.';
  }
  return null;
}

async function buscarDisciplina(id) {
  const [item] = await consultar(`${SELECT_DISCIPLINAS} WHERE t.id = ?`, [id]);
  return item;
}

rotasDisciplinas.get('/disciplinas', async (req, res) => {
  const busca = limpar(req.query.busca || '');
  const itens = await consultar(
    `${SELECT_DISCIPLINAS} WHERE t.nome LIKE ? OR t.professor LIKE ? ORDER BY t.nome`,
    [`%${busca}%`, `%${busca}%`],
  );
  res.json(itens);
});

rotasDisciplinas.get('/disciplinas/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  const item = await buscarDisciplina(id);
  if (!item) {
    return responderErro(res, 404, 'Disciplina não encontrada.');
  }
  res.json(item);
});

rotasDisciplinas.post('/disciplinas', async (req, res) => {
  const corpo = req.body || {};
  const erros = validarDisciplina(corpo);
  if (erros.length > 0) {
    return responderInvalido(res, erros);
  }
  const item = dadosDaDisciplina(corpo);
  const repetido = await conferirRepetidos(item, 0);
  if (repetido) {
    return responderErro(res, 409, repetido);
  }
  const resultado = await consultar(
    'INSERT INTO disciplinas (nome, professor) VALUES (?, ?)',
    [item.nome, item.professor],
  );
  res.status(201).json(await buscarDisciplina(resultado.insertId));
});

rotasDisciplinas.put('/disciplinas/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  if (!(await buscarDisciplina(id))) {
    return responderErro(res, 404, 'Disciplina não encontrada.');
  }
  const corpo = req.body || {};
  const erros = validarDisciplina(corpo);
  if (erros.length > 0) {
    return responderInvalido(res, erros);
  }
  const item = dadosDaDisciplina(corpo);
  const repetido = await conferirRepetidos(item, id);
  if (repetido) {
    return responderErro(res, 409, repetido);
  }
  await consultar(
    'UPDATE disciplinas SET nome = ?, professor = ? WHERE id = ?',
    [item.nome, item.professor, id],
  );
  res.json(await buscarDisciplina(id));
});

rotasDisciplinas.delete('/disciplinas/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  if (!(await buscarDisciplina(id))) {
    return responderErro(res, 404, 'Disciplina não encontrada.');
  }
  const [usoAvaliacoes] = await consultar('SELECT id FROM avaliacoes WHERE disciplina_id = ? LIMIT 1', [id]);
  if (usoAvaliacoes) {
    return responderErro(res, 409, 'Esta disciplina tem avaliações registradas e não pode ser excluída.');
  }
  await consultar('DELETE FROM disciplinas WHERE id = ?', [id]);
  res.status(204).end();
});
