// Rotas dos empréstimos.
//
// Situações (status) e mudanças permitidas:
//   agendado   --PUT /emprestimos/:id/retirada-->  emprestado
//   emprestado --PUT /emprestimos/:id/devolucao--> devolvido
// Um empréstimo devolvido não muda mais.
// "atrasado" não é um status: é um empréstimo "emprestado" com a
// data de devolução prevista antes de hoje.

import { Router } from 'express';
import { consultar } from '../banco.js';
import { responderErro, responderInvalido, juntarErros, lerId } from '../respostas.js';
import { idObrigatorio, dataValida } from '../validacao.js';

export const rotasEmprestimos = Router();

const SELECT_EMPRESTIMOS = `
  SELECT m.id, m.status,
         (m.status = 'emprestado' AND m.data_devolucao_prevista < CURDATE()) AS atrasado,
         m.aluno_id, a.nome AS aluno_nome,
         m.livro_id, l.titulo AS livro_titulo,
         m.funcionario_id, f.nome AS funcionario_nome,
         m.data_retirada_prevista, m.data_emprestimo,
         m.data_devolucao_prevista, m.data_devolucao
  FROM emprestimos m
  JOIN alunos a ON a.id = m.aluno_id
  JOIN livros l ON l.id = m.livro_id
  JOIN funcionarios f ON f.id = m.funcionario_id`;

// O banco devolve 0 ou 1; a resposta usa true ou false.
function comAtrasado(emprestimo) {
  return { ...emprestimo, atrasado: emprestimo.atrasado === 1 };
}

async function buscarEmprestimo(id) {
  const [emprestimo] = await consultar(`${SELECT_EMPRESTIMOS} WHERE m.id = ?`, [id]);
  return emprestimo ? comAtrasado(emprestimo) : undefined;
}

// Hoje e hoje + 7 dias, segundo o relógio do banco.
async function datasDeHoje() {
  const [linha] = await consultar(
    'SELECT CURDATE() AS hoje, DATE_ADD(CURDATE(), INTERVAL 7 DAY) AS daquiSeteDias',
  );
  return linha;
}

// Quantos exemplares do livro estão livres, sem contar o empréstimo "idIgnorado".
async function exemplaresLivres(livroId, idIgnorado) {
  const [linha] = await consultar(
    `SELECT l.quantidade - (
       SELECT COUNT(*) FROM emprestimos m
       WHERE m.livro_id = l.id AND m.status IN ('agendado', 'emprestado') AND m.id <> ?
     ) AS livres
     FROM livros l WHERE l.id = ?`,
    [idIgnorado, livroId],
  );
  return Number(linha.livres);
}

// Confere se o aluno e o livro existem. Devolve a mensagem de erro, ou null.
async function conferirAlunoELivro(alunoId, livroId) {
  const [aluno] = await consultar('SELECT id FROM alunos WHERE id = ?', [alunoId]);
  if (!aluno) {
    return 'O aluno informado não existe.';
  }
  const [livro] = await consultar('SELECT id FROM livros WHERE id = ?', [livroId]);
  if (!livro) {
    return 'O livro informado não existe.';
  }
  return null;
}

// Data opcional: se veio, precisa ser válida.
function dataOpcional(valor, rotulo, genero) {
  if (valor === undefined || valor === null || valor === '') {
    return null;
  }
  return dataValida(valor, rotulo, genero);
}

const STATUS_DO_FILTRO = ['agendado', 'emprestado', 'devolvido', 'atrasado'];

rotasEmprestimos.get('/emprestimos', async (req, res) => {
  const status = req.query.status || '';
  const busca = (req.query.busca || '').trim();
  if (status !== '' && !STATUS_DO_FILTRO.includes(status)) {
    return responderErro(res, 400, 'Status inválido. Use agendado, emprestado, devolvido ou atrasado.');
  }

  let sql = `${SELECT_EMPRESTIMOS} WHERE (a.nome LIKE ? OR l.titulo LIKE ?)`;
  const valores = [`%${busca}%`, `%${busca}%`];
  if (status === 'atrasado') {
    sql += " AND m.status = 'emprestado' AND m.data_devolucao_prevista < CURDATE()";
  } else if (status !== '') {
    sql += ' AND m.status = ?';
    valores.push(status);
  }
  sql += ' ORDER BY m.id';

  const emprestimos = await consultar(sql, valores);
  res.json(emprestimos.map(comAtrasado));
});

