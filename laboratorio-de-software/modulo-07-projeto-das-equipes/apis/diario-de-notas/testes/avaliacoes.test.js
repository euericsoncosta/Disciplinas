// Testes das avaliações: os pesos de uma disciplina somam 100, no máximo (nos limites), troca de peso e exclusão.

import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { iniciar, encerrar, pedir, entrar } from './apoio.js';

let token;
before(async () => {
  await iniciar();
  token = await entrar();
});
after(encerrar);

const criar = (disciplina_id, nome, peso) => pedir('POST', '/api/avaliacoes', { token, corpo: { disciplina_id, nome, peso } });
const mensagemDaSoma = (disciplina, jaUsado, peso) =>
  `A soma dos pesos da disciplina "${disciplina}" não pode passar de 100 (já são ${jaUsado} e esta avaliação tem peso ${peso}).`;

describe('GET /api/avaliacoes', () => {
  it('lista as 9 avaliações de exemplo, com o nome da disciplina e o peso', async () => {
    const r = await pedir('GET', '/api/avaliacoes', { token });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.length, 9);
    assert.deepEqual(r.corpo[0], { id: 1, disciplina_id: 1, disciplina_nome: 'Matemática', nome: 'Prova 1', peso: 30 });
  });

  it('filtra por disciplina', async () => {
    const r = await pedir('GET', '/api/avaliacoes?disciplina_id=4', { token });
    assert.deepEqual(r.corpo.map((a) => [a.nome, a.peso]), [['Modelagem', 40], ['Consultas', 30]]);
  });

  it('recusa filtro que não é número', async () => {
    const r = await pedir('GET', '/api/avaliacoes?disciplina_id=abc', { token });
    assert.equal(r.status, 400);
    assert.equal(r.corpo.erro, 'O filtro disciplina_id deve ser um número inteiro maior que zero.');
  });

  it('devolve 404 para avaliação que não existe', async () => {
    const r = await pedir('GET', '/api/avaliacoes/999', { token });
    assert.equal(r.status, 404);
    assert.equal(r.corpo.erro, 'Avaliação não encontrada.');
  });

  it('exige o token', async () => {
    assert.equal((await pedir('GET', '/api/avaliacoes')).status, 401);
  });
});

describe('POST /api/avaliacoes: a soma dos pesos', () => {
  it('Banco de Dados soma 70: um peso de 31 passaria de 100 (409)', async () => {
    const r = await criar(4, 'Seminário', 31);
    assert.equal(r.status, 409);
    assert.equal(r.corpo.erro, mensagemDaSoma('Banco de Dados', 70, 31));
  });

  it('um peso de 30 fecha exatamente 100 (201)', async () => {
    const r = await criar(4, 'Prova final', 30);
    assert.equal(r.status, 201);
    assert.deepEqual(r.corpo, { id: 10, disciplina_id: 4, disciplina_nome: 'Banco de Dados', nome: 'Prova final', peso: 30 });
  });

  it('com a soma em 100, até um peso de 1 é recusado', async () => {
    const r = await criar(4, 'Extra', 1);
    assert.equal(r.status, 409);
    assert.equal(r.corpo.erro, mensagemDaSoma('Banco de Dados', 100, 1));
  });

  it('Matemática já soma 100: nada mais cabe', async () => {
    const r = await criar(1, 'Extra', 5);
    assert.equal(r.status, 409);
    assert.equal(r.corpo.erro, mensagemDaSoma('Matemática', 100, 5));
  });

  it('a soma é por disciplina: o peso de uma não conta na outra', async () => {
    const d = await pedir('POST', '/api/disciplinas', { token, corpo: { nome: 'Física', professor: 'Cláudio Prado Neto' } });
    assert.equal((await criar(d.corpo.id, 'Prova', 100)).status, 201);
  });

  it('peso 1 e peso 100 são aceitos em uma disciplina nova; 0 e 101 não', async () => {
    const d = await pedir('POST', '/api/disciplinas', { token, corpo: { nome: 'Química', professor: 'Cláudio Prado Neto' } });
    assert.equal((await criar(d.corpo.id, 'Prova 0', 0)).status, 400);
    assert.equal((await criar(d.corpo.id, 'Prova 101', 101)).status, 400);
    assert.equal((await criar(d.corpo.id, 'Prova 1', 1)).status, 201);
  });

  it('recusa campos faltando (400, com detalhes)', async () => {
    const r = await pedir('POST', '/api/avaliacoes', { token, corpo: {} });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ['A disciplina é obrigatória.', 'O nome é obrigatório.', 'O peso é obrigatório.']);
  });

  it('recusa peso com casas decimais ou texto', async () => {
    const decimal = await criar(1, 'Prova', 2.5);
    assert.equal(decimal.status, 400);
    assert.deepEqual(decimal.corpo.detalhes, ['O peso deve ser um número inteiro entre 1 e 100.']);
    assert.equal((await criar(1, 'Prova', '30')).status, 400);
  });

  it('recusa disciplina que não existe', async () => {
    const r = await criar(999, 'Prova', 10);
    assert.equal(r.status, 400);
    assert.equal(r.corpo.erro, 'A disciplina informada não existe.');
  });
});

