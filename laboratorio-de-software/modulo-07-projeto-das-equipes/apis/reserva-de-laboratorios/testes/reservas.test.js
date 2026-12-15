// Testes das reservas: listagem, filtros, cadastro, regras de horário, capacidade e conflito
// (nos limites), alteração, cancelamento e exclusão.

import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { iniciar, encerrar, pedir, entrar, dataDaqui } from './apoio.js';

let token;
let hoje;
before(async () => {
  await iniciar();
  token = await entrar();
  hoje = await dataDaqui(0);
});
after(encerrar);

// Reserva válida de exemplo: laboratório 3 (Redes, 20 lugares) e turma 6 (18 alunos), num dia sem nada reservado.
async function corpoValido(extra = {}) {
  return { laboratorio_id: 3, turma_id: 6, data: await dataDaqui(30), hora_inicio: '10:00', hora_fim: '12:00', finalidade: 'Aula de teste', ...extra };
}
const criar = async (extra) => pedir('POST', '/api/reservas', { token, corpo: await corpoValido(extra) });

describe('GET /api/reservas', () => {
  it('lista as 9 reservas de exemplo, por data e hora', async () => {
    const r = await pedir('GET', '/api/reservas', { token });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.length, 9);
    const chaves = r.corpo.map((x) => `${x.data} ${x.hora_inicio}`);
    assert.deepEqual(chaves, [...chaves].sort());
    assert.deepEqual(r.corpo[0].finalidade, 'Revisão para a prova');
  });

  it('cada reserva traz os nomes do laboratório, da turma e do funcionário', async () => {
    const r = await pedir('GET', '/api/reservas/1', { token });
    assert.equal(r.status, 200);
    assert.deepEqual(r.corpo, {
      id: 1, status: 'reservada', laboratorio_id: 1, laboratorio_nome: 'Laboratório de Informática 1',
      turma_id: 2, turma_nome: '2º Informática A', funcionario_id: 1, funcionario_nome: 'Helena Prado Matos',
      data: hoje, hora_inicio: '08:00', hora_fim: '10:00', finalidade: 'Aula de programação',
    });
  });

  it('filtra por data, laboratório, turma e status', async () => {
    assert.equal((await pedir('GET', `/api/reservas?data=${hoje}`, { token })).corpo.length, 3);
    assert.equal((await pedir('GET', '/api/reservas?laboratorio_id=1', { token })).corpo.length, 4);
    assert.equal((await pedir('GET', '/api/reservas?turma_id=6', { token })).corpo.length, 2);
    assert.equal((await pedir('GET', '/api/reservas?status=cancelada', { token })).corpo.length, 1);
    assert.equal((await pedir('GET', `/api/reservas?data=${hoje}&laboratorio_id=1`, { token })).corpo.length, 2);
  });

  it('filtro sem resultado devolve lista vazia', async () => {
    const r = await pedir('GET', '/api/reservas?data=2000-01-01', { token });
    assert.deepEqual(r.corpo, []);
  });

  it('recusa filtros inválidos (400)', async () => {
    assert.deepEqual((await pedir('GET', '/api/reservas?data=ontem', { token })).corpo, { erro: 'O filtro data deve estar no formato AAAA-MM-DD.' });
    assert.deepEqual((await pedir('GET', '/api/reservas?laboratorio_id=abc', { token })).corpo, { erro: 'O filtro laboratorio_id deve ser um número inteiro maior que zero.' });
    assert.deepEqual((await pedir('GET', '/api/reservas?status=feita', { token })).corpo, { erro: 'Status inválido. Use reservada ou cancelada.' });
  });

  it('exige o token', async () => {
    assert.equal((await pedir('GET', '/api/reservas')).status, 401);
  });

  it('404 e 400 na busca por id', async () => {
    assert.deepEqual((await pedir('GET', '/api/reservas/999', { token })).corpo, { erro: 'Reserva não encontrada.' });
    assert.equal((await pedir('GET', '/api/reservas/abc', { token })).status, 400);
  });
});

