// Rotas dos participantes: listar, buscar um participante, cadastrar, alterar e excluir.

import { Router } from 'express';
import { consultar } from '../banco.js';
import { responderErro, responderInvalido, juntarErros, lerId } from '../respostas.js';
import { textoObrigatorio, limpar } from '../validacao.js';

export const rotasParticipantes = Router();

const SELECT_PARTICIPANTES = `
  SELECT t.id, t.nome, t.vinculo, t.email
  FROM participantes t`;

function validarParticipante(corpo) {
  return juntarErros(
    textoObrigatorio(corpo.nome, 'O nome', 'o', 100),
    textoObrigatorio(corpo.vinculo, 'O vínculo', 'o', 40),
    textoObrigatorio(corpo.email, 'O e-mail', 'o', 100),
  );
}

function dadosDoParticipante(corpo) {
  return {
    nome: limpar(corpo.nome),
    vinculo: limpar(corpo.vinculo),
    email: limpar(corpo.email),
  };
}

// Confere se o e-mail já é de outro participante.
async function conferirRepetidos(item, idAtual) {
  const [mesmoEmail] = await consultar(
    'SELECT id FROM participantes WHERE email = ? AND id <> ?',
    [item.email, idAtual],
  );
  if (mesmoEmail) {
    return 'Já existe um participante com este e-mail.';
  }
  return null;
}

async function buscarParticipante(id) {
  const [item] = await consultar(`${SELECT_PARTICIPANTES} WHERE t.id = ?`, [id]);
  return item;
}

rotasParticipantes.get('/participantes', async (req, res) => {
  const busca = limpar(req.query.busca || '');
  const itens = await consultar(
    `${SELECT_PARTICIPANTES} WHERE t.nome LIKE ? OR t.email LIKE ? ORDER BY t.nome`,
    [`%${busca}%`, `%${busca}%`],
  );
  res.json(itens);
});

rotasParticipantes.get('/participantes/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  const item = await buscarParticipante(id);
  if (!item) {
    return responderErro(res, 404, 'Participante não encontrado.');
  }
  res.json(item);
});

rotasParticipantes.post('/participantes', async (req, res) => {
  const corpo = req.body || {};
  const erros = validarParticipante(corpo);
  if (erros.length > 0) {
    return responderInvalido(res, erros);
  }
  const item = dadosDoParticipante(corpo);
  const repetido = await conferirRepetidos(item, 0);
  if (repetido) {
    return responderErro(res, 409, repetido);
  }
  const resultado = await consultar(
    'INSERT INTO participantes (nome, vinculo, email) VALUES (?, ?, ?)',
    [item.nome, item.vinculo, item.email],
  );
  res.status(201).json(await buscarParticipante(resultado.insertId));
});

rotasParticipantes.put('/participantes/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  if (!(await buscarParticipante(id))) {
    return responderErro(res, 404, 'Participante não encontrado.');
  }
  const corpo = req.body || {};
  const erros = validarParticipante(corpo);
  if (erros.length > 0) {
    return responderInvalido(res, erros);
  }
  const item = dadosDoParticipante(corpo);
  const repetido = await conferirRepetidos(item, id);
  if (repetido) {
    return responderErro(res, 409, repetido);
  }
  await consultar(
    'UPDATE participantes SET nome = ?, vinculo = ?, email = ? WHERE id = ?',
    [item.nome, item.vinculo, item.email, id],
  );
  res.json(await buscarParticipante(id));
});

rotasParticipantes.delete('/participantes/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  if (!(await buscarParticipante(id))) {
    return responderErro(res, 404, 'Participante não encontrado.');
  }
  const [usoInscricoes] = await consultar('SELECT id FROM inscricoes WHERE participante_id = ? LIMIT 1', [id]);
  if (usoInscricoes) {
    return responderErro(res, 409, 'Este participante tem inscrições registradas e não pode ser excluído.');
  }
  await consultar('DELETE FROM participantes WHERE id = ?', [id]);
  res.status(204).end();
});
