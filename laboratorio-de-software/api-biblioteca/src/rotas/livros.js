// Rotas dos livros.
// "disponiveis" = quantidade - (empréstimos agendados + emprestados deste livro).

import { Router } from 'express';
import { consultar } from '../banco.js';
import { responderErro, responderInvalido, juntarErros, lerId } from '../respostas.js';
import { textoObrigatorio, inteiroEntre, idObrigatorio, limpar } from '../validacao.js';

export const rotasLivros = Router();

const SELECT_LIVROS = `
  SELECT l.id, l.titulo, l.autor, l.isbn, l.ano, l.quantidade,
         l.editora_id, e.nome AS editora_nome,
         l.quantidade - (
           SELECT COUNT(*) FROM emprestimos m
           WHERE m.livro_id = l.id AND m.status IN ('agendado', 'emprestado')
         ) AS disponiveis
  FROM livros l
  JOIN editoras e ON e.id = l.editora_id`;

function validarLivro(corpo) {
  const anoAtual = new Date().getFullYear();
  return juntarErros(
    textoObrigatorio(corpo.titulo, 'O título', 'o', 150),
    textoObrigatorio(corpo.autor, 'O autor', 'o', 100),
    textoObrigatorio(corpo.isbn, 'O ISBN', 'o', 20),
    inteiroEntre(corpo.ano, 'O ano', 'o', 1450, anoAtual),
    inteiroEntre(corpo.quantidade, 'A quantidade', 'a', 0, 999),
    idObrigatorio(corpo.editora_id, 'A editora', 'a'),
  );
}

async function buscarLivro(id) {
  const [livro] = await consultar(`${SELECT_LIVROS} WHERE l.id = ?`, [id]);
  return livro;
}

// Confere o que depende do banco: ISBN repetido e editora existente.
async function conferirLivro(corpo, idAtual) {
  const [mesmoIsbn] = await consultar('SELECT id FROM livros WHERE isbn = ? AND id <> ?', [limpar(corpo.isbn), idAtual]);
  if (mesmoIsbn) {
    return { status: 409, mensagem: 'Já existe um livro com este ISBN.' };
  }
  const [editora] = await consultar('SELECT id FROM editoras WHERE id = ?', [corpo.editora_id]);
  if (!editora) {
    return { status: 400, mensagem: 'A editora informada não existe.' };
  }
  return null;
}

rotasLivros.get('/livros', async (req, res) => {
  const busca = limpar(req.query.busca || '');
  const livros = await consultar(
    `${SELECT_LIVROS} WHERE l.titulo LIKE ? OR l.autor LIKE ? OR l.isbn LIKE ? ORDER BY l.titulo`,
    [`%${busca}%`, `%${busca}%`, `%${busca}%`],
  );
  res.json(livros);
});

rotasLivros.get('/livros/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  const livro = await buscarLivro(id);
  if (!livro) {
    return responderErro(res, 404, 'Livro não encontrado.');
  }
  res.json(livro);
});

rotasLivros.post('/livros', async (req, res) => {
  const corpo = req.body || {};
  const erros = validarLivro(corpo);
  if (erros.length > 0) {
    return responderInvalido(res, erros);
  }
  const problema = await conferirLivro(corpo, 0);
  if (problema) {
    return responderErro(res, problema.status, problema.mensagem);
  }
  const resultado = await consultar(
    'INSERT INTO livros (titulo, autor, isbn, ano, quantidade, editora_id) VALUES (?, ?, ?, ?, ?, ?)',
    [limpar(corpo.titulo), limpar(corpo.autor), limpar(corpo.isbn), corpo.ano, corpo.quantidade, corpo.editora_id],
  );
  res.status(201).json(await buscarLivro(resultado.insertId));
});

rotasLivros.put('/livros/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  const atual = await buscarLivro(id);
  if (!atual) {
    return responderErro(res, 404, 'Livro não encontrado.');
  }
  const corpo = req.body || {};
  const erros = validarLivro(corpo);
  if (erros.length > 0) {
    return responderInvalido(res, erros);
  }
  const problema = await conferirLivro(corpo, id);
  if (problema) {
    return responderErro(res, problema.status, problema.mensagem);
  }
  const emUso = atual.quantidade - atual.disponiveis;
  if (corpo.quantidade < emUso) {
    return responderErro(
      res,
      409,
      `A quantidade não pode ser menor que ${emUso}, o número de exemplares agendados ou emprestados.`,
    );
  }
  await consultar(
    'UPDATE livros SET titulo = ?, autor = ?, isbn = ?, ano = ?, quantidade = ?, editora_id = ? WHERE id = ?',
    [limpar(corpo.titulo), limpar(corpo.autor), limpar(corpo.isbn), corpo.ano, corpo.quantidade, corpo.editora_id, id],
  );
  res.json(await buscarLivro(id));
});

rotasLivros.delete('/livros/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  if (!(await buscarLivro(id))) {
    return responderErro(res, 404, 'Livro não encontrado.');
  }
  const [emprestimo] = await consultar('SELECT id FROM emprestimos WHERE livro_id = ? LIMIT 1', [id]);
  if (emprestimo) {
    return responderErro(res, 409, 'Este livro tem empréstimos registrados e não pode ser excluído.');
  }
  await consultar('DELETE FROM livros WHERE id = ?', [id]);
  res.status(204).end();
});