describe('PUT /api/avaliacoes/:id', () => {
  it('troca o peso: a própria avaliação não conta na soma', async () => {
    // Banco de Dados: Modelagem 40 + Consultas 30 + Prova final 30 = 100. Trocar a Modelagem de 40 para 40 continua valendo.
    const mesmo = await pedir('PUT', '/api/avaliacoes/8', { token, corpo: { nome: 'Modelagem de dados', peso: 40 } });
    assert.equal(mesmo.status, 200);
    assert.equal(mesmo.corpo.nome, 'Modelagem de dados');
  });

  it('o peso novo não pode fazer a soma passar de 100', async () => {
    const r = await pedir('PUT', '/api/avaliacoes/8', { token, corpo: { nome: 'Modelagem', peso: 41 } });
    assert.equal(r.status, 409);
    assert.equal(r.corpo.erro, mensagemDaSoma('Banco de Dados', 60, 41));
  });

  it('diminuir o peso libera espaço para outra avaliação', async () => {
    assert.equal((await pedir('PUT', '/api/avaliacoes/8', { token, corpo: { nome: 'Modelagem', peso: 30 } })).status, 200);
    assert.equal((await criar(4, 'Revisão', 10)).status, 201);
    assert.equal((await criar(4, 'Revisão 2', 1)).status, 409);
  });

  it('a disciplina não muda: o campo disciplina_id é ignorado', async () => {
    const r = await pedir('PUT', '/api/avaliacoes/1', { token, corpo: { disciplina_id: 2, nome: 'Prova 1', peso: 30 } });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.disciplina_id, 1);
  });

  it('devolve 404 e 400', async () => {
    assert.equal((await pedir('PUT', '/api/avaliacoes/999', { token, corpo: { nome: 'x', peso: 10 } })).status, 404);
    const r = await pedir('PUT', '/api/avaliacoes/1', { token, corpo: {} });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ['O nome é obrigatório.', 'O peso é obrigatório.']);
  });
});

describe('DELETE /api/avaliacoes/:id', () => {
  it('recusa a avaliação que já tem notas (409)', async () => {
    const r = await pedir('DELETE', '/api/avaliacoes/1', { token });
    assert.equal(r.status, 409);
    assert.equal(r.corpo.erro, 'Esta avaliação tem notas lançadas e não pode ser excluída.');
  });

  it('exclui a avaliação sem notas (204) e a soma dos pesos volta a ter espaço', async () => {
    const d = await pedir('POST', '/api/disciplinas', { token, corpo: { nome: 'Artes', professor: 'Cláudio Prado Neto' } });
    const a = await criar(d.corpo.id, 'Trabalho', 100);
    assert.equal((await criar(d.corpo.id, 'Outro', 10)).status, 409);
    const r = await pedir('DELETE', `/api/avaliacoes/${a.corpo.id}`, { token });
    assert.equal(r.status, 204);
    assert.equal((await criar(d.corpo.id, 'Outro', 10)).status, 201);
  });

  it('devolve 404 para avaliação que não existe', async () => {
    assert.equal((await pedir('DELETE', '/api/avaliacoes/999', { token })).status, 404);
  });
});
