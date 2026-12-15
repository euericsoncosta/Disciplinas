// Boletim de um aluno: a média ponderada e a situação em cada disciplina.
//
// Para cada disciplina que tem avaliações:
//   1. Se a soma dos pesos NÃO é 100                      --> situacao "pesos_incompletos", media nula.
//   2. Senão, se falta nota em alguma avaliação            --> situacao "em_andamento", media nula.
//   3. Senão, media = soma(nota x peso) / 100, ARREDONDADA para uma casa decimal (meio para cima), e a situação vem da faixa:
//        media >= 7,0           --> "aprovado"
//        5,0 <= media < 7,0     --> "recuperacao"
//        media < 5,0            --> "reprovado"
//      A faixa é conferida sobre a média JÁ arredondada (6,95 vira 7,0 e aprova).
//
// A conta é feita em décimos INTEIROS (7,5 vira 75), para não haver erro de ponto flutuante nas fronteiras.

import { Router } from 'express';
import { consultar } from '../banco.js';
import { responderErro, lerId } from '../respostas.js';

export const rotasBoletim = Router();

// media em décimos (inteiro); devolve a situação da faixa.
export function situacaoDaMedia(mediaEmDecimos) {
  if (mediaEmDecimos >= 70) return 'aprovado';
  if (mediaEmDecimos >= 50) return 'recuperacao';
  return 'reprovado';
}

// Média ponderada, em décimos, arredondada com "meio para cima": Math.floor((soma + 50) / 100).
export function arredondarMedia(somaNotaVezesPeso) {
  return Math.floor((somaNotaVezesPeso + 50) / 100);
}

rotasBoletim.get('/alunos/:id/boletim', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  const [aluno] = await consultar('SELECT id, nome FROM alunos WHERE id = ?', [id]);
  if (!aluno) {
    return responderErro(res, 404, 'Aluno não encontrado.');
  }
  const linhas = await consultar(
    `SELECT d.id AS disciplina_id, d.nome AS disciplina_nome,
            av.id AS avaliacao_id, av.nome AS avaliacao_nome, av.peso,
            n.valor
     FROM disciplinas d
     JOIN avaliacoes av ON av.disciplina_id = d.id
     LEFT JOIN notas n ON n.avaliacao_id = av.id AND n.aluno_id = ?
     ORDER BY d.id, av.id`,
    [id],
  );

  const disciplinas = new Map();
  for (const linha of linhas) {
    if (!disciplinas.has(linha.disciplina_id)) {
      disciplinas.set(linha.disciplina_id, { disciplina_id: linha.disciplina_id, disciplina_nome: linha.disciplina_nome, avaliacoes: [] });
    }
    disciplinas.get(linha.disciplina_id).avaliacoes.push({
      avaliacao_id: linha.avaliacao_id,
      nome: linha.avaliacao_nome,
      peso: linha.peso,
      nota: linha.valor === null ? null : Number(linha.valor),
    });
  }

  const boletim = [];
  for (const disciplina of disciplinas.values()) {
    const somaPesos = disciplina.avaliacoes.reduce((total, a) => total + a.peso, 0);
    let media = null;
    let situacao;
    if (somaPesos !== 100) {
      situacao = 'pesos_incompletos';
    } else if (disciplina.avaliacoes.some((a) => a.nota === null)) {
      situacao = 'em_andamento';
    } else {
      // soma de (nota em décimos x peso): 8,5 e peso 30 contam 85 x 30.
      const somaNotaVezesPeso = disciplina.avaliacoes.reduce((total, a) => total + Math.round(a.nota * 10) * a.peso, 0);
      const decimos = arredondarMedia(somaNotaVezesPeso);
      media = decimos / 10;
      situacao = situacaoDaMedia(decimos);
    }
    boletim.push({ ...disciplina, soma_pesos: somaPesos, media, situacao });
  }
  res.json({ aluno_id: aluno.id, aluno_nome: aluno.nome, disciplinas: boletim });
});
