// Testes dos laboratórios: listar, buscar, cadastrar, alterar, excluir e os erros de cada rota.

import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { iniciar, encerrar, pedir, entrar } from './apoio.js';

let token;
before(async () => {
  await iniciar();
  token = await entrar();
});
after(encerrar);

const EXEMPLO = {"nome": "Laboratório de Robótica", "localizacao": "Bloco B, 1º andar", "capacidade": 28};

// Um corpo válido que não repete nenhum dado único dos outros testes.
let n = 0;
function novo(extra = {}) {
  n += 1;
  return { ...EXEMPLO, nome: EXEMPLO.nome.slice(0, 52) + ` ${n}`, ...extra };
}

describe('GET /api/laboratorios', () => {
  it('lista os dados de exemplo (4)', async () => {
    const r = await pedir('GET', '/api/laboratorios', { token });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.length, 4);
    assert.equal(typeof r.corpo[0].id, 'number');
  });

  it('exige o token', async () => {
    const r = await pedir('GET', '/api/laboratorios');
    assert.equal(r.status, 401);
  });

  it('busca pelo texto', async () => {
    const r = await pedir('GET', '/api/laboratorios?busca=' + encodeURIComponent("Redes"), { token });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.length, 1);
  });

  it('busca sem resultado devolve lista vazia', async () => {
    const r = await pedir('GET', '/api/laboratorios?busca=zzzzzz', { token });
    assert.deepEqual(r.corpo, []);
  });
});

describe('GET /api/laboratorios/:id', () => {
  it('devolve um laboratório', async () => {
    const r = await pedir('GET', '/api/laboratorios/1', { token });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.id, 1);
  });

  it('404 quando não existe', async () => {
    const r = await pedir('GET', '/api/laboratorios/999', { token });
    assert.equal(r.status, 404);
    assert.deepEqual(r.corpo, { erro: "Laboratório não encontrado." });
  });

  it('400 quando o id não é um número', async () => {
    const r = await pedir('GET', '/api/laboratorios/abc', { token });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo, { erro: 'O id deve ser um número inteiro maior que zero.' });
  });
});

