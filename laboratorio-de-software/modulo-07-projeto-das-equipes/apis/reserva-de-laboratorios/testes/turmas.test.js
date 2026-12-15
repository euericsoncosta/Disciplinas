// Testes das turmas: listar, buscar, cadastrar, alterar, excluir e os erros de cada rota.

import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { iniciar, encerrar, pedir, entrar } from './apoio.js';

let token;
before(async () => {
  await iniciar();
  token = await entrar();
});
after(encerrar);

const EXEMPLO = {"nome": "3º Administração A", "curso": "Administração", "quantidade_alunos": 26};

// Um corpo válido que não repete nenhum dado único dos outros testes.
let n = 0;
function novo(extra = {}) {
  n += 1;
  return { ...EXEMPLO, nome: EXEMPLO.nome.slice(0, 52) + ` ${n}`, ...extra };
}

describe('GET /api/turmas', () => {
  it('lista os dados de exemplo (6)', async () => {
    const r = await pedir('GET', '/api/turmas', { token });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.length, 6);
    assert.equal(typeof r.corpo[0].id, 'number');
  });

  it('exige o token', async () => {
    const r = await pedir('GET', '/api/turmas');
    assert.equal(r.status, 401);
  });

  it('busca pelo texto', async () => {
    const r = await pedir('GET', '/api/turmas?busca=' + encodeURIComponent("Enfermagem"), { token });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.length, 1);
  });

  it('busca sem resultado devolve lista vazia', async () => {
    const r = await pedir('GET', '/api/turmas?busca=zzzzzz', { token });
    assert.deepEqual(r.corpo, []);
  });
});

describe('GET /api/turmas/:id', () => {
  it('devolve uma turma', async () => {
    const r = await pedir('GET', '/api/turmas/1', { token });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.id, 1);
  });

  it('404 quando não existe', async () => {
    const r = await pedir('GET', '/api/turmas/999', { token });
    assert.equal(r.status, 404);
    assert.deepEqual(r.corpo, { erro: "Turma não encontrada." });
  });

  it('400 quando o id não é um número', async () => {
    const r = await pedir('GET', '/api/turmas/abc', { token });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo, { erro: 'O id deve ser um número inteiro maior que zero.' });
  });
});

