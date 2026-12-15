// Rotas das categorias: listar, buscar uma categoria, cadastrar, alterar e excluir.

import { Router } from 'express';
import { consultar } from '../banco.js';
import { responderErro, responderInvalido, juntarErros, lerId } from '../respostas.js';
import { textoObrigatorio, limpar } from '../validacao.js';

export const rotasCategorias = Router();

const SELECT_CATEGORIAS = `
  SELECT t.id, t.nome, t.descricao
  FROM categorias t`;

function validarCategoria(corpo) {
  return juntarErros(
    textoObrigatorio(corpo.nome, 'O nome', 'o', 60),
    textoObrigatorio(corpo.descricao, 'A descrição', 'a', 120),
  );
}

function dadosDaCategoria(corpo) {
  return {
    nome: limpar(corpo.nome),
    descricao: limpar(corpo.descricao),
  };
}

// Confere se o nome já é de outra categoria.
async function conferirRepetidos(item, idAtual) {
  const [mesmoNome] = await consultar(
    'SELECT id FROM categorias WHERE nome = ? AND id <> ?',
    [item.nome, idAtual],
  );
  if (mesmoNome) {
    return 'Já existe uma categoria com este nome.';
  }
  return null;
}

async function buscarCategoria(id) {
  const [item] = await consultar(`${SELECT_CATEGORIAS} WHERE t.id = ?`, [id]);
  return item;
}

rotasCategorias.get('/categorias', async (req, res) => {
  const busca = limpar(req.query.busca || '');
  const itens = await consultar(
    `${SELECT_CATEGORIAS} WHERE t.nome LIKE ? OR t.descricao LIKE ? ORDER BY t.nome`,
    [`%${busca}%`, `%${busca}%`],
  );
  res.json(itens);
});

rotasCategorias.get('/categorias/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  const item = await buscarCategoria(id);
  if (!item) {
    return responderErro(res, 404, 'Categoria não encontrada.');
  }
  res.json(item);
});

rotasCategorias.post('/categorias', async (req, res) => {
  const corpo = req.body || {};
  const erros = validarCategoria(corpo);
  if (erros.length > 0) {
    return responderInvalido(res, erros);
  }
  const item = dadosDaCategoria(corpo);
  const repetido = await conferirRepetidos(item, 0);
  if (repetido) {
    return responderErro(res, 409, repetido);
  }
  const resultado = await consultar(
    'INSERT INTO categorias (nome, descricao) VALUES (?, ?)',
    [item.nome, item.descricao],
  );
  res.status(201).json(await buscarCategoria(resultado.insertId));
});

rotasCategorias.put('/categorias/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  if (!(await buscarCategoria(id))) {
    return responderErro(res, 404, 'Categoria não encontrada.');
  }
  const corpo = req.body || {};
  const erros = validarCategoria(corpo);
  if (erros.length > 0) {
    return responderInvalido(res, erros);
  }
  const item = dadosDaCategoria(corpo);
  const repetido = await conferirRepetidos(item, id);
  if (repetido) {
    return responderErro(res, 409, repetido);
  }
  await consultar(
    'UPDATE categorias SET nome = ?, descricao = ? WHERE id = ?',
    [item.nome, item.descricao, id],
  );
  res.json(await buscarCategoria(id));
});

rotasCategorias.delete('/categorias/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  if (!(await buscarCategoria(id))) {
    return responderErro(res, 404, 'Categoria não encontrada.');
  }
  const [usoChamados] = await consultar('SELECT id FROM chamados WHERE categoria_id = ? LIMIT 1', [id]);
  if (usoChamados) {
    return responderErro(res, 409, 'Esta categoria tem chamados registrados e não pode ser excluída.');
  }
  await consultar('DELETE FROM categorias WHERE id = ?', [id]);
  res.status(204).end();
});
