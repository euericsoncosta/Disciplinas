// Rotas dos eventos: listar, buscar um evento, cadastrar, alterar e excluir.

import { Router } from 'express';
import { consultar } from '../banco.js';
import { responderErro, responderInvalido, juntarErros, lerId } from '../respostas.js';
import { dataValida, inteiroEntre, textoObrigatorio, limpar } from '../validacao.js';

export const rotasEventos = Router();

const SELECT_EVENTOS = `
  SELECT t.id, t.titulo, t.local, t.data, t.vagas, (SELECT COUNT(*) FROM inscricoes i WHERE i.evento_id = t.id AND i.status = 'confirmada') AS confirmadas, (SELECT COUNT(*) FROM inscricoes i WHERE i.evento_id = t.id AND i.status = 'espera') AS na_espera
  FROM eventos t`;

function validarEvento(corpo) {
  return juntarErros(
    textoObrigatorio(corpo.titulo, 'O título', 'o', 100),
    textoObrigatorio(corpo.local, 'O local', 'o', 60),
    dataValida(corpo.data, 'A data', 'a'),
    inteiroEntre(corpo.vagas, 'A quantidade de vagas', 'a', 1, 500),
  );
}

function dadosDoEvento(corpo) {
  return {
    titulo: limpar(corpo.titulo),
    local: limpar(corpo.local),
    data: limpar(corpo.data),
    vagas: corpo.vagas,
  };
}

// Confere se o título já é de outro evento.
async function conferirRepetidos(item, idAtual) {
  const [mesmoTitulo] = await consultar(
    'SELECT id FROM eventos WHERE titulo = ? AND id <> ?',
    [item.titulo, idAtual],
  );
  if (mesmoTitulo) {
    return 'Já existe um evento com este título.';
  }
  return null;
}

async function buscarEvento(id) {
  const [item] = await consultar(`${SELECT_EVENTOS} WHERE t.id = ?`, [id]);
  return item;
}

rotasEventos.get('/eventos', async (req, res) => {
  const busca = limpar(req.query.busca || '');
  const itens = await consultar(
    `${SELECT_EVENTOS} WHERE t.titulo LIKE ? OR t.local LIKE ? ORDER BY t.data, t.id`,
    [`%${busca}%`, `%${busca}%`],
  );
  res.json(itens);
});

rotasEventos.get('/eventos/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  const item = await buscarEvento(id);
  if (!item) {
    return responderErro(res, 404, 'Evento não encontrado.');
  }
  res.json(item);
});

rotasEventos.post('/eventos', async (req, res) => {
  const corpo = req.body || {};
  const erros = validarEvento(corpo);
  if (erros.length > 0) {
    return responderInvalido(res, erros);
  }
  const item = dadosDoEvento(corpo);
  const repetido = await conferirRepetidos(item, 0);
  if (repetido) {
    return responderErro(res, 409, repetido);
  }
  const resultado = await consultar(
    'INSERT INTO eventos (titulo, local, data, vagas) VALUES (?, ?, ?, ?)',
    [item.titulo, item.local, item.data, item.vagas],
  );
  res.status(201).json(await buscarEvento(resultado.insertId));
});

rotasEventos.put('/eventos/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  if (!(await buscarEvento(id))) {
    return responderErro(res, 404, 'Evento não encontrado.');
  }
  const corpo = req.body || {};
  const erros = validarEvento(corpo);
  if (erros.length > 0) {
    return responderInvalido(res, erros);
  }
  const item = dadosDoEvento(corpo);
  const repetido = await conferirRepetidos(item, id);
  if (repetido) {
    return responderErro(res, 409, repetido);
  }
  await consultar(
    'UPDATE eventos SET titulo = ?, local = ?, data = ?, vagas = ? WHERE id = ?',
    [item.titulo, item.local, item.data, item.vagas, id],
  );
  res.json(await buscarEvento(id));
});

rotasEventos.delete('/eventos/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  if (!(await buscarEvento(id))) {
    return responderErro(res, 404, 'Evento não encontrado.');
  }
  const [usoInscricoes] = await consultar('SELECT id FROM inscricoes WHERE evento_id = ? LIMIT 1', [id]);
  if (usoInscricoes) {
    return responderErro(res, 409, 'Este evento tem inscrições registradas e não pode ser excluído.');
  }
  await consultar('DELETE FROM eventos WHERE id = ?', [id]);
  res.status(204).end();
});