describe('POST /api/reservas: dados', () => {
  it('cadastra, guarda o funcionário do token e devolve 201', async () => {
    const r = await criar();
    assert.equal(r.status, 201);
    assert.equal(r.corpo.status, 'reservada');
    assert.equal(r.corpo.funcionario_nome, 'Helena Prado Matos');
    assert.equal(r.corpo.laboratorio_nome, 'Laboratório de Redes');
    assert.equal(r.corpo.hora_inicio, '10:00');
  });

  it('corpo vazio lista os 6 problemas', async () => {
    const r = await pedir('POST', '/api/reservas', { token, corpo: {} });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, [
      'O laboratório é obrigatório.', 'A turma é obrigatória.', 'A data é obrigatória.',
      'A hora de início é obrigatória.', 'A hora de término é obrigatória.', 'A finalidade é obrigatória.',
    ]);
  });

  it('recusa formatos errados', async () => {
    const r = await criar({ laboratorio_id: '1', data: '12/03/2030', hora_inicio: '8:00', hora_fim: '25:00' });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, [
      'O laboratório deve ser indicado pelo id (número inteiro maior que zero).',
      'A data deve estar no formato AAAA-MM-DD.',
      'A hora de início deve estar no formato HH:MM (de 00:00 a 23:59).',
      'A hora de término deve estar no formato HH:MM (de 00:00 a 23:59).',
    ]);
  });

  it('recusa data que não existe no calendário', async () => {
    const r = await criar({ data: '2030-02-30' });
    assert.deepEqual(r.corpo.detalhes, ['A data não existe no calendário.']);
  });

  it('finalidade: 100 caracteres passa, 101 não', async () => {
    assert.equal((await criar({ data: await dataDaqui(31), finalidade: 'x'.repeat(100) })).status, 201);
    const r = await criar({ finalidade: 'x'.repeat(101) });
    assert.deepEqual(r.corpo.detalhes, ['A finalidade deve ter no máximo 100 caracteres.']);
  });

  it('laboratório ou turma que não existem (400)', async () => {
    assert.deepEqual((await criar({ laboratorio_id: 999 })).corpo, { erro: 'O laboratório informado não existe.' });
    assert.deepEqual((await criar({ turma_id: 999 })).corpo, { erro: 'A turma informada não existe.' });
  });

  it('JSON quebrado (400)', async () => {
    const r = await pedir('POST', '/api/reservas', { token, texto: '{"data": ' });
    assert.deepEqual(r.corpo, { erro: 'O corpo da requisição não é um JSON válido.' });
  });
});

describe('POST /api/reservas: horário de funcionamento e data', () => {
  const MSG_FUNC = 'O laboratório funciona das 07:00 às 22:00.';
  it('término igual ao início ou antes dele é recusado', async () => {
    const igual = await criar({ hora_inicio: '10:00', hora_fim: '10:00' });
    assert.equal(igual.status, 400);
    assert.deepEqual(igual.corpo.detalhes, ['A hora de término deve ser depois da hora de início.']);
    const antes = await criar({ hora_inicio: '11:00', hora_fim: '10:00' });
    assert.deepEqual(antes.corpo.detalhes, ['A hora de término deve ser depois da hora de início.']);
  });

  it('06:59 não abre; 07:00 abre', async () => {
    assert.deepEqual((await criar({ hora_inicio: '06:59', hora_fim: '08:00' })).corpo.detalhes, [MSG_FUNC]);
    assert.equal((await criar({ data: await dataDaqui(32), hora_inicio: '07:00', hora_fim: '08:00' })).status, 201);
  });

  it('22:00 fecha; 22:01 não', async () => {
    assert.deepEqual((await criar({ hora_inicio: '21:00', hora_fim: '22:01' })).corpo.detalhes, [MSG_FUNC]);
    assert.equal((await criar({ data: await dataDaqui(33), hora_inicio: '21:00', hora_fim: '22:00' })).status, 201);
  });

  it('ontem não; hoje sim', async () => {
    const ontem = await criar({ data: await dataDaqui(-1) });
    assert.equal(ontem.status, 400);
    assert.deepEqual(ontem.corpo.detalhes, ['A data da reserva não pode ser antes de hoje.']);
    const agora = await criar({ data: hoje, hora_inicio: '17:00', hora_fim: '18:00' });
    assert.equal(agora.status, 201);
  });
});

