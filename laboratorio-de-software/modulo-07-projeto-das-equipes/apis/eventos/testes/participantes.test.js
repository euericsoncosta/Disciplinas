// Testes dos participantes: listar, buscar, cadastrar, alterar, excluir e os erros de cada rota.

import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { iniciar, encerrar, pedir, entrar } from './apoio.js';

let token;
before(async () => {
  await iniciar();
  token = await entrar();
});
after(encerrar);

const EXEMPLO = {"nome": "Isabela Torres Vaz", "vinculo": "Aluno", "email": "isabela.vaz@exemplo.com"};

// Um corpo válido que não repete nenhum dado único dos outros testes.
let n = 0;
function novo(extra = {}) {
  n += 1;
  return { ...EXEMPLO, email: EXEMPLO.email.slice(0, 92) + ` ${n}`, ...extra };
}

describe('GET /api/participantes', () => {
  it('lista os dados de exemplo (8)', async () => {
    const r = await pedir('GET', '/api/participantes', { token });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.length, 8);
    assert.equal(typeof r.corpo[0].id, 'number');
  });

  it('exige o token', async () => {
    const r = await pedir('GET', '/api/participantes');
    assert.equal(r.status, 401);
  });

  it('busca pelo texto', async () => {
    const r = await pedir('GET', '/api/participantes?busca=' + encodeURIComponent("Elaine"), { token });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.length, 1);
  });

  it('busca sem resultado devolve lista vazia', async () => {
    const r = await pedir('GET', '/api/participantes?busca=zzzzzz', { token });
    assert.deepEqual(r.corpo, []);
  });
});

describe('GET /api/participantes/:id', () => {
  it('devolve um participante', async () => {
    const r = await pedir('GET', '/api/participantes/1', { token });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.id, 1);
  });

  it('404 quando não existe', async () => {
    const r = await pedir('GET', '/api/participantes/999', { token });
    assert.equal(r.status, 404);
    assert.deepEqual(r.corpo, { erro: "Participante não encontrado." });
  });

  it('400 quando o id não é um número', async () => {
    const r = await pedir('GET', '/api/participantes/abc', { token });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo, { erro: 'O id deve ser um número inteiro maior que zero.' });
  });
});

describe('POST /api/participantes', () => {
  it('cadastra e devolve o registro com id novo (201)', async () => {
    const r = await pedir('POST', '/api/participantes', { token, corpo: EXEMPLO });
    assert.equal(r.status, 201);
    assert.equal(typeof r.corpo.id, 'number');
    for (const [campo, valor] of Object.entries(EXEMPLO)) assert.deepEqual(r.corpo[campo], valor);
  });

  it('recusa corpo vazio e lista todos os problemas (400)', async () => {
    const r = await pedir('POST', '/api/participantes', { token, corpo: {} });
    assert.equal(r.status, 400);
    assert.equal(r.corpo.erro, 'Dados inválidos.');
    assert.deepEqual(r.corpo.detalhes, ["O nome é obrigatório.", "O vínculo é obrigatório.", "O e-mail é obrigatório."]);
  });

  it('recusa nome grande demais (101 caracteres)', async () => {
    const r = await pedir('POST', '/api/participantes', { token, corpo: novo({ nome: 'x'.repeat(101) }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["O nome deve ter no máximo 100 caracteres."]);
  });

  it('aceita nome com exatamente 100 caracteres', async () => {
    const r = await pedir('POST', '/api/participantes', { token, corpo: novo({ nome: 'x'.repeat(100) }) });
    assert.equal(r.status, 201);
  });

  it('recusa nome só com espaços', async () => {
    const r = await pedir('POST', '/api/participantes', { token, corpo: novo({ nome: '   ' }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["O nome é obrigatório."]);
  });

  it('recusa vinculo grande demais (41 caracteres)', async () => {
    const r = await pedir('POST', '/api/participantes', { token, corpo: novo({ vinculo: 'x'.repeat(41) }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["O vínculo deve ter no máximo 40 caracteres."]);
  });

  it('aceita vinculo com exatamente 40 caracteres', async () => {
    const r = await pedir('POST', '/api/participantes', { token, corpo: novo({ vinculo: 'x'.repeat(40) }) });
    assert.equal(r.status, 201);
  });

  it('recusa vinculo só com espaços', async () => {
    const r = await pedir('POST', '/api/participantes', { token, corpo: novo({ vinculo: '   ' }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["O vínculo é obrigatório."]);
  });

  it('recusa email grande demais (101 caracteres)', async () => {
    const r = await pedir('POST', '/api/participantes', { token, corpo: novo({ email: 'x'.repeat(101) }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["O e-mail deve ter no máximo 100 caracteres."]);
  });

  it('aceita email com exatamente 100 caracteres', async () => {
    const r = await pedir('POST', '/api/participantes', { token, corpo: novo({ email: 'x'.repeat(100) }) });
    assert.equal(r.status, 201);
  });

  it('recusa email só com espaços', async () => {
    const r = await pedir('POST', '/api/participantes', { token, corpo: novo({ email: '   ' }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["O e-mail é obrigatório."]);
  });

  it('recusa email repetido (409)', async () => {
    const r = await pedir('POST', '/api/participantes', { token, corpo: novo({ email: "ana.dias@exemplo.com" }) });
    assert.equal(r.status, 409);
    assert.deepEqual(r.corpo, { erro: "Já existe um participante com este e-mail." });
  });

  it('recusa JSON quebrado (400)', async () => {
    const r = await pedir('POST', '/api/participantes', { token, texto: '{"nome": "x",' });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo, { erro: 'O corpo da requisição não é um JSON válido.' });
  });
});

describe('PUT /api/participantes/:id e DELETE /api/participantes/:id', () => {
  it('altera um participante (200)', async () => {
    const criado = await pedir('POST', '/api/participantes', { token, corpo: novo() });
    const corpo = novo();
    const r = await pedir('PUT', '/api/participantes/' + criado.corpo.id, { token, corpo });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.id, criado.corpo.id);
    for (const [campo, valor] of Object.entries(corpo)) assert.deepEqual(r.corpo[campo], valor);
  });

  it('404 ao alterar quem não existe', async () => {
    const r = await pedir('PUT', '/api/participantes/999', { token, corpo: novo() });
    assert.equal(r.status, 404);
    assert.deepEqual(r.corpo, { erro: "Participante não encontrado." });
  });

  it('400 ao alterar com dados inválidos', async () => {
    const r = await pedir('PUT', '/api/participantes/1', { token, corpo: {} });
    assert.equal(r.status, 400);
    assert.equal(r.corpo.erro, 'Dados inválidos.');
  });

  it('exclui (204, sem corpo) e depois dá 404', async () => {
    const criado = await pedir('POST', '/api/participantes', { token, corpo: novo() });
    const apagou = await pedir('DELETE', '/api/participantes/' + criado.corpo.id, { token });
    assert.equal(apagou.status, 204);
    assert.equal(apagou.corpo, null);
    const outra = await pedir('GET', '/api/participantes/' + criado.corpo.id, { token });
    assert.equal(outra.status, 404);
  });

  it('não exclui quando há inscricoes ligadas (409)', async () => {
    const r = await pedir('DELETE', '/api/participantes/1', { token });
    assert.equal(r.status, 409);
    assert.deepEqual(r.corpo, { erro: "Este participante tem inscrições registradas e não pode ser excluído." });
  });

});
