// Testes dos eventos: listar, buscar, cadastrar, alterar, excluir e os erros de cada rota.

import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { iniciar, encerrar, pedir, entrar } from './apoio.js';

let token;
before(async () => {
  await iniciar();
  token = await entrar();
});
after(encerrar);

const EXEMPLO = {"titulo": "Mostra de Teatro", "local": "Auditório", "data": "2030-08-23", "vagas": 30};

// Um corpo válido que não repete nenhum dado único dos outros testes.
let n = 0;
function novo(extra = {}) {
  n += 1;
  return { ...EXEMPLO, titulo: EXEMPLO.titulo.slice(0, 92) + ` ${n}`, ...extra };
}

describe('GET /api/eventos', () => {
  it('lista os dados de exemplo (4)', async () => {
    const r = await pedir('GET', '/api/eventos', { token });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.length, 4);
    assert.equal(typeof r.corpo[0].id, 'number');
  });

  it('exige o token', async () => {
    const r = await pedir('GET', '/api/eventos');
    assert.equal(r.status, 401);
  });

  it('busca pelo texto', async () => {
    const r = await pedir('GET', '/api/eventos?busca=' + encodeURIComponent("Biblioteca"), { token });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.length, 1);
  });

  it('busca sem resultado devolve lista vazia', async () => {
    const r = await pedir('GET', '/api/eventos?busca=zzzzzz', { token });
    assert.deepEqual(r.corpo, []);
  });
});

describe('GET /api/eventos/:id', () => {
  it('devolve um evento', async () => {
    const r = await pedir('GET', '/api/eventos/1', { token });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.id, 1);
  });

  it('404 quando não existe', async () => {
    const r = await pedir('GET', '/api/eventos/999', { token });
    assert.equal(r.status, 404);
    assert.deepEqual(r.corpo, { erro: "Evento não encontrado." });
  });

  it('400 quando o id não é um número', async () => {
    const r = await pedir('GET', '/api/eventos/abc', { token });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo, { erro: 'O id deve ser um número inteiro maior que zero.' });
  });
});