rotasEmprestimos.get('/emprestimos/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  const emprestimo = await buscarEmprestimo(id);
  if (!emprestimo) {
    return responderErro(res, 404, 'Empréstimo não encontrado.');
  }
  res.json(emprestimo);
});

// Cadastrar: já emprestado (o aluno leva o livro agora) ou agendado (para retirar depois).
rotasEmprestimos.post('/emprestimos', async (req, res) => {
  const corpo = req.body || {};
  let erroStatus = null;
  if (corpo.status === undefined || corpo.status === null || corpo.status === '') {
    erroStatus = 'O status é obrigatório: agendado ou emprestado.';
  } else if (corpo.status !== 'agendado' && corpo.status !== 'emprestado') {
    erroStatus = 'O status de um novo empréstimo deve ser agendado ou emprestado.';
  }
  const erros = juntarErros(
    idObrigatorio(corpo.aluno_id, 'O aluno', 'o'),
    idObrigatorio(corpo.livro_id, 'O livro', 'o'),
    erroStatus,
    corpo.status === 'agendado'
      ? dataValida(corpo.data_retirada_prevista, 'A data de retirada prevista', 'a')
      : null,
    corpo.status === 'emprestado'
      ? dataOpcional(corpo.data_devolucao_prevista, 'A data de devolução prevista', 'a')
      : null,
  );
  if (erros.length > 0) {
    return responderInvalido(res, erros);
  }

  const { hoje, daquiSeteDias } = await datasDeHoje();
  if (corpo.status === 'agendado' && corpo.data_retirada_prevista < hoje) {
    return responderInvalido(res, ['A data de retirada prevista não pode ser antes de hoje.']);
  }
  if (corpo.status === 'emprestado' && corpo.data_devolucao_prevista && corpo.data_devolucao_prevista < hoje) {
    return responderInvalido(res, ['A data de devolução prevista não pode ser antes de hoje.']);
  }

  const naoExiste = await conferirAlunoELivro(corpo.aluno_id, corpo.livro_id);
  if (naoExiste) {
    return responderErro(res, 400, naoExiste);
  }
  if ((await exemplaresLivres(corpo.livro_id, 0)) < 1) {
    return responderErro(res, 409, 'Não há exemplar disponível deste livro.');
  }

  let resultado;
  if (corpo.status === 'agendado') {
    resultado = await consultar(
      `INSERT INTO emprestimos (aluno_id, livro_id, funcionario_id, status, data_retirada_prevista)
       VALUES (?, ?, ?, 'agendado', ?)`,
      [corpo.aluno_id, corpo.livro_id, req.funcionario.id, corpo.data_retirada_prevista],
    );
  } else {
    resultado = await consultar(
      `INSERT INTO emprestimos (aluno_id, livro_id, funcionario_id, status, data_emprestimo, data_devolucao_prevista)
       VALUES (?, ?, ?, 'emprestado', ?, ?)`,
      [corpo.aluno_id, corpo.livro_id, req.funcionario.id, hoje, corpo.data_devolucao_prevista || daquiSeteDias],
    );
  }
  res.status(201).json(await buscarEmprestimo(resultado.insertId));
});

