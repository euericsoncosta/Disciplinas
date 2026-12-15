// Rotas das inscrições em eventos, com lista de espera.
//
// Situações (status) da inscrição:
//   confirmada  o participante tem lugar no evento
//   espera      o evento estava lotado: o participante entra na fila (a ordem é a do id: quem se inscreveu primeiro sai primeiro)
//   cancelada   o participante desistiu
//
// Regras do POST (a ordem é a das conferências, e cada uma tem a sua mensagem):
//   1. Os ids do evento e do participante precisam vir (400, com `detalhes`).
//   2. O evento e o participante precisam existir (400).
//   3. O participante não pode ter outra inscrição confirmada ou na espera no mesmo evento (409).
//      Quem cancelou pode se inscrever de novo (e vai para o fim da fila, com um id novo).
//   4. Se o evento tem vaga (confirmadas < vagas), a inscrição nasce "confirmada". Se está lotado, nasce "espera".
//
// Cancelamento (PUT /inscricoes/:id/cancelamento): confirmada ou espera --> cancelada.
//   Quando uma inscrição CONFIRMADA é cancelada, o primeiro da fila de espera do mesmo evento (menor id) é promovido a "confirmada".
//   Cancelar uma inscrição na espera só a tira da fila: ninguém é promovido.
// Uma inscrição cancelada não muda mais.

import { Router } from 'express';
import { consultar } from '../banco.js';
import { responderErro, responderInvalido, juntarErros, lerId } from '../respostas.js';
import { idObrigatorio } from '../validacao.js';

export const rotasInscricoes = Router();

const STATUS = ['confirmada', 'espera', 'cancelada'];

// A posição na fila é calculada: quantas inscrições "espera" do mesmo evento têm id menor ou igual a esta.
const SELECT_INSCRICOES = `
  SELECT i.id, i.status,
         i.evento_id, e.titulo AS evento_titulo,
         i.participante_id, p.nome AS participante_nome,
         i.funcionario_id, f.nome AS funcionario_nome,
         CASE WHEN i.status = 'espera'
              THEN (SELECT COUNT(*) FROM inscricoes w WHERE w.evento_id = i.evento_id AND w.status = 'espera' AND w.id <= i.id)
              ELSE NULL END AS posicao_na_fila
  FROM inscricoes i
  JOIN eventos e ON e.id = i.evento_id
  JOIN participantes p ON p.id = i.participante_id
  JOIN funcionarios f ON f.id = i.funcionario_id`;

async function buscarInscricao(id) {
  const [inscricao] = await consultar(`${SELECT_INSCRICOES} WHERE i.id = ?`, [id]);
  return inscricao;
}

// Filtros opcionais da listagem: ?evento_id=, ?participante_id= e ?status=
rotasInscricoes.get('/inscricoes', async (req, res) => {
  const condicoes = [];
  const valores = [];
  const { evento_id: eventoId, participante_id: participanteId, status } = req.query;

  for (const [nome, valor, coluna] of [['evento_id', eventoId, 'i.evento_id'], ['participante_id', participanteId, 'i.participante_id']]) {
    if (valor !== undefined) {
      if (!/^[1-9]\d*$/.test(valor)) {
        return responderErro(res, 400, `O filtro ${nome} deve ser um número inteiro maior que zero.`);
      }
      condicoes.push(`${coluna} = ?`);
      valores.push(Number(valor));
    }
  }
  if (status !== undefined) {
    if (!STATUS.includes(status)) {
      return responderErro(res, 400, 'Status inválido. Use confirmada, espera ou cancelada.');
    }
    condicoes.push('i.status = ?');
    valores.push(status);
  }

  const onde = condicoes.length > 0 ? ` WHERE ${condicoes.join(' AND ')}` : '';
  const inscricoes = await consultar(`${SELECT_INSCRICOES}${onde} ORDER BY i.id`, valores);
  res.json(inscricoes);
});

rotasInscricoes.get('/inscricoes/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  const inscricao = await buscarInscricao(id);
  if (!inscricao) {
    return responderErro(res, 404, 'Inscrição não encontrada.');
  }
  res.json(inscricao);
});

rotasInscricoes.post('/inscricoes', async (req, res) => {
  const corpo = req.body || {};
  const erros = juntarErros(
    idObrigatorio(corpo.evento_id, 'O evento', 'o'),
    idObrigatorio(corpo.participante_id, 'O participante', 'o'),
  );
  if (erros.length > 0) {
    return responderInvalido(res, erros);
  }

  const [evento] = await consultar('SELECT id, titulo, vagas FROM eventos WHERE id = ?', [corpo.evento_id]);
  if (!evento) {
    return responderErro(res, 400, 'O evento informado não existe.');
  }
  const [participante] = await consultar('SELECT id, nome FROM participantes WHERE id = ?', [corpo.participante_id]);
  if (!participante) {
    return responderErro(res, 400, 'O participante informado não existe.');
  }
  const [repetida] = await consultar(
    "SELECT id FROM inscricoes WHERE evento_id = ? AND participante_id = ? AND status IN ('confirmada', 'espera') LIMIT 1",
    [evento.id, participante.id],
  );
  if (repetida) {
    return responderErro(res, 409, `O participante "${participante.nome}" já está inscrito no evento "${evento.titulo}".`);
  }

  const [{ confirmadas }] = await consultar(
    "SELECT COUNT(*) AS confirmadas FROM inscricoes WHERE evento_id = ? AND status = 'confirmada'",
    [evento.id],
  );
  const status = confirmadas < evento.vagas ? 'confirmada' : 'espera';
  const resultado = await consultar(
    'INSERT INTO inscricoes (evento_id, participante_id, funcionario_id, status) VALUES (?, ?, ?, ?)',
    [evento.id, participante.id, req.funcionario.id, status],
  );
  res.status(201).json(await buscarInscricao(resultado.insertId));
});

// confirmada ou espera -> cancelada. Se a cancelada estava confirmada, o primeiro da fila é promovido.
rotasInscricoes.put('/inscricoes/:id/cancelamento', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  const inscricao = await buscarInscricao(id);
  if (!inscricao) {
    return responderErro(res, 404, 'Inscrição não encontrada.');
  }
  if (inscricao.status === 'cancelada') {
    return responderErro(res, 409, 'Esta inscrição já foi cancelada.');
  }
  await consultar("UPDATE inscricoes SET status = 'cancelada' WHERE id = ?", [id]);
  if (inscricao.status === 'confirmada') {
    const [primeiro] = await consultar(
      "SELECT id FROM inscricoes WHERE evento_id = ? AND status = 'espera' ORDER BY id LIMIT 1",
      [inscricao.evento_id],
    );
    if (primeiro) {
      await consultar("UPDATE inscricoes SET status = 'confirmada' WHERE id = ?", [primeiro.id]);
    }
  }
  res.json(await buscarInscricao(id));
});

rotasInscricoes.delete('/inscricoes/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  const inscricao = await buscarInscricao(id);
  if (!inscricao) {
    return responderErro(res, 404, 'Inscrição não encontrada.');
  }
  if (inscricao.status !== 'cancelada') {
    return responderErro(res, 409, 'Esta inscrição está ativa. Cancele a inscrição antes de excluir.');
  }
  await consultar('DELETE FROM inscricoes WHERE id = ?', [id]);
  res.status(204).end();
});
