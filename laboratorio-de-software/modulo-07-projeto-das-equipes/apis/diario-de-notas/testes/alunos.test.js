// Testes dos alunos: listar, buscar, cadastrar, alterar, excluir e os erros de cada rota.

import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { iniciar, encerrar, pedir, entrar } from './apoio.js';

let token;
before(async () => {
  await iniciar();
  token = await entrar();
});
after(encerrar);

const EXEMPLO = {"nome": "Gabriela Teles Moraes", "matricula": "20260207", "turma": "2º Informática A"};

// Um corpo válido que não repete nenhum dado único dos outros testes.
let n = 0;
function novo(extra = {}) {
  n += 1;
  return { ...EXEMPLO, matricula: EXEMPLO.matricula.slice(0, 12) + ` ${n}`, ...extra };
}

describe('GET /api/alunos', () => {
  it('lista os dados de exemplo (6)', async () => {
    const r = await pedir('GET', '/api/alunos', { token });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.length, 6);
    assert.equal(typeof r.corpo[0].id, 'number');
  });

  it('exige o token', async () => {
    const r = await pedir('GET', '/api/alunos');
    assert.equal(r.status, 401);
  });

  it('busca pelo texto', async () => {
    const r = await pedir('GET', '/api/alunos?busca=' + encodeURIComponent("Ferraz"), { token });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.length, 1);
  });

  it('busca sem resultado devolve lista vazia', async () => {
    const r = await pedir('GET', '/api/alunos?busca=zzzzzz', { token });
    assert.deepEqual(r.corpo, []);
  });
});

describe('GET /api/alunos/:id', () => {
  it('devolve um aluno', async () => {
    const r = await pedir('GET', '/api/alunos/1', { token });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.id, 1);
  });

  it('404 quando não existe', async () => {
    const r = await pedir('GET', '/api/alunos/999', { token });
    assert.equal(r.status, 404);
    assert.deepEqual(r.corpo, { erro: "Aluno não encontrado." });
  });

  it('400 quando o id não é um número', async () => {
    const r = await pedir('GET', '/api/alunos/abc', { token });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo, { erro: 'O id deve ser um número inteiro maior que zero.' });
  });
});

describe('POST /api/alunos', () => {
  it('cadastra e devolve o registro com id novo (201)', async () => {
    const r = await pedir('POST', '/api/alunos', { token, corpo: EXEMPLO });
    assert.equal(r.status, 201);
    assert.equal(typeof r.corpo.id, 'number');
    for (const [campo, valor] of Object.entries(EXEMPLO)) assert.deepEqual(r.corpo[campo], valor);
  });

  it('recusa corpo vazio e lista todos os problemas (400)', async () => {
    const r = await pedir('POST', '/api/alunos', { token, corpo: {} });
    assert.equal(r.status, 400);
    assert.equal(r.corpo.erro, 'Dados inválidos.');
    assert.deepEqual(r.corpo.detalhes, ["O nome é obrigatório.", "A matrícula é obrigatória.", "A turma é obrigatória."]);
  });

  it('recusa nome grande demais (101 caracteres)', async () => {
    const r = await pedir('POST', '/api/alunos', { token, corpo: novo({ nome: 'x'.repeat(101) }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["O nome deve ter no máximo 100 caracteres."]);
  });

  it('aceita nome com exatamente 100 caracteres', async () => {
    const r = await pedir('POST', '/api/alunos', { token, corpo: novo({ nome: 'x'.repeat(100) }) });
    assert.equal(r.status, 201);
  });

  it('recusa nome só com espaços', async () => {
    const r = await pedir('POST', '/api/alunos', { token, corpo: novo({ nome: '   ' }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["O nome é obrigatório."]);
  });

  it('recusa matricula grande demais (21 caracteres)', async () => {
    const r = await pedir('POST', '/api/alunos', { token, corpo: novo({ matricula: 'x'.repeat(21) }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["A matrícula deve ter no máximo 20 caracteres."]);
  });

  it('aceita matricula com exatamente 20 caracteres', async () => {
    const r = await pedir('POST', '/api/alunos', { token, corpo: novo({ matricula: 'x'.repeat(20) }) });
    assert.equal(r.status, 201);
  });

  it('recusa matricula só com espaços', async () => {
    const r = await pedir('POST', '/api/alunos', { token, corpo: novo({ matricula: '   ' }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["A matrícula é obrigatória."]);
  });

  it('recusa turma grande demais (41 caracteres)', async () => {
    const r = await pedir('POST', '/api/alunos', { token, corpo: novo({ turma: 'x'.repeat(41) }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["A turma deve ter no máximo 40 caracteres."]);
  });

  it('aceita turma com exatamente 40 caracteres', async () => {
    const r = await pedir('POST', '/api/alunos', { token, corpo: novo({ turma: 'x'.repeat(40) }) });
    assert.equal(r.status, 201);
  });

  it('recusa turma só com espaços', async () => {
    const r = await pedir('POST', '/api/alunos', { token, corpo: novo({ turma: '   ' }) });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ["A turma é obrigatória."]);
  });

  it('recusa matricula repetido (409)', async () => {
    const r = await pedir('POST', '/api/alunos', { token, corpo: novo({ matricula: "20260201" }) });
    assert.equal(r.status, 409);
    assert.deepEqual(r.corpo, { erro: "Já existe um aluno com esta matrícula." });
  });

  it('recusa JSON quebrado (400)', async () => {
    const r = await pedir('POST', '/api/alunos', { token, texto: '{"nome": "x",' });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo, { erro: 'O corpo da requisição não é um JSON válido.' });
  });
});

describe('PUT /api/alunos/:id e DELETE /api/alunos/:id', () => {
  it('altera um aluno (200)', async () => {
    const criado = await pedir('POST', '/api/alunos', { token, corpo: novo() });
    const corpo = novo();
    const r = await pedir('PUT', '/api/alunos/' + criado.corpo.id, { token, corpo });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.id, criado.corpo.id);
    for (const [campo, valor] of Object.entries(corpo)) assert.deepEqual(r.corpo[campo], valor);
  });

  it('404 ao alterar quem não existe', async () => {
    const r = await pedir('PUT', '/api/alunos/999', { token, corpo: novo() });
    assert.equal(r.status, 404);
    assert.deepEqual(r.corpo, { erro: "Aluno não encontrado." });
  });

  it('400 ao alterar com dados inválidos', async () => {
    const r = await pedir('PUT', '/api/alunos/1', { token, corpo: {} });
    assert.equal(r.status, 400);
    assert.equal(r.corpo.erro, 'Dados inválidos.');
  });

  it('exclui (204, sem corpo) e depois dá 404', async () => {
    const criado = await pedir('POST', '/api/alunos', { token, corpo: novo() });
    const apagou = await pedir('DELETE', '/api/alunos/' + criado.corpo.id, { token });
    assert.equal(apagou.status, 204);
    assert.equal(apagou.corpo, null);
    const outra = await pedir('GET', '/api/alunos/' + criado.corpo.id, { token });
    assert.equal(outra.status, 404);
  });

  it('não exclui quando há notas ligadas (409)', async () => {
    const r = await pedir('DELETE', '/api/alunos/1', { token });
    assert.equal(r.status, 409);
    assert.deepEqual(r.corpo, { erro: "Este aluno tem notas lançadas e não pode ser excluído." });
  });

});
