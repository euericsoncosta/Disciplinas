// GET /api/resumo: os números do painel inicial.

import { Router } from 'express';
import { consultar } from '../banco.js';

export const rotasResumo = Router();

rotasResumo.get('/resumo', async (req, res) => {
  const [linha] = await consultar(`
    SELECT
      (SELECT COUNT(*) FROM laboratorios) AS laboratorios,
      (SELECT COUNT(*) FROM turmas) AS turmas,
      (SELECT COUNT(*) FROM reservas WHERE status = 'reservada' AND data >= CURDATE()) AS ativas,
      (SELECT COUNT(*) FROM reservas WHERE status = 'reservada' AND data = CURDATE()) AS hoje,
      (SELECT COUNT(*) FROM reservas WHERE status = 'reservada' AND data > CURDATE() AND data <= DATE_ADD(CURDATE(), INTERVAL 7 DAY)) AS proximos_7_dias,
      (SELECT COUNT(*) FROM reservas WHERE status = 'cancelada') AS canceladas`);

  // Alguns totais chegam do banco como texto; Number() deixa todos como número.
  res.json({
    laboratorios: Number(linha.laboratorios),
    turmas: Number(linha.turmas),
    ativas: Number(linha.ativas),
    hoje: Number(linha.hoje),
    proximos_7_dias: Number(linha.proximos_7_dias),
    canceladas: Number(linha.canceladas),
  });
});
