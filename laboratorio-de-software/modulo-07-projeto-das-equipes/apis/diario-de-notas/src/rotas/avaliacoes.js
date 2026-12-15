// Rotas das avaliações de cada disciplina (provas, trabalhos...), cada uma com o seu PESO.
//
// Regra: a soma dos pesos das avaliações de uma disciplina não pode passar de 100.
//   - Enquanto a soma for menor que 100, a disciplina está com os "pesos incompletos" e não tem média (veja o boletim).
//   - Quando a soma chega a exatamente 100, a média ponderada passa a valer.
// A disciplina de uma avaliação não muda: o PUT troca só o nome e o peso.
// Uma avaliação que já tem notas lançadas não pode ser excluída.

import { Router } from 'express';
import { consultar } from '../banco.js';
import { responderErro, responderInvalido, juntarErros, lerId } from '../respostas.js';
import { idObrigatorio, textoObrigatorio, inteiroEntre, limpar } from '../validacao.js';

export const rotasAvaliacoes = Router();

const SELECT_AVALIACOES = `
  SELECT a.id, a.disciplina_id, d.nome AS disciplina_nome, a.nome, a.peso
  FROM avaliacoes a
  JOIN disciplinas d ON d.id = a.disciplina_id`;

async function buscarAvaliacao(id) {
  const [avaliacao] = await consultar(`${SELECT_AVALIACOES} WHERE a.id = ?`, [id]);
  return avaliacao;
}

// A soma dos pesos já usados pela disciplina, sem contar a avaliação "idIgnorado" (0 quando é uma nova).
async function somaDosPesos(disciplinaId, idIgnorado) {
  const [linha] = await consultar(
    'SELECT COALESCE(SUM(peso), 0) AS soma FROM avaliacoes WHERE disciplina_id = ? AND id <> ?',
    [disciplinaId, idIgnorado],
  );
  return Number(linha.soma);
}

function recusaDeSoma(disciplinaNome, jaUsado, peso) {
  if (jaUsado + peso > 100) {
    return `A soma dos pesos da disciplina "${disciplinaNome}" não pode passar de 100 (já são ${jaUsado} e esta avaliação tem peso ${peso}).`;
  }
  return null;
}

// Filtro opcional da listagem: ?disciplina_id=
rotasAvaliacoes.get('/avaliacoes', async (req, res) => {
  const { disciplina_id: disciplinaId } = req.query;
  if (disciplinaId !== undefined) {
    if (!/^[1-9]\d*$/.test(disciplinaId)) {
      return responderErro(res, 400, 'O filtro disciplina_id deve ser um número inteiro maior que zero.');
    }
    return res.json(await consultar(`${SELECT_AVALIACOES} WHERE a.disciplina_id = ? ORDER BY a.id`, [Number(disciplinaId)]));
  }
  res.json(await consultar(`${SELECT_AVALIACOES} ORDER BY a.id`));
});

rotasAvaliacoes.get('/avaliacoes/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  const avaliacao = await buscarAvaliacao(id);
  if (!avaliacao) {
    return responderErro(res, 404, 'Avaliação não encontrada.');
  }
  res.json(avaliacao);
});

rotasAvaliacoes.post('/avaliacoes', async (req, res) => {
  const corpo = req.body || {};
  const erros = juntarErros(
    idObrigatorio(corpo.disciplina_id, 'A disciplina', 'a'),
    textoObrigatorio(corpo.nome, 'O nome', 'o', 60),
    inteiroEntre(corpo.peso, 'O peso', 'o', 1, 100),
  );
  if (erros.length > 0) {
    return responderInvalido(res, erros);
  }
  const [disciplina] = await consultar('SELECT id, nome FROM disciplinas WHERE id = ?', [corpo.disciplina_id]);
  if (!disciplina) {
    return responderErro(res, 400, 'A disciplina informada não existe.');
  }
  const recusa = recusaDeSoma(disciplina.nome, await somaDosPesos(disciplina.id, 0), corpo.peso);
  if (recusa) {
    return responderErro(res, 409, recusa);
  }
  const resultado = await consultar(
    'INSERT INTO avaliacoes (disciplina_id, nome, peso) VALUES (?, ?, ?)',
    [disciplina.id, limpar(corpo.nome), corpo.peso],
  );
  res.status(201).json(await buscarAvaliacao(resultado.insertId));
});

rotasAvaliacoes.put('/avaliacoes/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  const atual = await buscarAvaliacao(id);
  if (!atual) {
    return responderErro(res, 404, 'Avaliação não encontrada.');
  }
  const corpo = req.body || {};
  const erros = juntarErros(
    textoObrigatorio(corpo.nome, 'O nome', 'o', 60),
    inteiroEntre(corpo.peso, 'O peso', 'o', 1, 100),
  );
  if (erros.length > 0) {
    return responderInvalido(res, erros);
  }
  // A própria avaliação não conta na soma (idIgnorado): trocar 30 por 40 só importa pelo que sobra.
  const recusa = recusaDeSoma(atual.disciplina_nome, await somaDosPesos(atual.disciplina_id, id), corpo.peso);
  if (recusa) {
    return responderErro(res, 409, recusa);
  }
  await consultar('UPDATE avaliacoes SET nome = ?, peso = ? WHERE id = ?', [limpar(corpo.nome), corpo.peso, id]);
  res.json(await buscarAvaliacao(id));
});

rotasAvaliacoes.delete('/avaliacoes/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  const avaliacao = await buscarAvaliacao(id);
  if (!avaliacao) {
    return responderErro(res, 404, 'Avaliação não encontrada.');
  }
  const [{ total }] = await consultar('SELECT COUNT(*) AS total FROM notas WHERE avaliacao_id = ?', [id]);
  if (total > 0) {
    return responderErro(res, 409, 'Esta avaliação tem notas lançadas e não pode ser excluída.');
  }
  await consultar('DELETE FROM avaliacoes WHERE id = ?', [id]);
  res.status(204).end();
});
