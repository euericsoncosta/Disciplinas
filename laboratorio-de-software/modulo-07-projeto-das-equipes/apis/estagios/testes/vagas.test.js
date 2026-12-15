// Testes das vagas: listar, buscar, cadastrar, alterar, excluir e os erros de cada rota.

import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { iniciar, encerrar, pedir, entrar } from './apoio.js';

let token;
before(async () => {
  await iniciar();
  token = await entrar();
});
after(encerrar);

const EXEMPLO = {"empresa_id": 2, "titulo": "Estágio em atendimento ao paciente", "habilidades": "atendimento, organização", "quantidade": 2};

// Um corpo válido que não repete nenhum dado único dos outros testes.
let n = 0;
function novo(extra = {}) {
  n += 1;
  return { ...EXEMPLO, ...extra };
}

describe('GET /api/vagas', () => {
  it('lista os dados de exemplo (6)', async () => {
    const r = await pedir('GET', '/api/vagas', { token });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.length, 6);
    assert.equal(typeof r.corpo[0].id, 'number');
  });

  it('exige o token', async () => {
    const r = await pedir('GET', '/api/vagas');
    assert.equal(r.status, 401);
  });

  it('busca pelo texto', async () => {
    const r = await pedir('GET', '/api/vagas?busca=' + encodeURIComponent("sql"), { token });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.length, 1);
  });

  it('busca sem resultado devolve lista vazia', async () => {
    const r = await pedir('GET', '/api/vagas?busca=zzzzzz', { token });
    assert.deepEqual(r.corpo, []);
  });
});

describe('GET /api/vagas/:id', () => {
  it('devolve uma vaga', async () => {
    const r = await pedir('GET', '/api/vagas/1', { token });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.id, 1);
  });

  it('404 quando não existe', async () => {
    const r = await pedir('GET', '/api/vagas/999', { token });
    assert.equal(r.status, 404);
    assert.deepEqual(r.corpo, { erro: "Vaga não encontrada." });
  });

  it('400 quando o id não é um número', async () => {
    const r = await pedir('GET', '/api/vagas/abc', { token });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo, { erro: 'O id deve ser um número inteiro maior que zero.' });
  });
});

