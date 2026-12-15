// Rotas dos solicitantes: listar, buscar um solicitante, cadastrar, alterar e excluir.

import { Router } from 'express';
import { consultar } from '../banco.js';
import { responderErro, responderInvalido, juntarErros, lerId } from '../respostas.js';
import { textoObrigatorio, limpar } from '../validacao.js';

export const rotasSolicitantes = Router();

const SELECT_SOLICITANTES = `
  SELECT t.id, t.nome, t.setor, t.ramal
  FROM solicitantes t`;

function validarSolicitante(corpo) {
  return juntarErros(
    textoObrigatorio(corpo.nome, 'O nome', 'o', 100),
    textoObrigatorio(corpo.setor, 'O setor', 'o', 60),
    textoObrigatorio(corpo.ramal, 'O ramal', 'o', 10),
  );
}

function dadosDoSolicitante(corpo) {
  return {
    nome: limpar(corpo.nome),
    setor: limpar(corpo.setor),
    ramal: limpar(corpo.ramal),
  };
}

// Confere se o ramal já é de outro solicitante.
async function conferirRepetidos(item, idAtual) {
  const [mesmoRamal] = await consultar(
    'SELECT id FROM solicitantes WHERE ramal = ? AND id <> ?',
    [item.ramal, idAtual],
  );
  if (mesmoRamal) {
    return 'Já existe um solicitante com este ramal.';
  }
  return null;
}

async function buscarSolicitante(id) {
  const [item] = await consultar(`${SELECT_SOLICITANTES} WHERE t.id = ?`, [id]);
  return item;
}

rotasSolicitantes.get('/solicitantes', async (req, res) => {
  const busca = limpar(req.query.busca || '');
  const itens = await consultar(
    `${SELECT_SOLICITANTES} WHERE t.nome LIKE ? OR t.setor LIKE ? ORDER BY t.nome`,
    [`%${busca}%`, `%${busca}%`],
  );
  res.json(itens);
});

rotasSolicitantes.get('/solicitantes/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  const item = await buscarSolicitante(id);
  if (!item) {
    return responderErro(res, 404, 'Solicitante não encontrado.');
  }
  res.json(item);
});

rotasSolicitantes.post('/solicitantes', async (req, res) => {
  const corpo = req.body || {};
  const erros = validarSolicitante(corpo);
  if (erros.length > 0) {
    return responderInvalido(res, erros);
  }
  const item = dadosDoSolicitante(corpo);
  const repetido = await conferirRepetidos(item, 0);
  if (repetido) {
    return responderErro(res, 409, repetido);
  }
  const resultado = await consultar(
    'INSERT INTO solicitantes (nome, setor, ramal) VALUES (?, ?, ?)',
    [item.nome, item.setor, item.ramal],
  );
  res.status(201).json(await buscarSolicitante(resultado.insertId));
});

rotasSolicitantes.put('/solicitantes/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  if (!(await buscarSolicitante(id))) {
    return responderErro(res, 404, 'Solicitante não encontrado.');
  }
  const corpo = req.body || {};
  const erros = validarSolicitante(corpo);
  if (erros.length > 0) {
    return responderInvalido(res, erros);
  }
  const item = dadosDoSolicitante(corpo);
  const repetido = await conferirRepetidos(item, id);
  if (repetido) {
    return responderErro(res, 409, repetido);
  }
  await consultar(
    'UPDATE solicitantes SET nome = ?, setor = ?, ramal = ? WHERE id = ?',
    [item.nome, item.setor, item.ramal, id],
  );
  res.json(await buscarSolicitante(id));
});

rotasSolicitantes.delete('/solicitantes/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  if (!(await buscarSolicitante(id))) {
    return responderErro(res, 404, 'Solicitante não encontrado.');
  }
  const [usoChamados] = await consultar('SELECT id FROM chamados WHERE solicitante_id = ? LIMIT 1', [id]);
  if (usoChamados) {
    return responderErro(res, 409, 'Este solicitante tem chamados registrados e não pode ser excluído.');
  }
  await consultar('DELETE FROM solicitantes WHERE id = ?', [id]);
  res.status(204).end();
});
