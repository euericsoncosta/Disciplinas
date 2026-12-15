// GET /api: diz qual API está respondendo nesta porta. Não precisa de token.
// Serve para descobrir se a API ligada é a certa (veja "Problemas comuns" no README).

import { Router } from 'express';
import { config } from '../config.js';

export const rotasIdentidade = Router();

rotasIdentidade.get('/', (req, res) => {
  res.json({ api: 'reserva-de-laboratorios', titulo: 'Reserva de Laboratórios', porta: config.porta });
});
