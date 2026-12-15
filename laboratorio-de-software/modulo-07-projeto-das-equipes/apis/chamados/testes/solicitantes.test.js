// Testes dos solicitantes: listar, buscar, cadastrar, alterar, excluir e os erros de cada rota.

import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { iniciar, encerrar, pedir, entrar } from './apoio.js';

let token;
before(async () => {
  await iniciar();
  token = await entrar();
});
after(encerrar);

const EXEMPLO = {"nome": "Úrsula Barbosa Pinto", "setor": "Almoxarifado", "ramal": "207"};

// Um corpo válido que não repete nenhum dado único dos outros testes.
let n = 0;
function novo(extra = {}) {
  n += 1;
  return { ...EXEMPLO, ramal: EXEMPLO.ramal.slice(0, 2) + ` ${n}`, ...extra };
}

describe('GET /api/solicitantes', () => {
  it('lista os dados de exemplo (6)', async () => {
    const r = await pedir('GET', '/api/solicitantes', { token });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.length, 6);
    assert.equal(typeof r.corpo[0].id, 'number');
  });

  it('exige o token', async () => {
    const r = await pedir('GET', '/api/solicitantes');
    assert.equal(r.status, 401);
  });

  it('busca pelo texto', async () => {
    const r = await pedir('GET', '/api/solicitantes?busca=' + encodeURIComponent("Secretaria"), { token });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.length, 2);
  });

  it('busca sem resultado devolve lista vazia', async () => {
    const r = await pedir('GET', '/api/solicitantes?busca=zzzzzz', { token });
    assert.deepEqual(r.corpo, []);
  });
});

describe('GET /api/solicitantes/:id', () => {
  it('devolve um solicitante', async () => {
    const r = await pedir('GET', '/api/solicitantes/1', { token });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.id, 1);
  });

  it('404 quando não existe', async () => {
    const r = await pedir('GET', '/api/solicitantes/999', { token });
    assert.equal(r.status, 404);
    assert.deepEqual(r.corpo, { erro: "Solicitante não encontrado." });
  });

  it('400 quando o id não é um número', async () => {
    const r = await pedir('GET', '/api/solicitantes/abc', { token });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo, { erro: 'O id deve ser um número inteiro maior que zero.' });
  });
});

describe('POST /api/solicitantes', () => {
  it('cadastra e devolve o registro com id novo (201)', async () => {
    const r = await pedir('POST', '/api/solicitantes', { token, corpo: EXEMPLO });
    assert.equal(r.status, 201);
    assert.equal(typeof r.corpo.id, 'number');
    for (const [campo, valor] of Object.entries(EXEMPLO)) assert.deepEqual(r.corpo[campo], valor);
  });

  it('recusa corpo vazio e lista todos os problemas (400)', async () => {
    const r = await pedir('POST', '/api/solicitantes', { token, corpo: {} });
    assert.equal(r.status, 400);
    assert.equal(r.corpo.erro, 'Dados inválidos.');
    assert.deepEqual(r.corpo.detalhes, ["O nome é obrigatório.", "O setor é obrigatório.", "O ramal é obrigatório."]);
  });

  it('recusa nome grande demais (101 caracteres)', async () => {
    const r = await pedir('POST', '/api/solicitantes', { token, corpo: novo({ nome: 'x'.repeat(101) }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["O nome deve ter no máximo 100 caracteres."]);
  });

  it('aceita nome com exatamente 100 caracteres', async () => {
    const r = await pedir('POST', '/api/solicitantes', { token, corpo: novo({ nome: 'x'.repeat(100) }) });
    assert.equal(r.status, 201);
  });

  it('recusa nome só com espaços', async () => {
    const r = await pedir('POST', '/api/solicitantes', { token, corpo: novo({ nome: '   ' }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["O nome é obrigatório."]);
  });

  it('recusa setor grande demais (61 caracteres)', async () => {
    const r = await pedir('POST', '/api/solicitantes', { token, corpo: novo({ setor: 'x'.repeat(61) }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["O setor deve ter no máximo 60 caracteres."]);
  });

  it('aceita setor com exatamente 60 caracteres', async () => {
    const r = await pedir('POST', '/api/solicitantes', { token, corpo: novo({ setor: 'x'.repeat(60) }) });
    assert.equal(r.status, 201);
  });

  it('recusa setor só com espaços', async () => {
    const r = await pedir('POST', '/api/solicitantes', { token, corpo: novo({ setor: '   ' }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["O setor é obrigatório."]);
  });

  it('recusa ramal grande demais (11 caracteres)', async () => {
    const r = await pedir('POST', '/api/solicitantes', { token, corpo: novo({ ramal: 'x'.repeat(11) }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["O ramal deve ter no máximo 10 caracteres."]);
  });

  it('aceita ramal com exatamente 10 caracteres', async () => {
    const r = await pedir('POST', '/api/solicitantes', { token, corpo: novo({ ramal: 'x'.repeat(10) }) });
    assert.equal(r.status, 201);
  });

  it('recusa ramal só com espaços', async () => {
    const r = await pedir('POST', '/api/solicitantes', { token, corpo: novo({ ramal: '   ' }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["O ramal é obrigatório."]);
  });

  it('recusa ramal repetido (409)', async () => {
    const r = await pedir('POST', '/api/solicitantes', { token, corpo: novo({ ramal: "201" }) });
    assert.equal(r.status, 409);
    assert.deepEqual(r.corpo, { erro: "Já existe um solicitante com este ramal." });
  });

  it('recusa JSON quebrado (400)', async () => {
    const r = await pedir('POST', '/api/solicitantes', { token, texto: '{"nome": "x",' });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo, { erro: 'O corpo da requisição não é um JSON válido.' });
  });
});

describe('PUT /api/solicitantes/:id e DELETE /api/solicitantes/:id', () => {
  it('altera um solicitante (200)', async () => {
    const criado = await pedir('POST', '/api/solicitantes', { token, corpo: novo() });
    const corpo = novo();
    const r = await pedir('PUT', '/api/solicitantes/' + criado.corpo.id, { token, corpo });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.id, criado.corpo.id);
    for (const [campo, valor] of Object.entries(corpo)) assert.deepEqual(r.corpo[campo], valor);
  });

  it('404 ao alterar quem não existe', async () => {
    const r = await pedir('PUT', '/api/solicitantes/999', { token, corpo: novo() });
    assert.equal(r.status, 404);
    assert.deepEqual(r.corpo, { erro: "Solicitante não encontrado." });
  });

  it('400 ao alterar com dados inválidos', async () => {
    const r = await pedir('PUT', '/api/solicitantes/1', { token, corpo: {} });
    assert.equal(r.status, 400);
    assert.equal(r.corpo.erro, 'Dados inválidos.');
  });

  it('exclui (204, sem corpo) e depois dá 404', async () => {
    const criado = await pedir('POST', '/api/solicitantes', { token, corpo: novo() });
    const apagou = await pedir('DELETE', '/api/solicitantes/' + criado.corpo.id, { token });
    assert.equal(apagou.status, 204);
    assert.equal(apagou.corpo, null);
    const outra = await pedir('GET', '/api/solicitantes/' + criado.corpo.id, { token });
    assert.equal(outra.status, 404);
  });

  it('não exclui quando há chamados ligadas (409)', async () => {
    const r = await pedir('DELETE', '/api/solicitantes/1', { token });
    assert.equal(r.status, 409);
    assert.deepEqual(r.corpo, { erro: "Este solicitante tem chamados registrados e não pode ser excluído." });
  });

});
