// Rotas das vagas: listar, buscar uma vaga, cadastrar, alterar e excluir.

import { Router } from 'express';
import { consultar } from '../banco.js';
import { responderErro, responderInvalido, juntarErros, lerId } from '../respostas.js';
import { idObrigatorio, inteiroEntre, textoObrigatorio, limpar } from '../validacao.js';

export const rotasVagas = Router();

const SELECT_VAGAS = `
  SELECT t.id, t.empresa_id, t.titulo, t.habilidades, t.quantidade, ref0.nome AS empresa_nome, (SELECT COUNT(*) FROM candidaturas c WHERE c.vaga_id = t.id AND c.status = 'aprovada') AS aprovadas, CASE WHEN (SELECT COUNT(*) FROM candidaturas c WHERE c.vaga_id = t.id AND c.status = 'aprovada') >= t.quantidade THEN 'preenchida' ELSE 'aberta' END AS status
  FROM vagas t
  JOIN empresas ref0 ON ref0.id = t.empresa_id`;

function validarVaga(corpo) {
  return juntarErros(
    idObrigatorio(corpo.empresa_id, 'A empresa', 'a'),
    textoObrigatorio(corpo.titulo, 'O título', 'o', 100),
    textoObrigatorio(corpo.habilidades, 'As habilidades', 'a', 200),
    inteiroEntre(corpo.quantidade, 'A quantidade de vagas', 'a', 1, 20),
  );
}

function dadosDaVaga(corpo) {
  return {
    empresa_id: corpo.empresa_id,
    titulo: limpar(corpo.titulo),
    habilidades: limpar(corpo.habilidades),
    quantidade: corpo.quantidade,
  };
}

// Confere se os ids de outras tabelas existem.
async function conferirReferencias(item) {
  const [empresa] = await consultar('SELECT id FROM empresas WHERE id = ?', [item.empresa_id]);
  if (!empresa) {
    return 'A empresa informada não existe.';
  }
  return null;
}

async function buscarVaga(id) {
  const [item] = await consultar(`${SELECT_VAGAS} WHERE t.id = ?`, [id]);
  return item;
}

rotasVagas.get('/vagas', async (req, res) => {
  const busca = limpar(req.query.busca || '');
  const itens = await consultar(
    `${SELECT_VAGAS} WHERE t.titulo LIKE ? OR t.habilidades LIKE ? ORDER BY t.titulo`,
    [`%${busca}%`, `%${busca}%`],
  );
  res.json(itens);
});

rotasVagas.get('/vagas/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  const item = await buscarVaga(id);
  if (!item) {
    return responderErro(res, 404, 'Vaga não encontrada.');
  }
  res.json(item);
});

rotasVagas.post('/vagas', async (req, res) => {
  const corpo = req.body || {};
  const erros = validarVaga(corpo);
  if (erros.length > 0) {
    return responderInvalido(res, erros);
  }
  const item = dadosDaVaga(corpo);
  const inexistente = await conferirReferencias(item);
  if (inexistente) {
    return responderErro(res, 400, inexistente);
  }
  const resultado = await consultar(
    'INSERT INTO vagas (empresa_id, titulo, habilidades, quantidade) VALUES (?, ?, ?, ?)',
    [item.empresa_id, item.titulo, item.habilidades, item.quantidade],
  );
  res.status(201).json(await buscarVaga(resultado.insertId));
});

rotasVagas.put('/vagas/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  if (!(await buscarVaga(id))) {
    return responderErro(res, 404, 'Vaga não encontrada.');
  }
  const corpo = req.body || {};
  const erros = validarVaga(corpo);
  if (erros.length > 0) {
    return responderInvalido(res, erros);
  }
  const item = dadosDaVaga(corpo);
  const inexistente = await conferirReferencias(item);
  if (inexistente) {
    return responderErro(res, 400, inexistente);
  }
  await consultar(
    'UPDATE vagas SET empresa_id = ?, titulo = ?, habilidades = ?, quantidade = ? WHERE id = ?',
    [item.empresa_id, item.titulo, item.habilidades, item.quantidade, id],
  );
  res.json(await buscarVaga(id));
});

rotasVagas.delete('/vagas/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  if (!(await buscarVaga(id))) {
    return responderErro(res, 404, 'Vaga não encontrada.');
  }
  const [usoCandidaturas] = await consultar('SELECT id FROM candidaturas WHERE vaga_id = ? LIMIT 1', [id]);
  if (usoCandidaturas) {
    return responderErro(res, 409, 'Esta vaga tem candidaturas registradas e não pode ser excluída.');
  }
  await consultar('DELETE FROM vagas WHERE id = ?', [id]);
  res.status(204).end();
});
