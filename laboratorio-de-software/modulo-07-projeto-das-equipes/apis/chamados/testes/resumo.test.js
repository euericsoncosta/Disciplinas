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
    assert.deepEqual(r.corpo, { solicitantes: 6, categorias: 4, abertos: 4, em_atendimento: 3, resolvidos: 2, urgentes: 3 });
  });

  it('muda quando um chamado é atendido e outro é resolvido', async () => {
    await pedir('PUT', '/api/chamados/1/atendimento', { token });
    await pedir('PUT', '/api/chamados/2/resolucao', { token, corpo: { solucao: 'Fonte trocada.' } });
    const r = await pedir('GET', '/api/resumo', { token });
    // urgentes = prioridade alta que ainda não foi resolvida: sobram o 1 (em atendimento) e o 7.
    assert.deepEqual(r.corpo, { solicitantes: 6, categorias: 4, abertos: 3, em_atendimento: 3, resolvidos: 3, urgentes: 2 });
  });

  it('exige o token', async () => {
    assert.equal((await pedir('GET', '/api/resumo')).status, 401);
  });
});