// Alterar os dados. O status não muda por aqui (veja /retirada e /devolucao).
rotasEmprestimos.put('/emprestimos/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  const atual = await buscarEmprestimo(id);
  if (!atual) {
    return responderErro(res, 404, 'Empréstimo não encontrado.');
  }
  if (atual.status === 'devolvido') {
    return responderErro(res, 409, 'Este empréstimo já foi devolvido e não pode ser alterado.');
  }
  const corpo = req.body || {};
  if (corpo.status !== undefined && corpo.status !== atual.status) {
    return responderErro(
      res,
      409,
      'O status não muda por esta rota. Use PUT /api/emprestimos/:id/retirada ou PUT /api/emprestimos/:id/devolucao.',
    );
  }
  const { hoje } = await datasDeHoje();

  if (atual.status === 'agendado') {
    const erros = juntarErros(
      idObrigatorio(corpo.aluno_id, 'O aluno', 'o'),
      idObrigatorio(corpo.livro_id, 'O livro', 'o'),
      dataValida(corpo.data_retirada_prevista, 'A data de retirada prevista', 'a'),
    );
    if (erros.length > 0) {
      return responderInvalido(res, erros);
    }
    if (corpo.data_retirada_prevista < hoje) {
      return responderInvalido(res, ['A data de retirada prevista não pode ser antes de hoje.']);
    }
    const naoExiste = await conferirAlunoELivro(corpo.aluno_id, corpo.livro_id);
    if (naoExiste) {
      return responderErro(res, 400, naoExiste);
    }
    if (corpo.livro_id !== atual.livro_id && (await exemplaresLivres(corpo.livro_id, id)) < 1) {
      return responderErro(res, 409, 'Não há exemplar disponível deste livro.');
    }
    await consultar(
      'UPDATE emprestimos SET aluno_id = ?, livro_id = ?, data_retirada_prevista = ? WHERE id = ?',
      [corpo.aluno_id, corpo.livro_id, corpo.data_retirada_prevista, id],
    );
    return res.json(await buscarEmprestimo(id));
  }

  // status emprestado: só a data de devolução prevista pode mudar.
  const trocouAluno = corpo.aluno_id !== undefined && corpo.aluno_id !== atual.aluno_id;
  const trocouLivro = corpo.livro_id !== undefined && corpo.livro_id !== atual.livro_id;
  if (trocouAluno || trocouLivro) {
    return responderErro(
      res,
      409,
      'Depois da retirada não é possível trocar o aluno nem o livro. Só a data de devolução prevista pode mudar.',
    );
  }
  const erros = juntarErros(dataValida(corpo.data_devolucao_prevista, 'A data de devolução prevista', 'a'));
  if (erros.length > 0) {
    return responderInvalido(res, erros);
  }
  if (corpo.data_devolucao_prevista < hoje) {
    return responderInvalido(res, ['A data de devolução prevista não pode ser antes de hoje.']);
  }
  await consultar('UPDATE emprestimos SET data_devolucao_prevista = ? WHERE id = ?', [
    corpo.data_devolucao_prevista,
    id,
  ]);
  res.json(await buscarEmprestimo(id));
});

// agendado -> emprestado: o aluno veio buscar o livro.
rotasEmprestimos.put('/emprestimos/:id/retirada', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  const atual = await buscarEmprestimo(id);
  if (!atual) {
    return responderErro(res, 404, 'Empréstimo não encontrado.');
  }
  if (atual.status === 'emprestado') {
    return responderErro(res, 409, 'Este livro já foi retirado.');
  }
  if (atual.status === 'devolvido') {
    return responderErro(res, 409, 'Este empréstimo já foi devolvido.');
  }
  const corpo = req.body || {};
  const erros = juntarErros(dataOpcional(corpo.data_devolucao_prevista, 'A data de devolução prevista', 'a'));
  if (erros.length > 0) {
    return responderInvalido(res, erros);
  }
  const { hoje, daquiSeteDias } = await datasDeHoje();
  if (corpo.data_devolucao_prevista && corpo.data_devolucao_prevista < hoje) {
    return responderInvalido(res, ['A data de devolução prevista não pode ser antes de hoje.']);
  }
  await consultar(
    `UPDATE emprestimos SET status = 'emprestado', data_emprestimo = ?, data_devolucao_prevista = ? WHERE id = ?`,
    [hoje, corpo.data_devolucao_prevista || daquiSeteDias, id],
  );
  res.json(await buscarEmprestimo(id));
});

// emprestado -> devolvido: o livro voltou para a biblioteca.
rotasEmprestimos.put('/emprestimos/:id/devolucao', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  const atual = await buscarEmprestimo(id);
  if (!atual) {
    return responderErro(res, 404, 'Empréstimo não encontrado.');
  }
  if (atual.status === 'agendado') {
    return responderErro(res, 409, 'Este livro ainda não foi retirado. Registre a retirada antes da devolução.');
  }
  if (atual.status === 'devolvido') {
    return responderErro(res, 409, 'Este empréstimo já foi devolvido.');
  }
  await consultar(`UPDATE emprestimos SET status = 'devolvido', data_devolucao = CURDATE() WHERE id = ?`, [id]);
  res.json(await buscarEmprestimo(id));
});

// Excluir: cancela um agendamento ou apaga um empréstimo já devolvido.
rotasEmprestimos.delete('/emprestimos/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  const atual = await buscarEmprestimo(id);
  if (!atual) {
    return responderErro(res, 404, 'Empréstimo não encontrado.');
  }
  if (atual.status === 'emprestado') {
    return responderErro(res, 409, 'Este livro está com o aluno. Registre a devolução antes de excluir.');
  }
  await consultar('DELETE FROM emprestimos WHERE id = ?', [id]);
  res.status(204).end();
});
