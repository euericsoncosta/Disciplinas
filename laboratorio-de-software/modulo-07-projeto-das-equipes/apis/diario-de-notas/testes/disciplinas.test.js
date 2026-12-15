// Testes das disciplinas: listar, buscar, cadastrar, alterar, excluir e os erros de cada rota.

import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { iniciar, encerrar, pedir, entrar } from './apoio.js';

let token;
before(async () => {
  await iniciar();
  token = await entrar();
});
after(encerrar);

const EXEMPLO = {"nome": "Redes de Computadores", "professor": "Marisa Tavares Leite"};

// Um corpo válido que não repete nenhum dado único dos outros testes.
let n = 0;
function novo(extra = {}) {
  n += 1;
  return { ...EXEMPLO, nome: EXEMPLO.nome.slice(0, 52) + ` ${n}`, ...extra };
}

describe('GET /api/disciplinas', () => {
  it('lista os dados de exemplo (4)', async () => {
    const r = await pedir('GET', '/api/disciplinas', { token });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.length, 4);
    assert.equal(typeof r.corpo[0].id, 'number');
  });

  it('exige o token', async () => {
    const r = await pedir('GET', '/api/disciplinas');
    assert.equal(r.status, 401);
  });

  it('busca pelo texto', async () => {
    const r = await pedir('GET', '/api/disciplinas?busca=' + encodeURIComponent("Matemática"), { token });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.length, 1);
  });

  it('busca sem resultado devolve lista vazia', async () => {
    const r = await pedir('GET', '/api/disciplinas?busca=zzzzzz', { token });
    assert.deepEqual(r.corpo, []);
  });
});

describe('GET /api/disciplinas/:id', () => {
  it('devolve uma disciplina', async () => {
    const r = await pedir('GET', '/api/disciplinas/1', { token });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.id, 1);
  });

  it('404 quando não existe', async () => {
    const r = await pedir('GET', '/api/disciplinas/999', { token });
    assert.equal(r.status, 404);
    assert.deepEqual(r.corpo, { erro: "Disciplina não encontrada." });
  });

  it('400 quando o id não é um número', async () => {
    const r = await pedir('GET', '/api/disciplinas/abc', { token });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo, { erro: 'O id deve ser um número inteiro maior que zero.' });
  });
});

describe('POST /api/disciplinas', () => {
  it('cadastra e devolve o registro com id novo (201)', async () => {
    const r = await pedir('POST', '/api/disciplinas', { token, corpo: EXEMPLO });
    assert.equal(r.status, 201);
    assert.equal(typeof r.corpo.id, 'number');
    for (const [campo, valor] of Object.entries(EXEMPLO)) assert.deepEqual(r.corpo[campo], valor);
  });

  it('recusa corpo vazio e lista todos os problemas (400)', async () => {
    const r = await pedir('POST', '/api/disciplinas', { token, corpo: {} });
    assert.equal(r.status, 400);
    assert.equal(r.corpo.erro, 'Dados inválidos.');
    assert.deepEqual(r.corpo.detalhes, ["O nome é obrigatório.", "O professor é obrigatório."]);
  });

  it('recusa nome grande demais (61 caracteres)', async () => {
    const r = await pedir('POST', '/api/disciplinas', { token, corpo: novo({ nome: 'x'.repeat(61) }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["O nome deve ter no máximo 60 caracteres."]);
  });

  it('aceita nome com exatamente 60 caracteres', async () => {
    const r = await pedir('POST', '/api/disciplinas', { token, corpo: novo({ nome: 'x'.repeat(60) }) });
    assert.equal(r.status, 201);
  });

  it('recusa nome só com espaços', async () => {
    const r = await pedir('POST', '/api/disciplinas', { token, corpo: novo({ nome: '   ' }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["O nome é obrigatório."]);
  });

  it('recusa professor grande demais (101 caracteres)', async () => {
    const r = await pedir('POST', '/api/disciplinas', { token, corpo: novo({ professor: 'x'.repeat(101) }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["O professor deve ter no máximo 100 caracteres."]);
  });

  it('aceita professor com exatamente 100 caracteres', async () => {
    const r = await pedir('POST', '/api/disciplinas', { token, corpo: novo({ professor: 'x'.repeat(100) }) });
    assert.equal(r.status, 201);
  });

  it('recusa professor só com espaços', async () => {
    const r = await pedir('POST', '/api/disciplinas', { token, corpo: novo({ professor: '   ' }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["O professor é obrigatório."]);
  });

  it('recusa nome repetido (409)', async () => {
    const r = await pedir('POST', '/api/disciplinas', { token, corpo: novo({ nome: "Matemática" }) });
    assert.equal(r.status, 409);
    assert.deepEqual(r.corpo, { erro: "Já existe uma disciplina com este nome." });
  });

  it('recusa JSON quebrado (400)', async () => {
    const r = await pedir('POST', '/api/disciplinas', { token, texto: '{"nome": "x",' });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo, { erro: 'O corpo da requisição não é um JSON válido.' });
  });
});

describe('PUT /api/disciplinas/:id e DELETE /api/disciplinas/:id', () => {
  it('altera uma disciplina (200)', async () => {
    const criado = await pedir('POST', '/api/disciplinas', { token, corpo: novo() });
    const corpo = novo();
    const r = await pedir('PUT', '/api/disciplinas/' + criado.corpo.id, { token, corpo });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.id, criado.corpo.id);
    for (const [campo, valor] of Object.entries(corpo)) assert.deepEqual(r.corpo[campo], valor);
  });

  it('404 ao alterar quem não existe', async () => {
    const r = await pedir('PUT', '/api/disciplinas/999', { token, corpo: novo() });
    assert.equal(r.status, 404);
    assert.deepEqual(r.corpo, { erro: "Disciplina não encontrada." });
  });

  it('400 ao alterar com dados inválidos', async () => {
    const r = await pedir('PUT', '/api/disciplinas/1', { token, corpo: {} });
    assert.equal(r.status, 400);
    assert.equal(r.corpo.erro, 'Dados inválidos.');
  });

  it('exclui (204, sem corpo) e depois dá 404', async () => {
    const criado = await pedir('POST', '/api/disciplinas', { token, corpo: novo() });
    const apagou = await pedir('DELETE', '/api/disciplinas/' + criado.corpo.id, { token });
    assert.equal(apagou.status, 204);
    assert.equal(apagou.corpo, null);
    const outra = await pedir('GET', '/api/disciplinas/' + criado.corpo.id, { token });
    assert.equal(outra.status, 404);
  });

  it('não exclui quando há avaliacoes ligadas (409)', async () => {
    const r = await pedir('DELETE', '/api/disciplinas/1', { token });
    assert.equal(r.status, 409);
    assert.deepEqual(r.corpo, { erro: "Esta disciplina tem avaliações registradas e não pode ser excluída." });
  });

});
