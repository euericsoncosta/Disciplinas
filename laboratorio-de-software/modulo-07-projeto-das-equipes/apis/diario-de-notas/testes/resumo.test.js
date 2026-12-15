// Testes do resumo do painel (GET /api/resumo).

import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { iniciar, encerrar, pedir, entrar } from './apoio.js';

let token;
before(async () => {
  await iniciar();
  token = await entrar();
});
after(encerrar);

describe('GET /api/resumo', () => {
  it('traz os totais do painel com os dados de exemplo', async () => {
    const r = await pedir('GET', '/api/resumo', { token });
    assert.equal(r.status, 200);
    assert.deepEqual(r.corpo, { alunos: 6, disciplinas: 4, avaliacoes: 9, notas: 31, pesos_incompletos: 1, sem_nota: 1 });
  });

  it('lançar a primeira nota de um aluno tira ele de "sem nota"', async () => {
    await pedir('POST', '/api/notas', { token, corpo: { aluno_id: 5, avaliacao_id: 1, valor: 7.5 } });
    const r = await pedir('GET', '/api/resumo', { token });
    assert.deepEqual(r.corpo, { alunos: 6, disciplinas: 4, avaliacoes: 9, notas: 32, pesos_incompletos: 1, sem_nota: 0 });
  });

  it('completar os pesos de Banco de Dados zera "pesos incompletos"', async () => {
    await pedir('POST', '/api/avaliacoes', { token, corpo: { disciplina_id: 4, nome: 'Prova final', peso: 30 } });
    const r = await pedir('GET', '/api/resumo', { token });
    assert.deepEqual(r.corpo, { alunos: 6, disciplinas: 4, avaliacoes: 10, notas: 32, pesos_incompletos: 0, sem_nota: 0 });
  });

  it('uma disciplina nova, sem avaliações, também conta como pesos incompletos (soma 0)', async () => {
    await pedir('POST', '/api/disciplinas', { token, corpo: { nome: 'Física', professor: 'Cláudio Prado Neto' } });
    const r = await pedir('GET', '/api/resumo', { token });
    assert.equal(r.corpo.pesos_incompletos, 1);
    assert.equal(r.corpo.disciplinas, 5);
  });

  it('exige o token', async () => {
    assert.equal((await pedir('GET', '/api/resumo')).status, 401);
  });
});
