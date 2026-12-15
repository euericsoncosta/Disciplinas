// GET /api/resumo: os números do painel inicial.

import { Router } from 'express';
import { consultar } from '../banco.js';

export const rotasResumo = Router();

rotasResumo.get('/resumo', async (req, res) => {
  const [linha] = await consultar(`
    SELECT
      (SELECT COUNT(*) FROM alunos) AS alunos,
      (SELECT COUNT(*) FROM empresas) AS empresas,
      (SELECT COUNT(*) FROM vagas v WHERE (SELECT COUNT(*) FROM candidaturas c WHERE c.vaga_id = v.id AND c.status = 'aprovada') < v.quantidade) AS vagas_abertas,
      (SELECT COUNT(*) FROM vagas v WHERE (SELECT COUNT(*) FROM candidaturas c WHERE c.vaga_id = v.id AND c.status = 'aprovada') >= v.quantidade) AS vagas_preenchidas,
      (SELECT COUNT(*) FROM candidaturas WHERE status = 'ativa') AS ativas,
      (SELECT COUNT(*) FROM candidaturas WHERE status = 'aprovada') AS aprovadas`);

  // Alguns totais chegam do banco como texto; Number() deixa todos como número.
  res.json({
    alunos: Number(linha.alunos),
    empresas: Number(linha.empresas),
    vagas_abertas: Number(linha.vagas_abertas),
    vagas_preenchidas: Number(linha.vagas_preenchidas),
    ativas: Number(linha.ativas),
    aprovadas: Number(linha.aprovadas),
  });
});
