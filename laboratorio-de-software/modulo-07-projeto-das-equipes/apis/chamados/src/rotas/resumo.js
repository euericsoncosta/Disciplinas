// GET /api/resumo: os números do painel inicial.

import { Router } from 'express';
import { consultar } from '../banco.js';

export const rotasResumo = Router();

rotasResumo.get('/resumo', async (req, res) => {
  const [linha] = await consultar(`
    SELECT
      (SELECT COUNT(*) FROM solicitantes) AS solicitantes,
      (SELECT COUNT(*) FROM categorias) AS categorias,
      (SELECT COUNT(*) FROM chamados WHERE status = 'aberto') AS abertos,
      (SELECT COUNT(*) FROM chamados WHERE status = 'em_atendimento') AS em_atendimento,
      (SELECT COUNT(*) FROM chamados WHERE status = 'resolvido') AS resolvidos,
      (SELECT COUNT(*) FROM chamados WHERE prioridade = 'alta' AND status <> 'resolvido') AS urgentes`);

  // Alguns totais chegam do banco como texto; Number() deixa todos como número.
  res.json({
    solicitantes: Number(linha.solicitantes),
    categorias: Number(linha.categorias),
    abertos: Number(linha.abertos),
    em_atendimento: Number(linha.em_atendimento),
    resolvidos: Number(linha.resolvidos),
    urgentes: Number(linha.urgentes),
  });
});
