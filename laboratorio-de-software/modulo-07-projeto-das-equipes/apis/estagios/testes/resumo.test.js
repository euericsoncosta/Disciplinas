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
    assert.deepEqual(r.corpo, { alunos: 6, empresas: 4, vagas_abertas: 5, vagas_preenchidas: 1, ativas: 5, aprovadas: 2 });
  });

  it('muda quando uma vaga é preenchida e uma candidatura é aprovada', async () => {
    // A vaga 2 (1 lugar) tem a candidatura 4 ativa: aprovar enche a vaga.
    await pedir('PUT', '/api/candidaturas/4/aprovacao', { token });
    const r = await pedir('GET', '/api/resumo', { token });
    assert.deepEqual(r.corpo, { alunos: 6, empresas: 4, vagas_abertas: 4, vagas_preenchidas: 2, ativas: 4, aprovadas: 3 });
  });

  it('exige o token', async () => {
    assert.equal((await pedir('GET', '/api/resumo')).status, 401);
  });
});
