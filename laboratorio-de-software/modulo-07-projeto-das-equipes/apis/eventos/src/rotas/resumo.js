// GET /api/resumo: os números do painel inicial.

import { Router } from 'express';
import { consultar } from '../banco.js';

export const rotasResumo = Router();

rotasResumo.get('/resumo', async (req, res) => {
  const [linha] = await consultar(`
    SELECT
      (SELECT COUNT(*) FROM eventos) AS eventos,
      (SELECT COUNT(*) FROM participantes) AS participantes,
      (SELECT COUNT(*) FROM inscricoes WHERE status = 'confirmada') AS confirmadas,
      (SELECT COUNT(*) FROM inscricoes WHERE status = 'espera') AS na_espera,
      (SELECT COUNT(*) FROM inscricoes WHERE status = 'cancelada') AS canceladas,
      (SELECT COUNT(*) FROM eventos e WHERE (SELECT COUNT(*) FROM inscricoes i WHERE i.evento_id = e.id AND i.status = 'confirmada') >= e.vagas) AS lotados`);

  // Alguns totais chegam do banco como texto; Number() deixa todos como número.
  res.json({
    eventos: Number(linha.eventos),
    participantes: Number(linha.participantes),
    confirmadas: Number(linha.confirmadas),
    na_espera: Number(linha.na_espera),
    canceladas: Number(linha.canceladas),
    lotados: Number(linha.lotados),
  });
});