describe('POST /api/vagas', () => {
  it('cadastra e devolve o registro com id novo (201)', async () => {
    const r = await pedir('POST', '/api/vagas', { token, corpo: EXEMPLO });
    assert.equal(r.status, 201);
    assert.equal(typeof r.corpo.id, 'number');
    for (const [campo, valor] of Object.entries(EXEMPLO)) assert.deepEqual(r.corpo[campo], valor);
  });

  it('recusa corpo vazio e lista todos os problemas (400)', async () => {
    const r = await pedir('POST', '/api/vagas', { token, corpo: {} });
    assert.equal(r.status, 400);
    assert.equal(r.corpo.erro, 'Dados inválidos.');
    assert.deepEqual(r.corpo.detalhes, ["A empresa é obrigatória.", "O título é obrigatório.", "As habilidades é obrigatória.", "A quantidade de vagas é obrigatória."]);
  });

  it('recusa empresa_id que não existe (400)', async () => {
    const r = await pedir('POST', '/api/vagas', { token, corpo: novo({ empresa_id: 999 }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo, { erro: "A empresa informada não existe." });
  });

  it('recusa titulo grande demais (101 caracteres)', async () => {
    const r = await pedir('POST', '/api/vagas', { token, corpo: novo({ titulo: 'x'.repeat(101) }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["O título deve ter no máximo 100 caracteres."]);
  });

  it('aceita titulo com exatamente 100 caracteres', async () => {
    const r = await pedir('POST', '/api/vagas', { token, corpo: novo({ titulo: 'x'.repeat(100) }) });
    assert.equal(r.status, 201);
  });

  it('recusa titulo só com espaços', async () => {
    const r = await pedir('POST', '/api/vagas', { token, corpo: novo({ titulo: '   ' }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["O título é obrigatório."]);
  });

  it('recusa habilidades grande demais (201 caracteres)', async () => {
    const r = await pedir('POST', '/api/vagas', { token, corpo: novo({ habilidades: 'x'.repeat(201) }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["As habilidades deve ter no máximo 200 caracteres."]);
  });

  it('aceita habilidades com exatamente 200 caracteres', async () => {
    const r = await pedir('POST', '/api/vagas', { token, corpo: novo({ habilidades: 'x'.repeat(200) }) });
    assert.equal(r.status, 201);
  });

  it('recusa habilidades só com espaços', async () => {
    const r = await pedir('POST', '/api/vagas', { token, corpo: novo({ habilidades: '   ' }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["As habilidades é obrigatória."]);
  });

  it('recusa quantidade = 0', async () => {
    const r = await pedir('POST', '/api/vagas', { token, corpo: novo({ quantidade: 0 }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["A quantidade de vagas deve ser um número inteiro entre 1 e 20."]);
  });

  it('recusa quantidade = 21', async () => {
    const r = await pedir('POST', '/api/vagas', { token, corpo: novo({ quantidade: 21 }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["A quantidade de vagas deve ser um número inteiro entre 1 e 20."]);
  });

  it('recusa quantidade = 1.5', async () => {
    const r = await pedir('POST', '/api/vagas', { token, corpo: novo({ quantidade: 1.5 }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["A quantidade de vagas deve ser um número inteiro entre 1 e 20."]);
  });

  it('recusa quantidade = "3"', async () => {
    const r = await pedir('POST', '/api/vagas', { token, corpo: novo({ quantidade: "3" }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["A quantidade de vagas deve ser um número inteiro entre 1 e 20."]);
  });

  it('aceita quantidade = 1 (limite)', async () => {
    const r = await pedir('POST', '/api/vagas', { token, corpo: novo({ quantidade: 1 }) });
    assert.equal(r.status, 201);
  });

  it('aceita quantidade = 20 (limite)', async () => {
    const r = await pedir('POST', '/api/vagas', { token, corpo: novo({ quantidade: 20 }) });
    assert.equal(r.status, 201);
  });

  it('recusa JSON quebrado (400)', async () => {
    const r = await pedir('POST', '/api/vagas', { token, texto: '{"nome": "x",' });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo, { erro: 'O corpo da requisição não é um JSON válido.' });
  });
});

describe('PUT /api/vagas/:id e DELETE /api/vagas/:id', () => {
  it('altera uma vaga (200)', async () => {
    const criado = await pedir('POST', '/api/vagas', { token, corpo: novo() });
    const corpo = novo();
    const r = await pedir('PUT', '/api/vagas/' + criado.corpo.id, { token, corpo });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.id, criado.corpo.id);
    for (const [campo, valor] of Object.entries(corpo)) assert.deepEqual(r.corpo[campo], valor);
  });

  it('404 ao alterar quem não existe', async () => {
    const r = await pedir('PUT', '/api/vagas/999', { token, corpo: novo() });
    assert.equal(r.status, 404);
    assert.deepEqual(r.corpo, { erro: "Vaga não encontrada." });
  });

  it('400 ao alterar com dados inválidos', async () => {
    const r = await pedir('PUT', '/api/vagas/1', { token, corpo: {} });
    assert.equal(r.status, 400);
    assert.equal(r.corpo.erro, 'Dados inválidos.');
  });

  it('exclui (204, sem corpo) e depois dá 404', async () => {
    const criado = await pedir('POST', '/api/vagas', { token, corpo: novo() });
    const apagou = await pedir('DELETE', '/api/vagas/' + criado.corpo.id, { token });
    assert.equal(apagou.status, 204);
    assert.equal(apagou.corpo, null);
    const outra = await pedir('GET', '/api/vagas/' + criado.corpo.id, { token });
    assert.equal(outra.status, 404);
  });

  it('não exclui quando há candidaturas ligadas (409)', async () => {
    const r = await pedir('DELETE', '/api/vagas/1', { token });
    assert.equal(r.status, 409);
    assert.deepEqual(r.corpo, { erro: "Esta vaga tem candidaturas registradas e não pode ser excluída." });
  });

});
