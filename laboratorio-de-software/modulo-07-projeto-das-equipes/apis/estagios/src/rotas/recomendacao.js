// Vagas recomendadas para um aluno.
//
// ATENÇÃO: isto é um RANKING POR REGRAS, e não aprendizado de máquina. Nada é treinado nem "aprendido":
// a API só compara a lista de habilidades do aluno com a de cada vaga e conta quantas coincidem.
//
// Regras:
//   - As habilidades são textos separados por vírgula, comparados sem diferença de maiúsculas e sem espaços nas pontas.
//   - Pontuação da vaga = porcentagem das habilidades DA VAGA que o aluno tem (arredondada para inteiro).
//   - Só entram vagas abertas, nas quais o aluno ainda não tem candidatura ativa nem aprovada, e com pontuação maior que zero.
//   - Ordem: maior pontuação primeiro; empate pelo menor id da vaga. No máximo 5 vagas.

import { Router } from 'express';
import { consultar } from '../banco.js';
import { responderErro, lerId } from '../respostas.js';

export const rotasRecomendacao = Router();

const MAXIMO = 5;

function separar(texto) {
  return String(texto)
    .split(',')
    .map((parte) => parte.trim().toLowerCase())
    .filter((parte) => parte !== '');
}

rotasRecomendacao.get('/alunos/:id/vagas-recomendadas', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  const [aluno] = await consultar('SELECT id, habilidades FROM alunos WHERE id = ?', [id]);
  if (!aluno) {
    return responderErro(res, 404, 'Aluno não encontrado.');
  }
  const doAluno = new Set(separar(aluno.habilidades));

  const vagas = await consultar(
    `SELECT v.id, v.titulo, v.habilidades, e.nome AS empresa_nome
     FROM vagas v
     JOIN empresas e ON e.id = v.empresa_id
     WHERE (SELECT COUNT(*) FROM candidaturas c WHERE c.vaga_id = v.id AND c.status = 'aprovada') < v.quantidade
       AND NOT EXISTS (SELECT 1 FROM candidaturas c WHERE c.vaga_id = v.id AND c.aluno_id = ? AND c.status IN ('ativa', 'aprovada'))
     ORDER BY v.id`,
    [id],
  );

  const ranking = [];
  for (const vaga of vagas) {
    const exigidas = separar(vaga.habilidades);
    const emComum = exigidas.filter((habilidade) => doAluno.has(habilidade));
    if (emComum.length === 0) continue;
    ranking.push({
      vaga_id: vaga.id,
      titulo: vaga.titulo,
      empresa_nome: vaga.empresa_nome,
      habilidades_em_comum: emComum,
      pontuacao: Math.round((emComum.length / exigidas.length) * 100),
    });
  }
  // A ordenação do JavaScript é estável: em caso de empate, fica a ordem por id da consulta.
  ranking.sort((a, b) => b.pontuacao - a.pontuacao);
  res.json(ranking.slice(0, MAXIMO));
});