describe('POST /api/reservas: capacidade', () => {
  const dia = () => dataDaqui(40);
  it('turma com exatamente a capacidade cabe (30 alunos em 30 lugares)', async () => {
    const r = await criar({ laboratorio_id: 2, turma_id: 4, data: await dia() });
    assert.equal(r.status, 201);
  });

  it('turma com 1 aluno a mais não cabe (32 alunos em 30 lugares)', async () => {
    const r = await criar({ laboratorio_id: 2, turma_id: 1, data: await dia() });
    assert.equal(r.status, 409);
    assert.deepEqual(r.corpo, { erro: 'A turma "1º Informática A" tem 32 alunos e o laboratório "Laboratório de Informática 2" comporta 30.' });
  });

  it('turma de 36 alunos não cabe nem no maior laboratório (35 lugares)', async () => {
    const r = await criar({ laboratorio_id: 1, turma_id: 5, data: await dia() });
    assert.equal(r.status, 409);
    assert.match(r.corpo.erro, /tem 36 alunos e o laboratório "Laboratório de Informática 1" comporta 35\./);
  });

  it('a capacidade é conferida antes do conflito', async () => {
    // O laboratório 2 está ocupado hoje das 14:00 às 16:00, mas a turma 1 já é recusada pela capacidade.
    const r = await criar({ laboratorio_id: 2, turma_id: 1, data: hoje, hora_inicio: '14:00', hora_fim: '16:00' });
    assert.equal(r.status, 409);
    assert.match(r.corpo.erro, /comporta 30\./);
  });
});

describe('POST /api/reservas: conflito de horário', () => {
  const MSG = (nome, ini, fim, turma, data) => `O laboratório "${nome}" já está reservado em ${data} das ${ini} às ${fim} (turma "${turma}").`;
  const NOME = 'Laboratório de Informática 1';
  const em = (extra) => criar({ laboratorio_id: 1, turma_id: 3, data: hoje, ...extra });

  it('mesmo horário: conflito, com a mensagem de quem ocupa', async () => {
    const r = await em({ hora_inicio: '08:00', hora_fim: '10:00' });
    assert.equal(r.status, 409);
    assert.deepEqual(r.corpo, { erro: MSG(NOME, '08:00', '10:00', '2º Informática A', hoje) });
  });

  it('1 minuto de sobreposição no começo (07:00 a 08:01): conflito', async () => {
    const r = await em({ hora_inicio: '07:00', hora_fim: '08:01' });
    assert.equal(r.status, 409);
    assert.deepEqual(r.corpo, { erro: MSG(NOME, '08:00', '10:00', '2º Informática A', hoje) });
  });

  it('1 minuto de sobreposição no fim (09:59 a 10:30): conflito com a primeira reserva', async () => {
    const r = await em({ hora_inicio: '09:59', hora_fim: '10:30' });
    assert.equal(r.status, 409);
    assert.match(r.corpo.erro, /das 08:00 às 10:00/);
  });

  it('reserva dentro de outra (08:30 a 09:30): conflito', async () => {
    assert.equal((await em({ hora_inicio: '08:30', hora_fim: '09:30' })).status, 409);
  });

  it('reserva que engloba outra (07:00 a 13:00): conflito', async () => {
    assert.equal((await em({ hora_inicio: '07:00', hora_fim: '13:00' })).status, 409);
  });

  it('terminar quando outra começa NÃO é conflito (07:00 a 08:00)', async () => {
    assert.equal((await em({ hora_inicio: '07:00', hora_fim: '08:00' })).status, 201);
  });

  it('começar quando outra termina NÃO é conflito (12:00 a 13:00)', async () => {
    assert.equal((await em({ hora_inicio: '12:00', hora_fim: '13:00' })).status, 201);
  });

  it('outro laboratório no mesmo horário NÃO é conflito', async () => {
    assert.equal((await criar({ laboratorio_id: 4, turma_id: 3, data: hoje, hora_inicio: '08:00', hora_fim: '10:00' })).status, 201);
  });

  it('outro dia no mesmo horário NÃO é conflito', async () => {
    assert.equal((await em({ data: await dataDaqui(1), hora_inicio: '10:00', hora_fim: '12:00' })).status, 201);
  });

  it('reserva cancelada não ocupa o horário', async () => {
    // A reserva 7 (laboratório 4, daqui a 4 dias, 08:00 a 10:00) está cancelada.
    const r = await criar({ laboratorio_id: 4, turma_id: 3, data: await dataDaqui(4), hora_inicio: '08:00', hora_fim: '10:00' });
    assert.equal(r.status, 201);
  });

  it('cancelar libera o horário', async () => {
    const dia = await dataDaqui(50);
    const a = await criar({ data: dia });
    assert.equal(a.status, 201);
    assert.equal((await criar({ data: dia })).status, 409);
    assert.equal((await pedir('PUT', `/api/reservas/${a.corpo.id}/cancelamento`, { token })).status, 200);
    assert.equal((await criar({ data: dia })).status, 201);
  });
});

