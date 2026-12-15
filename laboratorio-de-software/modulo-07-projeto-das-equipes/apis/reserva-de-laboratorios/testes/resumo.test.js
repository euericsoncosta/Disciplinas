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
    assert.deepEqual(r.corpo, {
      laboratorios: 4,
      turmas: 6,
      ativas: 7,
      hoje: 3,
      proximos_7_dias: 4,
      canceladas: 1,
    });
  });

  it('muda quando uma reserva é cancelada', async () => {
    await pedir('PUT', '/api/reservas/4/cancelamento', { token });
    const r = await pedir('GET', '/api/resumo', { token });
    assert.deepEqual(r.corpo, { laboratorios: 4, turmas: 6, ativas: 6, hoje: 3, proximos_7_dias: 3, canceladas: 2 });
  });

  it('exige o token', async () => {
    const r = await pedir('GET', '/api/resumo');
    assert.equal(r.status, 401);
  });
});
