// Rotas das candidaturas de alunos às vagas de estágio.
//
// Regras do POST (a ordem é a das conferências, e cada uma tem a sua mensagem):
//   1. Os ids do aluno e da vaga precisam vir (400, com `detalhes`).
//   2. O aluno e a vaga precisam existir (400).
//   3. A vaga não pode estar preenchida: a vaga fecha quando as aprovações chegam à quantidade (409).
//   4. O aluno não pode se candidatar duas vezes à mesma vaga: conta candidatura ativa ou aprovada (409).
//      Quem teve a candidatura cancelada ou recusada pode se candidatar de novo.
//   5. O aluno pode ter no máximo 3 candidaturas ativas ao mesmo tempo (409).
//
// Situações (status) e mudanças permitidas:
//   ativa --PUT /candidaturas/:id/aprovacao--> aprovada   (se a vaga encher, as outras ativas dela viram recusada)
//   ativa --PUT /candidaturas/:id/cancelamento--> cancelada
// Candidatura aprovada, recusada ou cancelada não muda mais.

import { Router } from 'express';
import { consultar } from '../banco.js';
import { responderErro, responderInvalido, juntarErros, lerId } from '../respostas.js';
import { idObrigatorio } from '../validacao.js';

export const rotasCandidaturas = Router();

const LIMITE_ATIVAS = 3;
const STATUS = ['ativa', 'aprovada', 'recusada', 'cancelada'];

const SELECT_CANDIDATURAS = `
  SELECT c.id, c.status,
         c.aluno_id, a.nome AS aluno_nome,
         c.vaga_id, v.titulo AS vaga_titulo,
         v.empresa_id, e.nome AS empresa_nome,
         c.funcionario_id, f.nome AS funcionario_nome
  FROM candidaturas c
  JOIN alunos a ON a.id = c.aluno_id
  JOIN vagas v ON v.id = c.vaga_id
  JOIN empresas e ON e.id = v.empresa_id
  JOIN funcionarios f ON f.id = c.funcionario_id`;

async function buscarCandidatura(id) {
  const [candidatura] = await consultar(`${SELECT_CANDIDATURAS} WHERE c.id = ?`, [id]);
  return candidatura;
}

// Quantas aprovações a vaga já tem, e se isso a preenche.
async function situacaoDaVaga(vagaId) {
  const [linha] = await consultar(
    `SELECT v.titulo, v.quantidade,
            (SELECT COUNT(*) FROM candidaturas c WHERE c.vaga_id = v.id AND c.status = 'aprovada') AS aprovadas
     FROM vagas v WHERE v.id = ?`,
    [vagaId],
  );
  return linha;
}

// Filtros opcionais da listagem: ?aluno_id=, ?vaga_id= e ?status=
rotasCandidaturas.get('/candidaturas', async (req, res) => {
  const condicoes = [];
  const valores = [];
  const { aluno_id: alunoId, vaga_id: vagaId, status } = req.query;

  for (const [nome, valor, coluna] of [['aluno_id', alunoId, 'c.aluno_id'], ['vaga_id', vagaId, 'c.vaga_id']]) {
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
      return responderErro(res, 400, 'Status inválido. Use ativa, aprovada, recusada ou cancelada.');
    }
    condicoes.push('c.status = ?');
    valores.push(status);
  }

  const onde = condicoes.length > 0 ? ` WHERE ${condicoes.join(' AND ')}` : '';
  const candidaturas = await consultar(`${SELECT_CANDIDATURAS}${onde} ORDER BY c.id`, valores);
  res.json(candidaturas);
});

rotasCandidaturas.get('/candidaturas/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  const candidatura = await buscarCandidatura(id);
  if (!candidatura) {
    return responderErro(res, 404, 'Candidatura não encontrada.');
  }
  res.json(candidatura);
});

