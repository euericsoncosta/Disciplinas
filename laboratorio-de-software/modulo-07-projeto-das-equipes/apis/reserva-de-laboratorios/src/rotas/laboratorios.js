// Rotas dos laboratórios: listar, buscar um laboratório, cadastrar, alterar e excluir.

import { Router } from 'express';
import { consultar } from '../banco.js';
import { responderErro, responderInvalido, juntarErros, lerId } from '../respostas.js';
import { inteiroEntre, textoObrigatorio, limpar } from '../validacao.js';

export const rotasLaboratorios = Router();

const SELECT_LABORATORIOS = `
  SELECT t.id, t.nome, t.localizacao, t.capacidade
  FROM laboratorios t`;

function validarLaboratorio(corpo) {
  return juntarErros(
    textoObrigatorio(corpo.nome, 'O nome', 'o', 60),
    textoObrigatorio(corpo.localizacao, 'A localização', 'a', 60),
    inteiroEntre(corpo.capacidade, 'A capacidade', 'a', 1, 100),
  );
}

function dadosDoLaboratorio(corpo) {
  return {
    nome: limpar(corpo.nome),
    localizacao: limpar(corpo.localizacao),
    capacidade: corpo.capacidade,
  };
}

// Confere se o nome já é de outro laboratório.
async function conferirRepetidos(item, idAtual) {
  const [mesmoNome] = await consultar(
    'SELECT id FROM laboratorios WHERE nome = ? AND id <> ?',
    [item.nome, idAtual],
  );
  if (mesmoNome) {
    return 'Já existe um laboratório com este nome.';
  }
  return null;
}

async function buscarLaboratorio(id) {
  const [item] = await consultar(`${SELECT_LABORATORIOS} WHERE t.id = ?`, [id]);
  return item;
}

rotasLaboratorios.get('/laboratorios', async (req, res) => {
  const busca = limpar(req.query.busca || '');
  const itens = await consultar(
    `${SELECT_LABORATORIOS} WHERE t.nome LIKE ? OR t.localizacao LIKE ? ORDER BY t.nome`,
    [`%${busca}%`, `%${busca}%`],
  );
  res.json(itens);
});

rotasLaboratorios.get('/laboratorios/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  const item = await buscarLaboratorio(id);
  if (!item) {
    return responderErro(res, 404, 'Laboratório não encontrado.');
  }
  res.json(item);
});

rotasLaboratorios.post('/laboratorios', async (req, res) => {
  const corpo = req.body || {};
  const erros = validarLaboratorio(corpo);
  if (erros.length > 0) {
    return responderInvalido(res, erros);
  }
  const item = dadosDoLaboratorio(corpo);
  const repetido = await conferirRepetidos(item, 0);
  if (repetido) {
    return responderErro(res, 409, repetido);
  }
  const resultado = await consultar(
    'INSERT INTO laboratorios (nome, localizacao, capacidade) VALUES (?, ?, ?)',
    [item.nome, item.localizacao, item.capacidade],
  );
  res.status(201).json(await buscarLaboratorio(resultado.insertId));
});

rotasLaboratorios.put('/laboratorios/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  if (!(await buscarLaboratorio(id))) {
    return responderErro(res, 404, 'Laboratório não encontrado.');
  }
  const corpo = req.body || {};
  const erros = validarLaboratorio(corpo);
  if (erros.length > 0) {
    return responderInvalido(res, erros);
  }
  const item = dadosDoLaboratorio(corpo);
  const repetido = await conferirRepetidos(item, id);
  if (repetido) {
    return responderErro(res, 409, repetido);
  }
  await consultar(
    'UPDATE laboratorios SET nome = ?, localizacao = ?, capacidade = ? WHERE id = ?',
    [item.nome, item.localizacao, item.capacidade, id],
  );
  res.json(await buscarLaboratorio(id));
});

rotasLaboratorios.delete('/laboratorios/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  if (!(await buscarLaboratorio(id))) {
    return responderErro(res, 404, 'Laboratório não encontrado.');
  }
  const [usoReservas] = await consultar('SELECT id FROM reservas WHERE laboratorio_id = ? LIMIT 1', [id]);
  if (usoReservas) {
    return responderErro(res, 409, 'Este laboratório tem reservas registradas e não pode ser excluído.');
  }
  await consultar('DELETE FROM laboratorios WHERE id = ?', [id]);
  res.status(204).end();
});
