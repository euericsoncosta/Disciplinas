// GET /api/resumo: os números do painel inicial.

import { Router } from 'express';
import { consultar } from '../banco.js';

export const rotasResumo = Router();

rotasResumo.get('/resumo', async (req, res) => {
  const [linha] = await consultar(`
    SELECT
      (SELECT COUNT(*) FROM alunos) AS alunos,
      (SELECT COUNT(*) FROM disciplinas) AS disciplinas,
      (SELECT COUNT(*) FROM avaliacoes) AS avaliacoes,
      (SELECT COUNT(*) FROM notas) AS notas,
      (SELECT COUNT(*) FROM disciplinas d WHERE (SELECT COALESCE(SUM(a.peso), 0) FROM avaliacoes a WHERE a.disciplina_id = d.id) <> 100) AS pesos_incompletos,
      (SELECT COUNT(*) FROM alunos a WHERE NOT EXISTS (SELECT 1 FROM notas n WHERE n.aluno_id = a.id)) AS sem_nota`);

  // Alguns totais chegam do banco como texto; Number() deixa todos como número.
  res.json({
    alunos: Number(linha.alunos),
    disciplinas: Number(linha.disciplinas),
    avaliacoes: Number(linha.avaliacoes),
    notas: Number(linha.notas),
    pesos_incompletos: Number(linha.pesos_incompletos),
    sem_nota: Number(linha.sem_nota),
  });
});
