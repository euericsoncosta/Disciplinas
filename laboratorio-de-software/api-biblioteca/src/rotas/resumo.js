// GET /api/resumo: os números do painel inicial.

import { Router } from 'express';
import { consultar } from '../banco.js';

export const rotasResumo = Router();

rotasResumo.get('/resumo', async (req, res) => {
  const [linha] = await consultar(`
    SELECT
      (SELECT COUNT(*) FROM alunos) AS alunos,
      (SELECT COUNT(*) FROM funcionarios) AS funcionarios,
      (SELECT COUNT(*) FROM editoras) AS editoras,
      (SELECT COUNT(*) FROM livros) AS livros,
      (SELECT COALESCE(SUM(quantidade), 0) FROM livros) AS exemplares,
      (SELECT COUNT(*) FROM emprestimos WHERE status = 'agendado') AS agendados,
      (SELECT COUNT(*) FROM emprestimos WHERE status = 'emprestado') AS emprestados,
      (SELECT COUNT(*) FROM emprestimos
        WHERE status = 'emprestado' AND data_devolucao_prevista < CURDATE()) AS atrasados,
      (SELECT COUNT(*) FROM emprestimos WHERE status = 'devolvido') AS devolvidos`);

  // Alguns totais chegam do banco como texto; Number() deixa todos como número.
  const exemplares = Number(linha.exemplares);
  const agendados = Number(linha.agendados);
  const emprestados = Number(linha.emprestados);
  res.json({
    alunos: Number(linha.alunos),
    funcionarios: Number(linha.funcionarios),
    editoras: Number(linha.editoras),
    livros: Number(linha.livros),
    exemplares,
    disponiveis: exemplares - agendados - emprestados,
    agendados,
    emprestados,
    atrasados: Number(linha.atrasados),
    devolvidos: Number(linha.devolvidos),
  });
});
