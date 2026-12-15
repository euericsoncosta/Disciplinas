// Rotas dos chamados de suporte.
//
// Situações (status) e mudanças permitidas (qualquer outra é recusada com 409):
//   aberto --PUT /chamados/:id/atendimento--> em_atendimento   (guarda quem atende)
//   em_atendimento --PUT /chamados/:id/resolucao--> resolvido  (exige a solução)
// Um chamado resolvido não muda mais.
//
// Só um chamado ABERTO pode ser alterado (PUT /chamados/:id) ou excluído.
//
// A prioridade (baixa, media ou alta) manda na ordem da lista: alta primeiro, depois media, depois baixa
// e, dentro de cada uma, o chamado mais antigo (menor id) primeiro.

import { Router } from 'express';
import { consultar } from '../banco.js';
import { responderErro, responderInvalido, juntarErros, lerId } from '../respostas.js';
import { idObrigatorio, textoObrigatorio, limpar } from '../validacao.js';

export const rotasChamados = Router();

const STATUS = ['aberto', 'em_atendimento', 'resolvido'];
const PRIORIDADES = ['baixa', 'media', 'alta'];
const ROTULO = { aberto: 'aberto', em_atendimento: 'em atendimento', resolvido: 'resolvido' };

const SELECT_CHAMADOS = `
  SELECT c.id, c.status, c.prioridade, c.titulo, c.descricao, c.solucao,
         c.solicitante_id, s.nome AS solicitante_nome,
         c.categoria_id, cat.nome AS categoria_nome,
         c.funcionario_id, f.nome AS funcionario_nome,
         c.atendido_por, t.nome AS atendido_por_nome
  FROM chamados c
  JOIN solicitantes s ON s.id = c.solicitante_id
  JOIN categorias cat ON cat.id = c.categoria_id
  JOIN funcionarios f ON f.id = c.funcionario_id
  LEFT JOIN funcionarios t ON t.id = c.atendido_por`;

async function buscarChamado(id) {
  const [chamado] = await consultar(`${SELECT_CHAMADOS} WHERE c.id = ?`, [id]);
  return chamado;
}

function validarPrioridade(valor) {
  if (valor === undefined || valor === null || String(valor).trim() === '') {
    return 'A prioridade é obrigatória.';
  }
  if (!PRIORIDADES.includes(valor)) {
    return 'A prioridade deve ser baixa, media ou alta.';
  }
  return null;
}

function validarChamado(corpo) {
  return juntarErros(
    idObrigatorio(corpo.solicitante_id, 'O solicitante', 'o'),
    idObrigatorio(corpo.categoria_id, 'A categoria', 'a'),
    textoObrigatorio(corpo.titulo, 'O título', 'o', 100),
    textoObrigatorio(corpo.descricao, 'A descrição', 'a', 300),
    validarPrioridade(corpo.prioridade),
  );
}

// Confere se o solicitante e a categoria existem. Devolve null quando está tudo certo, ou a mensagem.
async function conferirReferencias(corpo) {
  const [solicitante] = await consultar('SELECT id FROM solicitantes WHERE id = ?', [corpo.solicitante_id]);
  if (!solicitante) {
    return 'O solicitante informado não existe.';
  }
  const [categoria] = await consultar('SELECT id FROM categorias WHERE id = ?', [corpo.categoria_id]);
  if (!categoria) {
    return 'A categoria informada não existe.';
  }
  return null;
}

// Filtros opcionais da listagem: ?status=, ?prioridade=, ?solicitante_id= e ?categoria_id=
rotasChamados.get('/chamados', async (req, res) => {
  const condicoes = [];
  const valores = [];
  const { status, prioridade, solicitante_id: solicitanteId, categoria_id: categoriaId } = req.query;

  if (status !== undefined) {
    if (!STATUS.includes(status)) {
      return responderErro(res, 400, 'Status inválido. Use aberto, em_atendimento ou resolvido.');
    }
    condicoes.push('c.status = ?');
    valores.push(status);
  }
  if (prioridade !== undefined) {
    if (!PRIORIDADES.includes(prioridade)) {
      return responderErro(res, 400, 'Prioridade inválida. Use baixa, media ou alta.');
    }
    condicoes.push('c.prioridade = ?');
    valores.push(prioridade);
  }
  for (const [nome, valor, coluna] of [['solicitante_id', solicitanteId, 'c.solicitante_id'], ['categoria_id', categoriaId, 'c.categoria_id']]) {
    if (valor !== undefined) {
      if (!/^[1-9]\d*$/.test(valor)) {
        return responderErro(res, 400, `O filtro ${nome} deve ser um número inteiro maior que zero.`);
      }
      condicoes.push(`${coluna} = ?`);
      valores.push(Number(valor));
    }
  }

  const onde = condicoes.length > 0 ? ` WHERE ${condicoes.join(' AND ')}` : '';
  const chamados = await consultar(`${SELECT_CHAMADOS}${onde} ORDER BY FIELD(c.prioridade, 'alta', 'media', 'baixa'), c.id`, valores);
  res.json(chamados);
});