describe('POST /api/eventos', () => {
  it('cadastra e devolve o registro com id novo (201)', async () => {
    const r = await pedir('POST', '/api/eventos', { token, corpo: EXEMPLO });
    assert.equal(r.status, 201);
    assert.equal(typeof r.corpo.id, 'number');
    for (const [campo, valor] of Object.entries(EXEMPLO)) assert.deepEqual(r.corpo[campo], valor);
  });

  it('recusa corpo vazio e lista todos os problemas (400)', async () => {
    const r = await pedir('POST', '/api/eventos', { token, corpo: {} });
    assert.equal(r.status, 400);
    assert.equal(r.corpo.erro, 'Dados inválidos.');
    assert.deepEqual(r.corpo.detalhes, ["O título é obrigatório.", "O local é obrigatório.", "A data é obrigatória.", "A quantidade de vagas é obrigatória."]);
  });

  it('recusa titulo grande demais (101 caracteres)', async () => {
    const r = await pedir('POST', '/api/eventos', { token, corpo: novo({ titulo: 'x'.repeat(101) }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["O título deve ter no máximo 100 caracteres."]);
  });

  it('aceita titulo com exatamente 100 caracteres', async () => {
    const r = await pedir('POST', '/api/eventos', { token, corpo: novo({ titulo: 'x'.repeat(100) }) });
    assert.equal(r.status, 201);
  });

  it('recusa titulo só com espaços', async () => {
    const r = await pedir('POST', '/api/eventos', { token, corpo: novo({ titulo: '   ' }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["O título é obrigatório."]);
  });

  it('recusa local grande demais (61 caracteres)', async () => {
    const r = await pedir('POST', '/api/eventos', { token, corpo: novo({ local: 'x'.repeat(61) }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["O local deve ter no máximo 60 caracteres."]);
  });

  it('aceita local com exatamente 60 caracteres', async () => {
    const r = await pedir('POST', '/api/eventos', { token, corpo: novo({ local: 'x'.repeat(60) }) });
    assert.equal(r.status, 201);
  });

  it('recusa local só com espaços', async () => {
    const r = await pedir('POST', '/api/eventos', { token, corpo: novo({ local: '   ' }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["O local é obrigatório."]);
  });

  it('recusa vagas = 0', async () => {
    const r = await pedir('POST', '/api/eventos', { token, corpo: novo({ vagas: 0 }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["A quantidade de vagas deve ser um número inteiro entre 1 e 500."]);
  });

  it('recusa vagas = 501', async () => {
    const r = await pedir('POST', '/api/eventos', { token, corpo: novo({ vagas: 501 }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["A quantidade de vagas deve ser um número inteiro entre 1 e 500."]);
  });

  it('recusa vagas = 1.5', async () => {
    const r = await pedir('POST', '/api/eventos', { token, corpo: novo({ vagas: 1.5 }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["A quantidade de vagas deve ser um número inteiro entre 1 e 500."]);
  });

  it('recusa vagas = "3"', async () => {
    const r = await pedir('POST', '/api/eventos', { token, corpo: novo({ vagas: "3" }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["A quantidade de vagas deve ser um número inteiro entre 1 e 500."]);
  });

  it('aceita vagas = 1 (limite)', async () => {
    const r = await pedir('POST', '/api/eventos', { token, corpo: novo({ vagas: 1 }) });
    assert.equal(r.status, 201);
  });

  it('aceita vagas = 500 (limite)', async () => {
    const r = await pedir('POST', '/api/eventos', { token, corpo: novo({ vagas: 500 }) });
    assert.equal(r.status, 201);
  });

  it('recusa titulo repetido (409)', async () => {
    const r = await pedir('POST', '/api/eventos', { token, corpo: novo({ titulo: "Feira de Ciências" }) });
    assert.equal(r.status, 409);
    assert.deepEqual(r.corpo, { erro: "Já existe um evento com este título." });
  });

  it('recusa JSON quebrado (400)', async () => {
    const r = await pedir('POST', '/api/eventos', { token, texto: '{"nome": "x",' });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo, { erro: 'O corpo da requisição não é um JSON válido.' });
  });
});

describe('PUT /api/eventos/:id e DELETE /api/eventos/:id', () => {
  it('altera um evento (200)', async () => {
    const criado = await pedir('POST', '/api/eventos', { token, corpo: novo() });
    const corpo = novo();
    const r = await pedir('PUT', '/api/eventos/' + criado.corpo.id, { token, corpo });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.id, criado.corpo.id);
    for (const [campo, valor] of Object.entries(corpo)) assert.deepEqual(r.corpo[campo], valor);
  });

  it('404 ao alterar quem não existe', async () => {
    const r = await pedir('PUT', '/api/eventos/999', { token, corpo: novo() });
    assert.equal(r.status, 404);
    assert.deepEqual(r.corpo, { erro: "Evento não encontrado." });
  });

  it('400 ao alterar com dados inválidos', async () => {
    const r = await pedir('PUT', '/api/eventos/1', { token, corpo: {} });
    assert.equal(r.status, 400);
    assert.equal(r.corpo.erro, 'Dados inválidos.');
  });

  it('exclui (204, sem corpo) e depois dá 404', async () => {
    const criado = await pedir('POST', '/api/eventos', { token, corpo: novo() });
    const apagou = await pedir('DELETE', '/api/eventos/' + criado.corpo.id, { token });
    assert.equal(apagou.status, 204);
    assert.equal(apagou.corpo, null);
    const outra = await pedir('GET', '/api/eventos/' + criado.corpo.id, { token });
    assert.equal(outra.status, 404);
  });

  it('não exclui quando há inscricoes ligadas (409)', async () => {
    const r = await pedir('DELETE', '/api/eventos/1', { token });
    assert.equal(r.status, 409);
    assert.deepEqual(r.corpo, { erro: "Este evento tem inscrições registradas e não pode ser excluído." });
  });

});
