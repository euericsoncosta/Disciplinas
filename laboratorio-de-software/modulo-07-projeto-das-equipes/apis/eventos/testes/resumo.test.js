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
    assert.deepEqual(r.corpo, { eventos: 4, participantes: 8, confirmadas: 6, na_espera: 2, canceladas: 1, lotados: 1 });
  });

  it('muda quando uma confirmada é cancelada: o primeiro da fila é promovido', async () => {
    await pedir('PUT', '/api/inscricoes/1/cancelamento', { token });
    const r = await pedir('GET', '/api/resumo', { token });
    // A inscrição 1 foi cancelada e a 4 (primeira da fila) foi promovida: o evento 1 continua lotado.
    assert.deepEqual(r.corpo, { eventos: 4, participantes: 8, confirmadas: 6, na_espera: 1, canceladas: 2, lotados: 1 });
  });

  it('um evento deixa de estar lotado quando a fila acaba', async () => {
    await pedir('PUT', '/api/inscricoes/5/cancelamento', { token });
    await pedir('PUT', '/api/inscricoes/2/cancelamento', { token });
    const r = await pedir('GET', '/api/resumo', { token });
    assert.deepEqual(r.corpo, { eventos: 4, participantes: 8, confirmadas: 5, na_espera: 0, canceladas: 4, lotados: 0 });
  });

  it('exige o token', async () => {
    assert.equal((await pedir('GET', '/api/resumo')).status, 401);
  });
});