describe('PUT /api/reservas/:id', () => {
  it('altera sem conflitar com ela mesma (só a finalidade)', async () => {
    const r = await pedir('PUT', '/api/reservas/1', { token, corpo: { laboratorio_id: 1, turma_id: 2, data: hoje, hora_inicio: '08:00', hora_fim: '10:00', finalidade: 'Nova finalidade' } });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.finalidade, 'Nova finalidade');
    assert.equal(r.corpo.funcionario_nome, 'Helena Prado Matos');
  });

  it('recusa mudar para um horário ocupado por outra reserva (409)', async () => {
    const r = await pedir('PUT', '/api/reservas/2', { token, corpo: { laboratorio_id: 1, turma_id: 3, data: hoje, hora_inicio: '09:00', hora_fim: '11:00', finalidade: 'Teste' } });
    assert.equal(r.status, 409);
    assert.match(r.corpo.erro, /das 08:00 às 10:00 \(turma "2º Informática A"\)/);
  });

  it('recusa trocar para uma turma que não cabe (409)', async () => {
    const r = await pedir('PUT', '/api/reservas/3', { token, corpo: { laboratorio_id: 2, turma_id: 1, data: hoje, hora_inicio: '14:00', hora_fim: '16:00', finalidade: 'Teste' } });
    assert.equal(r.status, 409);
    assert.match(r.corpo.erro, /tem 32 alunos/);
  });

  it('não altera reserva cancelada (409)', async () => {
    const r = await pedir('PUT', '/api/reservas/7', { token, corpo: await corpoValido() });
    assert.equal(r.status, 409);
    assert.deepEqual(r.corpo, { erro: 'Esta reserva foi cancelada e não pode ser alterada.' });
  });

  it('404, 400 de id e 400 de dados', async () => {
    assert.equal((await pedir('PUT', '/api/reservas/999', { token, corpo: await corpoValido() })).status, 404);
    assert.equal((await pedir('PUT', '/api/reservas/abc', { token, corpo: await corpoValido() })).status, 400);
    assert.equal((await pedir('PUT', '/api/reservas/1', { token, corpo: {} })).status, 400);
  });
});

describe('PUT /api/reservas/:id/cancelamento e DELETE /api/reservas/:id', () => {
  it('cancela uma reserva (200) e não cancela duas vezes (409)', async () => {
    const r = await pedir('PUT', '/api/reservas/5/cancelamento', { token });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.status, 'cancelada');
    const outra = await pedir('PUT', '/api/reservas/5/cancelamento', { token });
    assert.equal(outra.status, 409);
    assert.deepEqual(outra.corpo, { erro: 'Esta reserva já foi cancelada.' });
  });

  it('cancelamento de reserva que não existe (404)', async () => {
    assert.deepEqual((await pedir('PUT', '/api/reservas/999/cancelamento', { token })).corpo, { erro: 'Reserva não encontrada.' });
  });

  it('não exclui reserva ativa (409)', async () => {
    const r = await pedir('DELETE', '/api/reservas/6', { token });
    assert.equal(r.status, 409);
    assert.deepEqual(r.corpo, { erro: 'Esta reserva está ativa. Cancele a reserva antes de excluir.' });
  });

  it('exclui reserva cancelada (204) e depois dá 404', async () => {
    const r = await pedir('DELETE', '/api/reservas/7', { token });
    assert.equal(r.status, 204);
    assert.equal(r.corpo, null);
    assert.equal((await pedir('GET', '/api/reservas/7', { token })).status, 404);
  });

  it('exclusão de reserva que não existe (404)', async () => {
    assert.equal((await pedir('DELETE', '/api/reservas/999', { token })).status, 404);
  });
});
