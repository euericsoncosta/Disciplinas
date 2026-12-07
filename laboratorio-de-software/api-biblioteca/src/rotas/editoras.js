// Rotas das editoras.

import { Router } from 'express';
import { consultar } from '../banco.js';
import { responderErro, responderInvalido, juntarErros, lerId } from '../respostas.js';
import { textoObrigatorio, limpar } from '../validacao.js';

export const rotasEditoras = Router();

const CAMPOS = 'id, nome, cidade';

function validarEditora(corpo) {
  return juntarErros(
    textoObrigatorio(corpo.nome, 'O nome', 'o', 100),
    textoObrigatorio(corpo.cidade, 'A cidade', 'a', 60),
  );
}

async function buscarEditora(id) {
  const [editora] = await consultar(`SELECT ${CAMPOS} FROM editoras WHERE id = ?`, [id]);
  return editora;
}

async function nomeRepetido(nome, idAtual) {
  const [outra] = await consultar('SELECT id FROM editoras WHERE nome = ? AND id <> ?', [nome, idAtual]);
  return Boolean(outra);
}

rotasEditoras.get('/editoras', async (req, res) => {
  const busca = limpar(req.query.busca || '');
  const editoras = await consultar(
    `SELECT ${CAMPOS} FROM editoras WHERE nome LIKE ? OR cidade LIKE ? ORDER BY nome`,
    [`%${busca}%`, `%${busca}%`],
  );
  res.json(editoras);
});

rotasEditoras.get('/editoras/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  const editora = await buscarEditora(id);
  if (!editora) {
    return responderErro(res, 404, 'Editora não encontrada.');
  }
  res.json(editora);
});

rotasEditoras.post('/editoras', async (req, res) => {
  const corpo = req.body || {};
  const erros = validarEditora(corpo);
  if (erros.length > 0) {
    return responderInvalido(res, erros);
  }
  if (await nomeRepetido(limpar(corpo.nome), 0)) {
    return responderErro(res, 409, 'Já existe uma editora com este nome.');
  }
  const resultado = await consultar('INSERT INTO editoras (nome, cidade) VALUES (?, ?)', [
    limpar(corpo.nome),
    limpar(corpo.cidade),
  ]);
  res.status(201).json(await buscarEditora(resultado.insertId));
});

rotasEditoras.put('/editoras/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  if (!(await buscarEditora(id))) {
    return responderErro(res, 404, 'Editora não encontrada.');
  }
  const corpo = req.body || {};
  const erros = validarEditora(corpo);
  if (erros.length > 0) {
    return responderInvalido(res, erros);
  }
  if (await nomeRepetido(limpar(corpo.nome), id)) {
    return responderErro(res, 409, 'Já existe uma editora com este nome.');
  }
  await consultar('UPDATE editoras SET nome = ?, cidade = ? WHERE id = ?', [limpar(corpo.nome), limpar(corpo.cidade), id]);
  res.json(await buscarEditora(id));
});

rotasEditoras.delete('/editoras/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  if (!(await buscarEditora(id))) {
    return responderErro(res, 404, 'Editora não encontrada.');
  }
  const [livro] = await consultar('SELECT id FROM livros WHERE editora_id = ? LIMIT 1', [id]);
  if (livro) {
    return responderErro(res, 409, 'Esta editora tem livros cadastrados e não pode ser excluída.');
  }
  await consultar('DELETE FROM editoras WHERE id = ?', [id]);
  res.status(204).end();
});