rotasChamados.get('/chamados/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  const chamado = await buscarChamado(id);
  if (!chamado) {
    return responderErro(res, 404, 'Chamado não encontrado.');
  }
  res.json(chamado);
});

rotasChamados.post('/chamados', async (req, res) => {
  const corpo = req.body || {};
  const erros = validarChamado(corpo);
  if (erros.length > 0) {
    return responderInvalido(res, erros);
  }
  const problema = await conferirReferencias(corpo);
  if (problema) {
    return responderErro(res, 400, problema);
  }
  const resultado = await consultar(
    `INSERT INTO chamados (solicitante_id, categoria_id, titulo, descricao, prioridade, funcionario_id)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [corpo.solicitante_id, corpo.categoria_id, limpar(corpo.titulo), limpar(corpo.descricao), corpo.prioridade, req.funcionario.id],
  );
  res.status(201).json(await buscarChamado(resultado.insertId));
});

rotasChamados.put('/chamados/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  const atual = await buscarChamado(id);
  if (!atual) {
    return responderErro(res, 404, 'Chamado não encontrado.');
  }
  if (atual.status !== 'aberto') {
    return responderErro(res, 409, `Só um chamado aberto pode ser alterado. Este chamado está ${ROTULO[atual.status]}.`);
  }
  const corpo = req.body || {};
  const erros = validarChamado(corpo);
  if (erros.length > 0) {
    return responderInvalido(res, erros);
  }
  const problema = await conferirReferencias(corpo);
  if (problema) {
    return responderErro(res, 400, problema);
  }
  await consultar(
    'UPDATE chamados SET solicitante_id = ?, categoria_id = ?, titulo = ?, descricao = ?, prioridade = ? WHERE id = ?',
    [corpo.solicitante_id, corpo.categoria_id, limpar(corpo.titulo), limpar(corpo.descricao), corpo.prioridade, id],
  );
  res.json(await buscarChamado(id));
});

// aberto -> em_atendimento. Quem fez a chamada (o funcionário do token) passa a ser quem atende.
rotasChamados.put('/chamados/:id/atendimento', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  const chamado = await buscarChamado(id);
  if (!chamado) {
    return responderErro(res, 404, 'Chamado não encontrado.');
  }
  if (chamado.status !== 'aberto') {
    return responderErro(res, 409, `Só um chamado aberto pode entrar em atendimento. Este chamado está ${ROTULO[chamado.status]}.`);
  }
  await consultar("UPDATE chamados SET status = 'em_atendimento', atendido_por = ? WHERE id = ?", [req.funcionario.id, id]);
  res.json(await buscarChamado(id));
});

// em_atendimento -> resolvido. A solução é obrigatória.
// A ordem das conferências: o chamado existe (404), está em atendimento (409) e a solução veio (400).
rotasChamados.put('/chamados/:id/resolucao', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  const chamado = await buscarChamado(id);
  if (!chamado) {
    return responderErro(res, 404, 'Chamado não encontrado.');
  }
  if (chamado.status !== 'em_atendimento') {
    return responderErro(res, 409, `Só um chamado em atendimento pode ser resolvido. Este chamado está ${ROTULO[chamado.status]}.`);
  }
  const corpo = req.body || {};
  const erros = juntarErros(textoObrigatorio(corpo.solucao, 'A solução', 'a', 300));
  if (erros.length > 0) {
    return responderInvalido(res, erros);
  }
  await consultar("UPDATE chamados SET status = 'resolvido', solucao = ? WHERE id = ?", [limpar(corpo.solucao), id]);
  res.json(await buscarChamado(id));
});

rotasChamados.delete('/chamados/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  const chamado = await buscarChamado(id);
  if (!chamado) {
    return responderErro(res, 404, 'Chamado não encontrado.');
  }
  if (chamado.status !== 'aberto') {
    return responderErro(res, 409, `Só um chamado aberto pode ser excluído. Este chamado está ${ROTULO[chamado.status]}.`);
  }
  await consultar('DELETE FROM chamados WHERE id = ?', [id]);
  res.status(204).end();
});
