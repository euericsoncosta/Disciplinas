// Testes das rotas de livros e do resumo do painel.

import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { iniciar, encerrar, pedir, entrar } from './apoio.js';

let token;
before(async () => {
  await iniciar();
  token = await entrar();
});
after(encerrar);

const novo = {
  titulo: 'Livro de Teste',
  autor: 'Autora Fictícia',
  isbn: '978-0-00-000099-9',
  ano: 2024,
  quantidade: 2,
  editora_id: 1,
};

describe('resumo (banco recém-criado)', () => {
  it('GET /api/resumo devolve os totais do painel', async () => {
    const r = await pedir('GET', '/api/resumo', { token });
    assert.equal(r.status, 200);
    assert.deepEqual(r.corpo, {
      alunos: 12,
      funcionarios: 3,
      editoras: 5,
      livros: 15,
      exemplares: 33,
      disponiveis: 27,
      agendados: 2,
      emprestados: 4,
      atrasados: 2,
      devolvidos: 4,
    });
  });
});

describe('livros', () => {
  it('GET lista com editora_nome e disponiveis', async () => {
    const r = await pedir('GET', '/api/livros', { token });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.length, 15);
    const farol = r.corpo.find((livro) => livro.id === 6);
    assert.deepEqual(farol, {
      id: 6,
      titulo: 'O Farol e a Tempestade',
      autor: 'Miguel Torres',
      isbn: '978-0-00-000006-6',
      ano: 2017,
      quantidade: 1,
      editora_id: 5,
      editora_nome: 'Editora Farol do Norte',
      disponiveis: 0,
    });
  });

  it('disponiveis desconta agendados e emprestados', async () => {
    const r = await pedir('GET', '/api/livros/4', { token });
    assert.equal(r.corpo.quantidade, 2);
    assert.equal(r.corpo.disponiveis, 1);
  });

  it('GET ?busca= procura no título, no autor e no ISBN', async () => {
    const porAutor = await pedir('GET', '/api/livros?busca=joana', { token });
    assert.deepEqual(porAutor.corpo.map((l) => l.id).sort((a, b) => a - b), [5, 12]);
    const porIsbn = await pedir('GET', '/api/livros?busca=000013', { token });
    assert.deepEqual(porIsbn.corpo.map((l) => l.id), [13]);
  });

  it('GET /:id que não existe: 404', async () => {
    const r = await pedir('GET', '/api/livros/99', { token });
    assert.deepEqual(r.corpo, { erro: 'Livro não encontrado.' });
  });

  it('POST cadastra', async () => {
    const r = await pedir('POST', '/api/livros', { token, corpo: novo });
    assert.equal(r.status, 201);
    assert.deepEqual(r.corpo, { id: 16, ...novo, editora_nome: 'Editora Carnaúba Dourada', disponiveis: 2 });
  });

  it('POST sem dados: 400 com todos os problemas', async () => {
    const r = await pedir('POST', '/api/livros', { token, corpo: {} });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, [
      'O título é obrigatório.',
      'O autor é obrigatório.',
      'O ISBN é obrigatório.',
      'O ano é obrigatório.',
      'A quantidade é obrigatória.',
      'A editora é obrigatória.',
    ]);
  });

  it('ano e quantidade fora da faixa, ou como texto: 400', async () => {
    const anoAtual = new Date().getFullYear();
    const r = await pedir('POST', '/api/livros', {
      token,
      corpo: { ...novo, isbn: 'x', ano: anoAtual + 1, quantidade: '3', editora_id: 'um' },
    });
    assert.deepEqual(r.corpo.detalhes, [
      `O ano deve ser um número inteiro entre 1450 e ${anoAtual}.`,
      'A quantidade deve ser um número inteiro entre 0 e 999.',
      'A editora deve ser indicada pelo id (número inteiro maior que zero).',
    ]);
  });

  it('editora que não existe: 400', async () => {
    const r = await pedir('POST', '/api/livros', { token, corpo: { ...novo, isbn: '978-x', editora_id: 99 } });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo, { erro: 'A editora informada não existe.' });
  });

  it('ISBN repetido: 409', async () => {
    const r = await pedir('POST', '/api/livros', { token, corpo: novo });
    assert.equal(r.status, 409);
    assert.deepEqual(r.corpo, { erro: 'Já existe um livro com este ISBN.' });
  });

  it('PUT altera', async () => {
    const r = await pedir('PUT', '/api/livros/16', { token, corpo: { ...novo, quantidade: 5, editora_id: 2 } });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.quantidade, 5);
    assert.equal(r.corpo.editora_nome, 'Livros da Serra Verde');
  });

  it('PUT não deixa a quantidade ficar menor que os exemplares em uso: 409', async () => {
    const livro = (await pedir('GET', '/api/livros/6', { token })).corpo;
    const r = await pedir('PUT', '/api/livros/6', {
      token,
      corpo: { titulo: livro.titulo, autor: livro.autor, isbn: livro.isbn, ano: livro.ano, quantidade: 0, editora_id: livro.editora_id },
    });
    assert.equal(r.status, 409);
    assert.deepEqual(r.corpo, {
      erro: 'A quantidade não pode ser menor que 1, o número de exemplares agendados ou emprestados.',
    });
  });

  it('PUT com ISBN de outro livro: 409; em livro que não existe: 404', async () => {
    assert.equal((await pedir('PUT', '/api/livros/16', { token, corpo: { ...novo, isbn: '978-0-00-000001-1' } })).status, 409);
    assert.equal((await pedir('PUT', '/api/livros/99', { token, corpo: novo })).status, 404);
  });

  it('DELETE de livro com empréstimos: 409', async () => {
    const r = await pedir('DELETE', '/api/livros/1', { token });
    assert.equal(r.status, 409);
    assert.deepEqual(r.corpo, { erro: 'Este livro tem empréstimos registrados e não pode ser excluído.' });
  });

  it('DELETE exclui; de novo: 404', async () => {
    assert.equal((await pedir('DELETE', '/api/livros/16', { token })).status, 204);
    assert.equal((await pedir('DELETE', '/api/livros/16', { token })).status, 404);
  });
});
