// Testes da rota GET /api, que diz qual API está respondendo.

import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { iniciar, encerrar, pedir } from './apoio.js';

before(iniciar);
after(encerrar);

describe('GET /api', () => {
  it('diz qual API é, sem precisar de token', async () => {
    const r = await pedir('GET', '/api');
    assert.equal(r.status, 200);
    assert.deepEqual(Object.keys(r.corpo), ['api', 'titulo', 'porta']);
    assert.equal(r.corpo.api, "reserva-de-laboratorios");
    assert.equal(r.corpo.titulo, "Reserva de Laboratórios");
  });
});
