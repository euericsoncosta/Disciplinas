// Testes das categorias: listar, buscar, cadastrar, alterar, excluir e os erros de cada rota.

import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { iniciar, encerrar, pedir, entrar } from './apoio.js';

let token;
before(async () => {
  await iniciar();
  token = await entrar();
});
after(encerrar);

const EXEMPLO = {"nome": "Projetores", "descricao": "Projetores e telas das salas de aula"};

// Um corpo válido que não repete nenhum dado único dos outros testes.
let n = 0;
function novo(extra = {}) {
  n += 1;
  return { ...EXEMPLO, nome: EXEMPLO.nome.slice(0, 52) + ` ${n}`, ...extra };
}

describe('GET /api/categorias', () => {
  it('lista os dados de exemplo (4)', async () => {
    const r = await pedir('GET', '/api/categorias', { token });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.length, 4);
    assert.equal(typeof r.corpo[0].id, 'number');
  });

  it('exige o token', async () => {
    const r = await pedir('GET', '/api/categorias');
    assert.equal(r.status, 401);
  });

  it('busca pelo texto', async () => {
    const r = await pedir('GET', '/api/categorias?busca=' + encodeURIComponent("Impressoras"), { token });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.length, 1);
  });

  it('busca sem resultado devolve lista vazia', async () => {
    const r = await pedir('GET', '/api/categorias?busca=zzzzzz', { token });
    assert.deepEqual(r.corpo, []);
  });
});

describe('GET /api/categorias/:id', () => {
  it('devolve uma categoria', async () => {
    const r = await pedir('GET', '/api/categorias/1', { token });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.id, 1);
  });

  it('404 quando não existe', async () => {
    const r = await pedir('GET', '/api/categorias/999', { token });
    assert.equal(r.status, 404);
    assert.deepEqual(r.corpo, { erro: "Categoria não encontrada." });
  });

  it('400 quando o id não é um número', async () => {
    const r = await pedir('GET', '/api/categorias/abc', { token });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo, { erro: 'O id deve ser um número inteiro maior que zero.' });
  });
});

describe('POST /api/categorias', () => {
  it('cadastra e devolve o registro com id novo (201)', async () => {
    const r = await pedir('POST', '/api/categorias', { token, corpo: EXEMPLO });
    assert.equal(r.status, 201);
    assert.equal(typeof r.corpo.id, 'number');
    for (const [campo, valor] of Object.entries(EXEMPLO)) assert.deepEqual(r.corpo[campo], valor);
  });

  it('recusa corpo vazio e lista todos os problemas (400)', async () => {
    const r = await pedir('POST', '/api/categorias', { token, corpo: {} });
    assert.equal(r.status, 400);
    assert.equal(r.corpo.erro, 'Dados inválidos.');
    assert.deepEqual(r.corpo.detalhes, ["O nome é obrigatório.", "A descrição é obrigatória."]);
  });

  it('recusa nome grande demais (61 caracteres)', async () => {
    const r = await pedir('POST', '/api/categorias', { token, corpo: novo({ nome: 'x'.repeat(61) }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["O nome deve ter no máximo 60 caracteres."]);
  });

  it('aceita nome com exatamente 60 caracteres', async () => {
    const r = await pedir('POST', '/api/categorias', { token, corpo: novo({ nome: 'x'.repeat(60) }) });
    assert.equal(r.status, 201);
  });

  it('recusa nome só com espaços', async () => {
    const r = await pedir('POST', '/api/categorias', { token, corpo: novo({ nome: '   ' }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["O nome é obrigatório."]);
  });

  it('recusa descricao grande demais (121 caracteres)', async () => {
    const r = await pedir('POST', '/api/categorias', { token, corpo: novo({ descricao: 'x'.repeat(121) }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["A descrição deve ter no máximo 120 caracteres."]);
  });

  it('aceita descricao com exatamente 120 caracteres', async () => {
    const r = await pedir('POST', '/api/categorias', { token, corpo: novo({ descricao: 'x'.repeat(120) }) });
    assert.equal(r.status, 201);
  });

  it('recusa descricao só com espaços', async () => {
    const r = await pedir('POST', '/api/categorias', { token, corpo: novo({ descricao: '   ' }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["A descrição é obrigatória."]);
  });

  it('recusa nome repetido (409)', async () => {
    const r = await pedir('POST', '/api/categorias', { token, corpo: novo({ nome: "Computadores" }) });
    assert.equal(r.status, 409);
    assert.deepEqual(r.corpo, { erro: "Já existe uma categoria com este nome." });
  });

  it('recusa JSON quebrado (400)', async () => {
    const r = await pedir('POST', '/api/categorias', { token, texto: '{"nome": "x",' });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo, { erro: 'O corpo da requisição não é um JSON válido.' });
  });
});

describe('PUT /api/categorias/:id e DELETE /api/categorias/:id', () => {
  it('altera uma categoria (200)', async () => {
    const criado = await pedir('POST', '/api/categorias', { token, corpo: novo() });
    const corpo = novo();
    const r = await pedir('PUT', '/api/categorias/' + criado.corpo.id, { token, corpo });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.id, criado.corpo.id);
    for (const [campo, valor] of Object.entries(corpo)) assert.deepEqual(r.corpo[campo], valor);
  });

  it('404 ao alterar quem não existe', async () => {
    const r = await pedir('PUT', '/api/categorias/999', { token, corpo: novo() });
    assert.equal(r.status, 404);
    assert.deepEqual(r.corpo, { erro: "Categoria não encontrada." });
  });

  it('400 ao alterar com dados inválidos', async () => {
    const r = await pedir('PUT', '/api/categorias/1', { token, corpo: {} });
    assert.equal(r.status, 400);
    assert.equal(r.corpo.erro, 'Dados inválidos.');
  });

  it('exclui (204, sem corpo) e depois dá 404', async () => {
    const criado = await pedir('POST', '/api/categorias', { token, corpo: novo() });
    const apagou = await pedir('DELETE', '/api/categorias/' + criado.corpo.id, { token });
    assert.equal(apagou.status, 204);
    assert.equal(apagou.corpo, null);
    const outra = await pedir('GET', '/api/categorias/' + criado.corpo.id, { token });
    assert.equal(outra.status, 404);
  });

  it('não exclui quando há chamados ligadas (409)', async () => {
    const r = await pedir('DELETE', '/api/categorias/1', { token });
    assert.equal(r.status, 409);
    assert.deepEqual(r.corpo, { erro: "Esta categoria tem chamados registrados e não pode ser excluída." });
  });

});