rotasCandidaturas.post('/candidaturas', async (req, res) => {
  const corpo = req.body || {};
  const erros = juntarErros(
    idObrigatorio(corpo.aluno_id, 'O aluno', 'o'),
    idObrigatorio(corpo.vaga_id, 'A vaga', 'a'),
  );
  if (erros.length > 0) {
    return responderInvalido(res, erros);
  }

  const [aluno] = await consultar('SELECT id, nome FROM alunos WHERE id = ?', [corpo.aluno_id]);
  if (!aluno) {
    return responderErro(res, 400, 'O aluno informado não existe.');
  }
  const vaga = await situacaoDaVaga(corpo.vaga_id);
  if (!vaga) {
    return responderErro(res, 400, 'A vaga informada não existe.');
  }
  if (vaga.aprovadas >= vaga.quantidade) {
    return responderErro(res, 409, `A vaga "${vaga.titulo}" já foi preenchida.`);
  }
  const [repetida] = await consultar(
    "SELECT id FROM candidaturas WHERE aluno_id = ? AND vaga_id = ? AND status IN ('ativa', 'aprovada') LIMIT 1",
    [aluno.id, corpo.vaga_id],
  );
  if (repetida) {
    return responderErro(res, 409, `O aluno "${aluno.nome}" já se candidatou à vaga "${vaga.titulo}".`);
  }
  const [{ ativas }] = await consultar("SELECT COUNT(*) AS ativas FROM candidaturas WHERE aluno_id = ? AND status = 'ativa'", [aluno.id]);
  if (ativas >= LIMITE_ATIVAS) {
    return responderErro(
      res,
      409,
      `O aluno "${aluno.nome}" já tem ${LIMITE_ATIVAS} candidaturas ativas. Cancele uma antes de se candidatar a outra vaga.`,
    );
  }

  const resultado = await consultar(
    'INSERT INTO candidaturas (aluno_id, vaga_id, funcionario_id) VALUES (?, ?, ?)',
    [aluno.id, corpo.vaga_id, req.funcionario.id],
  );
  res.status(201).json(await buscarCandidatura(resultado.insertId));
});

// ativa -> aprovada. Se a vaga encher, as outras candidaturas ativas dela viram "recusada".
rotasCandidaturas.put('/candidaturas/:id/aprovacao', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  const candidatura = await buscarCandidatura(id);
  if (!candidatura) {
    return responderErro(res, 404, 'Candidatura não encontrada.');
  }
  if (candidatura.status !== 'ativa') {
    return responderErro(res, 409, `Só uma candidatura ativa pode ser aprovada. Esta candidatura está ${candidatura.status}.`);
  }
  const vaga = await situacaoDaVaga(candidatura.vaga_id);
  if (vaga.aprovadas >= vaga.quantidade) {
    return responderErro(res, 409, `A vaga "${vaga.titulo}" já foi preenchida.`);
  }
  await consultar("UPDATE candidaturas SET status = 'aprovada' WHERE id = ?", [id]);
  if (vaga.aprovadas + 1 >= vaga.quantidade) {
    await consultar("UPDATE candidaturas SET status = 'recusada' WHERE vaga_id = ? AND status = 'ativa'", [candidatura.vaga_id]);
  }
  res.json(await buscarCandidatura(id));
});

// ativa -> cancelada
rotasCandidaturas.put('/candidaturas/:id/cancelamento', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  const candidatura = await buscarCandidatura(id);
  if (!candidatura) {
    return responderErro(res, 404, 'Candidatura não encontrada.');
  }
  if (candidatura.status === 'aprovada') {
    return responderErro(res, 409, 'Uma candidatura aprovada não pode ser cancelada.');
  }
  if (candidatura.status !== 'ativa') {
    return responderErro(res, 409, `Só uma candidatura ativa pode ser cancelada. Esta candidatura está ${candidatura.status}.`);
  }
  await consultar("UPDATE candidaturas SET status = 'cancelada' WHERE id = ?", [id]);
  res.json(await buscarCandidatura(id));
});

rotasCandidaturas.delete('/candidaturas/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  const candidatura = await buscarCandidatura(id);
  if (!candidatura) {
    return responderErro(res, 404, 'Candidatura não encontrada.');
  }
  if (candidatura.status === 'ativa') {
    return responderErro(res, 409, 'Esta candidatura está ativa. Cancele a candidatura antes de excluir.');
  }
  if (candidatura.status === 'aprovada') {
    return responderErro(res, 409, 'Uma candidatura aprovada não pode ser excluída.');
  }
  await consultar('DELETE FROM candidaturas WHERE id = ?', [id]);
  res.status(204).end();
});
