// GET /api/perfil: dados do funcionário que está logado.

import { Router } from 'express';

export const rotasPerfil = Router();

rotasPerfil.get('/perfil', (req, res) => {
  res.json(req.funcionario);
});