describe('POST /api/laboratorios', () => {
  it('cadastra e devolve o registro com id novo (201)', async () => {
    const r = await pedir('POST', '/api/laboratorios', { token, corpo: EXEMPLO });
    assert.equal(r.status, 201);
    assert.equal(typeof r.corpo.id, 'number');
    for (const [campo, valor] of Object.entries(EXEMPLO)) assert.deepEqual(r.corpo[campo], valor);
  });

  it('recusa corpo vazio e lista todos os problemas (400)', async () => {
    const r = await pedir('POST', '/api/laboratorios', { token, corpo: {} });
    assert.equal(r.status, 400);
    assert.equal(r.corpo.erro, 'Dados inválidos.');
    assert.deepEqual(r.corpo.detalhes, ["O nome é obrigatório.", "A localização é obrigatória.", "A capacidade é obrigatória."]);
  });

  it('recusa nome grande demais (61 caracteres)', async () => {
    const r = await pedir('POST', '/api/laboratorios', { token, corpo: novo({ nome: 'x'.repeat(61) }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["O nome deve ter no máximo 60 caracteres."]);
  });

  it('aceita nome com exatamente 60 caracteres', async () => {
    const r = await pedir('POST', '/api/laboratorios', { token, corpo: novo({ nome: 'x'.repeat(60) }) });
    assert.equal(r.status, 201);
  });

  it('recusa nome só com espaços', async () => {
    const r = await pedir('POST', '/api/laboratorios', { token, corpo: novo({ nome: '   ' }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["O nome é obrigatório."]);
  });

  it('recusa localizacao grande demais (61 caracteres)', async () => {
    const r = await pedir('POST', '/api/laboratorios', { token, corpo: novo({ localizacao: 'x'.repeat(61) }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["A localização deve ter no máximo 60 caracteres."]);
  });

  it('aceita localizacao com exatamente 60 caracteres', async () => {
    const r = await pedir('POST', '/api/laboratorios', { token, corpo: novo({ localizacao: 'x'.repeat(60) }) });
    assert.equal(r.status, 201);
  });

  it('recusa localizacao só com espaços', async () => {
    const r = await pedir('POST', '/api/laboratorios', { token, corpo: novo({ localizacao: '   ' }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["A localização é obrigatória."]);
  });

  it('recusa capacidade = 0', async () => {
    const r = await pedir('POST', '/api/laboratorios', { token, corpo: novo({ capacidade: 0 }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["A capacidade deve ser um número inteiro entre 1 e 100."]);
  });

  it('recusa capacidade = 101', async () => {
    const r = await pedir('POST', '/api/laboratorios', { token, corpo: novo({ capacidade: 101 }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["A capacidade deve ser um número inteiro entre 1 e 100."]);
  });

  it('recusa capacidade = 1.5', async () => {
    const r = await pedir('POST', '/api/laboratorios', { token, corpo: novo({ capacidade: 1.5 }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["A capacidade deve ser um número inteiro entre 1 e 100."]);
  });

  it('recusa capacidade = "3"', async () => {
    const r = await pedir('POST', '/api/laboratorios', { token, corpo: novo({ capacidade: "3" }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["A capacidade deve ser um número inteiro entre 1 e 100."]);
  });

  it('aceita capacidade = 1 (limite)', async () => {
    const r = await pedir('POST', '/api/laboratorios', { token, corpo: novo({ capacidade: 1 }) });
    assert.equal(r.status, 201);
  });

  it('aceita capacidade = 100 (limite)', async () => {
    const r = await pedir('POST', '/api/laboratorios', { token, corpo: novo({ capacidade: 100 }) });
    assert.equal(r.status, 201);
  });

  it('recusa nome repetido (409)', async () => {
    const r = await pedir('POST', '/api/laboratorios', { token, corpo: novo({ nome: "Laboratório de Redes" }) });
    assert.equal(r.status, 409);
    assert.deepEqual(r.corpo, { erro: "Já existe um laboratório com este nome." });
  });

  it('recusa JSON quebrado (400)', async () => {
    const r = await pedir('POST', '/api/laboratorios', { token, texto: '{"nome": "x",' });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo, { erro: 'O corpo da requisição não é um JSON válido.' });
  });
});

describe('PUT /api/laboratorios/:id e DELETE /api/laboratorios/:id', () => {
  it('altera um laboratório (200)', async () => {
    const criado = await pedir('POST', '/api/laboratorios', { token, corpo: novo() });
    const corpo = novo();
    const r = await pedir('PUT', '/api/laboratorios/' + criado.corpo.id, { token, corpo });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.id, criado.corpo.id);
    for (const [campo, valor] of Object.entries(corpo)) assert.deepEqual(r.corpo[campo], valor);
  });

  it('404 ao alterar quem não existe', async () => {
    const r = await pedir('PUT', '/api/laboratorios/999', { token, corpo: novo() });
    assert.equal(r.status, 404);
    assert.deepEqual(r.corpo, { erro: "Laboratório não encontrado." });
  });

  it('400 ao alterar com dados inválidos', async () => {
    const r = await pedir('PUT', '/api/laboratorios/1', { token, corpo: {} });
    assert.equal(r.status, 400);
    assert.equal(r.corpo.erro, 'Dados inválidos.');
  });

  it('exclui (204, sem corpo) e depois dá 404', async () => {
    const criado = await pedir('POST', '/api/laboratorios', { token, corpo: novo() });
    const apagou = await pedir('DELETE', '/api/laboratorios/' + criado.corpo.id, { token });
    assert.equal(apagou.status, 204);
    assert.equal(apagou.corpo, null);
    const outra = await pedir('GET', '/api/laboratorios/' + criado.corpo.id, { token });
    assert.equal(outra.status, 404);
  });

  it('não exclui quando há reservas ligadas (409)', async () => {
    const r = await pedir('DELETE', '/api/laboratorios/1', { token });
    assert.equal(r.status, 409);
    assert.deepEqual(r.corpo, { erro: "Este laboratório tem reservas registradas e não pode ser excluído." });
  });

});
