// Testes das rotas de alunos.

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
  nome: 'Teste da Silva',
  matricula: '2026900',
  email: 'teste.silva@exemplo.com',
  curso: 'Informática',
  serie: '1º ano',
};

describe('alunos', () => {
  it('GET lista os 12 alunos em ordem de nome', async () => {
    const r = await pedir('GET', '/api/alunos', { token });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.length, 12);
    assert.deepEqual(r.corpo[0], {
      id: 1,
      nome: 'Ana Souza',
      matricula: '2026001',
      email: 'ana.souza@exemplo.com',
      curso: 'Informática',
      serie: '1º ano',
    });
    const nomes = r.corpo.map((aluno) => aluno.nome);
    assert.deepEqual(nomes, [...nomes].sort((a, b) => a.localeCompare(b, 'pt-BR')));
  });

  it('GET ?busca= procura no nome e na matrícula', async () => {
    const porNome = await pedir('GET', '/api/alunos?busca=souza', { token });
    assert.deepEqual(porNome.corpo.map((a) => a.id), [1]);
    const porMatricula = await pedir('GET', '/api/alunos?busca=2026002', { token });
    assert.deepEqual(porMatricula.corpo.map((a) => a.id), [2]);
    const nada = await pedir('GET', '/api/alunos?busca=zzzz', { token });
    assert.deepEqual(nada.corpo, []);
  });

  it('GET /:id devolve um aluno', async () => {
    const r = await pedir('GET', '/api/alunos/2', { token });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.nome, 'Bruno Lima');
  });

  it('GET /:id que não existe: 404', async () => {
    const r = await pedir('GET', '/api/alunos/999', { token });
    assert.equal(r.status, 404);
    assert.deepEqual(r.corpo, { erro: 'Aluno não encontrado.' });
  });

  it('id que não é número: 400', async () => {
    for (const id of ['abc', '0', '-1', '1.5']) {
      const r = await pedir('GET', `/api/alunos/${id}`, { token });
      assert.equal(r.status, 400, id);
      assert.deepEqual(r.corpo, { erro: 'O id deve ser um número inteiro maior que zero.' });
    }
  });

  it('POST cadastra e devolve 201 com o id', async () => {
    const r = await pedir('POST', '/api/alunos', { token, corpo: novo });
    assert.equal(r.status, 201);
    assert.deepEqual(r.corpo, { id: 13, ...novo });
  });

  it('POST tira os espaços e aceita aluno sem e-mail', async () => {
    const r = await pedir('POST', '/api/alunos', {
      token,
      corpo: { ...novo, nome: '  Sem Email  ', matricula: '2026901', email: '' },
    });
    assert.equal(r.status, 201);
    assert.equal(r.corpo.nome, 'Sem Email');
    assert.equal(r.corpo.email, null);
  });

  it('POST sem os campos: 400 com todos os problemas', async () => {
    const r = await pedir('POST', '/api/alunos', { token, corpo: {} });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo, {
      erro: 'Dados inválidos.',
      detalhes: ['O nome é obrigatório.', 'A matrícula é obrigatória.', 'O curso é obrigatório.', 'A série é obrigatória.'],
    });
  });

  it('POST com e-mail inválido e nome comprido: 400', async () => {
    const r = await pedir('POST', '/api/alunos', {
      token,
      corpo: { ...novo, nome: 'x'.repeat(101), email: 'errado' },
    });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ['O nome deve ter no máximo 100 caracteres.', 'O e-mail não é válido.']);
  });

  it('POST com matrícula repetida: 409', async () => {
    const r = await pedir('POST', '/api/alunos', { token, corpo: { ...novo, email: 'outro@exemplo.com' } });
    assert.equal(r.status, 409);
    assert.deepEqual(r.corpo, { erro: 'Já existe um aluno com esta matrícula.' });
  });

  it('POST com e-mail repetido: 409', async () => {
    const r = await pedir('POST', '/api/alunos', { token, corpo: { ...novo, matricula: '2026999' } });
    assert.equal(r.status, 409);
    assert.deepEqual(r.corpo, { erro: 'Já existe um aluno com este e-mail.' });
  });

  it('PUT altera todos os campos', async () => {
    const r = await pedir('PUT', '/api/alunos/13', { token, corpo: { ...novo, serie: '2º ano' } });
    assert.equal(r.status, 200);
    assert.deepEqual(r.corpo, { id: 13, ...novo, serie: '2º ano' });
  });

  it('PUT pode manter a própria matrícula e e-mail', async () => {
    const r = await pedir('PUT', '/api/alunos/13', { token, corpo: novo });
    assert.equal(r.status, 200);
  });

  it('PUT com matrícula de outro aluno: 409', async () => {
    const r = await pedir('PUT', '/api/alunos/13', { token, corpo: { ...novo, matricula: '2026001' } });
    assert.equal(r.status, 409);
  });

  it('PUT com dados faltando: 400', async () => {
    const r = await pedir('PUT', '/api/alunos/13', { token, corpo: { nome: 'Só o nome' } });
    assert.equal(r.status, 400);
    assert.equal(r.corpo.detalhes.length, 3);
  });

  it('PUT em aluno que não existe: 404', async () => {
    const r = await pedir('PUT', '/api/alunos/999', { token, corpo: novo });
    assert.equal(r.status, 404);
  });

  it('DELETE de aluno com empréstimos: 409', async () => {
    const r = await pedir('DELETE', '/api/alunos/1', { token });
    assert.equal(r.status, 409);
    assert.deepEqual(r.corpo, { erro: 'Este aluno tem empréstimos registrados e não pode ser excluído.' });
  });

  it('DELETE exclui e devolve 204 sem corpo', async () => {
    const r = await pedir('DELETE', '/api/alunos/13', { token });
    assert.equal(r.status, 204);
    assert.equal(r.corpo, null);
    const depois = await pedir('GET', '/api/alunos/13', { token });
    assert.equal(depois.status, 404);
  });

  it('DELETE de aluno que não existe: 404', async () => {
    const r = await pedir('DELETE', '/api/alunos/13', { token });
    assert.equal(r.status, 404);
  });
});