describe('POST /api/turmas', () => {
  it('cadastra e devolve o registro com id novo (201)', async () => {
    const r = await pedir('POST', '/api/turmas', { token, corpo: EXEMPLO });
    assert.equal(r.status, 201);
    assert.equal(typeof r.corpo.id, 'number');
    for (const [campo, valor] of Object.entries(EXEMPLO)) assert.deepEqual(r.corpo[campo], valor);
  });

  it('recusa corpo vazio e lista todos os problemas (400)', async () => {
    const r = await pedir('POST', '/api/turmas', { token, corpo: {} });
    assert.equal(r.status, 400);
    assert.equal(r.corpo.erro, 'Dados inválidos.');
    assert.deepEqual(r.corpo.detalhes, ["O nome é obrigatório.", "O curso é obrigatório.", "A quantidade de alunos é obrigatória."]);
  });

  it('recusa nome grande demais (61 caracteres)', async () => {
    const r = await pedir('POST', '/api/turmas', { token, corpo: novo({ nome: 'x'.repeat(61) }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["O nome deve ter no máximo 60 caracteres."]);
  });

  it('aceita nome com exatamente 60 caracteres', async () => {
    const r = await pedir('POST', '/api/turmas', { token, corpo: novo({ nome: 'x'.repeat(60) }) });
    assert.equal(r.status, 201);
  });

  it('recusa nome só com espaços', async () => {
    const r = await pedir('POST', '/api/turmas', { token, corpo: novo({ nome: '   ' }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["O nome é obrigatório."]);
  });

  it('recusa curso grande demais (61 caracteres)', async () => {
    const r = await pedir('POST', '/api/turmas', { token, corpo: novo({ curso: 'x'.repeat(61) }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["O curso deve ter no máximo 60 caracteres."]);
  });

  it('aceita curso com exatamente 60 caracteres', async () => {
    const r = await pedir('POST', '/api/turmas', { token, corpo: novo({ curso: 'x'.repeat(60) }) });
    assert.equal(r.status, 201);
  });

  it('recusa curso só com espaços', async () => {
    const r = await pedir('POST', '/api/turmas', { token, corpo: novo({ curso: '   ' }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["O curso é obrigatório."]);
  });

  it('recusa quantidade_alunos = 0', async () => {
    const r = await pedir('POST', '/api/turmas', { token, corpo: novo({ quantidade_alunos: 0 }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["A quantidade de alunos deve ser um número inteiro entre 1 e 60."]);
  });

  it('recusa quantidade_alunos = 61', async () => {
    const r = await pedir('POST', '/api/turmas', { token, corpo: novo({ quantidade_alunos: 61 }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["A quantidade de alunos deve ser um número inteiro entre 1 e 60."]);
  });

  it('recusa quantidade_alunos = 1.5', async () => {
    const r = await pedir('POST', '/api/turmas', { token, corpo: novo({ quantidade_alunos: 1.5 }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["A quantidade de alunos deve ser um número inteiro entre 1 e 60."]);
  });

  it('recusa quantidade_alunos = "3"', async () => {
    const r = await pedir('POST', '/api/turmas', { token, corpo: novo({ quantidade_alunos: "3" }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["A quantidade de alunos deve ser um número inteiro entre 1 e 60."]);
  });

  it('aceita quantidade_alunos = 1 (limite)', async () => {
    const r = await pedir('POST', '/api/turmas', { token, corpo: novo({ quantidade_alunos: 1 }) });
    assert.equal(r.status, 201);
  });

  it('aceita quantidade_alunos = 60 (limite)', async () => {
    const r = await pedir('POST', '/api/turmas', { token, corpo: novo({ quantidade_alunos: 60 }) });
    assert.equal(r.status, 201);
  });

  it('recusa nome repetido (409)', async () => {
    const r = await pedir('POST', '/api/turmas', { token, corpo: novo({ nome: "1º Informática A" }) });
    assert.equal(r.status, 409);
    assert.deepEqual(r.corpo, { erro: "Já existe uma turma com este nome." });
  });

  it('recusa JSON quebrado (400)', async () => {
    const r = await pedir('POST', '/api/turmas', { token, texto: '{"nome": "x",' });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo, { erro: 'O corpo da requisição não é um JSON válido.' });
  });
});

describe('PUT /api/turmas/:id e DELETE /api/turmas/:id', () => {
  it('altera uma turma (200)', async () => {
    const criado = await pedir('POST', '/api/turmas', { token, corpo: novo() });
    const corpo = novo();
    const r = await pedir('PUT', '/api/turmas/' + criado.corpo.id, { token, corpo });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.id, criado.corpo.id);
    for (const [campo, valor] of Object.entries(corpo)) assert.deepEqual(r.corpo[campo], valor);
  });

  it('404 ao alterar quem não existe', async () => {
    const r = await pedir('PUT', '/api/turmas/999', { token, corpo: novo() });
    assert.equal(r.status, 404);
    assert.deepEqual(r.corpo, { erro: "Turma não encontrada." });
  });

  it('400 ao alterar com dados inválidos', async () => {
    const r = await pedir('PUT', '/api/turmas/1', { token, corpo: {} });
    assert.equal(r.status, 400);
    assert.equal(r.corpo.erro, 'Dados inválidos.');
  });

  it('exclui (204, sem corpo) e depois dá 404', async () => {
    const criado = await pedir('POST', '/api/turmas', { token, corpo: novo() });
    const apagou = await pedir('DELETE', '/api/turmas/' + criado.corpo.id, { token });
    assert.equal(apagou.status, 204);
    assert.equal(apagou.corpo, null);
    const outra = await pedir('GET', '/api/turmas/' + criado.corpo.id, { token });
    assert.equal(outra.status, 404);
  });

  it('não exclui quando há reservas ligadas (409)', async () => {
    const r = await pedir('DELETE', '/api/turmas/2', { token });
    assert.equal(r.status, 409);
    assert.deepEqual(r.corpo, { erro: "Esta turma tem reservas registradas e não pode ser excluída." });
  });

});
