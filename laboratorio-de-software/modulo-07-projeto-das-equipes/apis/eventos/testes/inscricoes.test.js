// Testes das inscrições: lotação nos limites, lista de espera, ordem da fila, promoção ao cancelar
// (inclusive vários cancelamentos seguidos), repetição, cancelamento e exclusão.

import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { iniciar, encerrar, pedir, entrar } from './apoio.js';

let token;
let contador = 0;
before(async () => {
  await iniciar();
  token = await entrar();
});
after(encerrar);

const inscrever = (evento_id, participante_id) => pedir('POST', '/api/inscricoes', { token, corpo: { evento_id, participante_id } });
const cancelar = (id) => pedir('PUT', `/api/inscricoes/${id}/cancelamento`, { token });
const buscar = async (id) => (await pedir('GET', `/api/inscricoes/${id}`, { token })).corpo;
const doEvento = async (evento) => (await pedir('GET', `/api/inscricoes?evento_id=${evento}`, { token })).corpo;
const fila = async (evento) => (await doEvento(evento)).filter((i) => i.status === 'espera').map((i) => [i.id, i.posicao_na_fila]);

// Cria um evento novo com o número de vagas pedido (assim cada grupo de testes parte do zero).
async function novoEvento(vagas) {
  contador += 1;
  const r = await pedir('POST', '/api/eventos', { token, corpo: { titulo: `Evento de teste ${contador}`, local: 'Sala 1', data: '2031-01-15', vagas } });
  assert.equal(r.status, 201);
  return r.corpo.id;
}
// Cria participantes novos (um por inscrição, para os testes não esbarrarem na regra de repetição).
async function novosParticipantes(quantos) {
  const ids = [];
  for (let i = 0; i < quantos; i += 1) {
    contador += 1;
    const r = await pedir('POST', '/api/participantes', { token, corpo: { nome: `Participante ${contador}`, vinculo: 'Aluno', email: `p${contador}@exemplo.com` } });
    assert.equal(r.status, 201);
    ids.push(r.corpo.id);
  }
  return ids;
}

describe('GET /api/inscricoes', () => {
  it('lista as 9 inscrições de exemplo, na ordem do cadastro', async () => {
    const r = await pedir('GET', '/api/inscricoes', { token });
    assert.equal(r.status, 200);
    assert.deepEqual(r.corpo.map((i) => i.id), [1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });

  it('traz os nomes e a posição na fila só de quem está na espera', async () => {
    assert.deepEqual(await buscar(4), {
      id: 4, status: 'espera', evento_id: 1, evento_titulo: 'Feira de Ciências', participante_id: 4, participante_nome: 'Davi Lima Barreto',
      funcionario_id: 1, funcionario_nome: 'Marta Oliveira Santos', posicao_na_fila: 1,
    });
    assert.equal((await buscar(5)).posicao_na_fila, 2);
    assert.equal((await buscar(1)).posicao_na_fila, null);
    assert.equal((await buscar(7)).posicao_na_fila, null);
  });

  it('filtra por situação, evento e participante', async () => {
    assert.equal((await pedir('GET', '/api/inscricoes?status=confirmada', { token })).corpo.length, 6);
    assert.equal((await pedir('GET', '/api/inscricoes?status=espera', { token })).corpo.length, 2);
    assert.equal((await pedir('GET', '/api/inscricoes?status=cancelada', { token })).corpo.length, 1);
    assert.equal((await pedir('GET', '/api/inscricoes?evento_id=1', { token })).corpo.length, 5);
    assert.equal((await pedir('GET', '/api/inscricoes?participante_id=1', { token })).corpo.length, 2);
    assert.equal((await pedir('GET', '/api/inscricoes?evento_id=1&status=espera', { token })).corpo.length, 2);
  });

  it('recusa filtros inválidos (400)', async () => {
    assert.deepEqual((await pedir('GET', '/api/inscricoes?status=feita', { token })).corpo, { erro: 'Status inválido. Use confirmada, espera ou cancelada.' });
    assert.deepEqual((await pedir('GET', '/api/inscricoes?evento_id=abc', { token })).corpo, { erro: 'O filtro evento_id deve ser um número inteiro maior que zero.' });
  });

  it('exige o token, e dá 404 e 400 na busca por id', async () => {
    assert.equal((await pedir('GET', '/api/inscricoes')).status, 401);
    assert.deepEqual((await pedir('GET', '/api/inscricoes/999', { token })).corpo, { erro: 'Inscrição não encontrada.' });
    assert.equal((await pedir('GET', '/api/inscricoes/abc', { token })).status, 400);
  });
});

describe('POST /api/inscricoes: dados e repetição', () => {
  it('inscreve em evento com vaga: confirmada, com o funcionário do token', async () => {
    const r = await inscrever(4, 1);
    assert.equal(r.status, 201);
    assert.equal(r.corpo.status, 'confirmada');
    assert.equal(r.corpo.posicao_na_fila, null);
    assert.equal(r.corpo.funcionario_nome, 'Marta Oliveira Santos');
    assert.equal(r.corpo.evento_titulo, 'Sarau Literário');
  });

  it('recusa campos faltando (400, com detalhes) e ids que não existem (400)', async () => {
    const r = await pedir('POST', '/api/inscricoes', { token, corpo: {} });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ['O evento é obrigatório.', 'O participante é obrigatório.']);
    assert.deepEqual((await inscrever(999, 1)).corpo, { erro: 'O evento informado não existe.' });
    assert.deepEqual((await inscrever(1, 999)).corpo, { erro: 'O participante informado não existe.' });
  });

  it('recusa inscrição repetida, confirmada ou na espera (409)', async () => {
    assert.deepEqual((await inscrever(4, 1)).corpo, { erro: 'O participante "Ana Clara Dias" já está inscrito no evento "Sarau Literário".' });
    const naEspera = await inscrever(1, 4);
    assert.equal(naEspera.status, 409, 'Davi já está na fila do evento 1');
  });

  it('quem cancelou pode se inscrever de novo', async () => {
    const [p] = await novosParticipantes(1);
    const e = await novoEvento(5);
    const a = await inscrever(e, p);
    assert.equal((await cancelar(a.corpo.id)).status, 200);
    const b = await inscrever(e, p);
    assert.equal(b.status, 201);
    assert.ok(b.corpo.id > a.corpo.id);
  });
});

describe('lotação: o limite de vagas', () => {
  it('a última vaga ainda é confirmada; a seguinte vai para a espera', async () => {
    const e = await novoEvento(2);
    const [p1, p2, p3, p4] = await novosParticipantes(4);
    assert.equal((await inscrever(e, p1)).corpo.status, 'confirmada');
    const ultima = await inscrever(e, p2);
    assert.equal(ultima.corpo.status, 'confirmada', 'com 2 vagas, a segunda inscrição ainda cabe');
    const primeiraEspera = await inscrever(e, p3);
    assert.equal(primeiraEspera.status, 201);
    assert.equal(primeiraEspera.corpo.status, 'espera');
    assert.equal(primeiraEspera.corpo.posicao_na_fila, 1);
    assert.equal((await inscrever(e, p4)).corpo.posicao_na_fila, 2);
  });

  it('um evento de 1 vaga: a primeira é confirmada e a segunda espera', async () => {
    const e = await novoEvento(1);
    const [p1, p2] = await novosParticipantes(2);
    assert.equal((await inscrever(e, p1)).corpo.status, 'confirmada');
    assert.equal((await inscrever(e, p2)).corpo.status, 'espera');
  });

  it('o evento de exemplo já lotado manda a nova inscrição para o fim da fila', async () => {
    const r = await inscrever(1, 6);
    assert.equal(r.corpo.status, 'espera');
    assert.equal(r.corpo.posicao_na_fila, 3);
  });

  it('a lotação aparece no evento: confirmadas e na_espera', async () => {
    const e = (await pedir('GET', '/api/eventos/1', { token })).corpo;
    assert.equal(e.vagas, 3);
    assert.equal(e.confirmadas, 3);
    assert.equal(e.na_espera, 3);
  });
});

describe('cancelamento promove o primeiro da fila', () => {
  it('cancelar uma confirmada promove o primeiro da espera, e os outros avançam', async () => {
    const e = await novoEvento(1);
    const [a, b, c, d] = await novosParticipantes(4);
    const ia = (await inscrever(e, a)).corpo.id;
    const ib = (await inscrever(e, b)).corpo.id;
    const ic = (await inscrever(e, c)).corpo.id;
    const id = (await inscrever(e, d)).corpo.id;
    assert.deepEqual(await fila(e), [[ib, 1], [ic, 2], [id, 3]]);
    const r = await cancelar(ia);
    assert.equal(r.status, 200);
    assert.equal(r.corpo.status, 'cancelada');
    assert.equal((await buscar(ib)).status, 'confirmada', 'o primeiro da fila foi promovido');
    assert.equal((await buscar(ib)).posicao_na_fila, null);
    assert.deepEqual(await fila(e), [[ic, 1], [id, 2]]);
  });

  it('vários cancelamentos seguidos promovem um de cada vez, na ordem da fila', async () => {
    const e = await novoEvento(3);
    const ps = await novosParticipantes(6);
    const ids = [];
    for (const p of ps) ids.push((await inscrever(e, p)).corpo.id);
    assert.deepEqual(ids.slice(0, 3).map(() => 'confirmada'), ['confirmada', 'confirmada', 'confirmada']);
    assert.deepEqual(await fila(e), [[ids[3], 1], [ids[4], 2], [ids[5], 3]]);
    // Três cancelamentos seguidos das confirmadas: entram, nesta ordem, os três da fila.
    await cancelar(ids[0]);
    assert.deepEqual((await doEvento(e)).filter((i) => i.status === 'confirmada').map((i) => i.id), [ids[1], ids[2], ids[3]]);
    await cancelar(ids[1]);
    assert.deepEqual((await doEvento(e)).filter((i) => i.status === 'confirmada').map((i) => i.id), [ids[2], ids[3], ids[4]]);
    await cancelar(ids[2]);
    assert.deepEqual((await doEvento(e)).filter((i) => i.status === 'confirmada').map((i) => i.id), [ids[3], ids[4], ids[5]]);
    assert.deepEqual(await fila(e), []);
    // Com a fila vazia, mais um cancelamento só abre uma vaga.
    await cancelar(ids[3]);
    assert.equal((await doEvento(e)).filter((i) => i.status === 'confirmada').length, 2);
    // E a vaga aberta volta a ser confirmada para a próxima inscrição.
    const [novo] = await novosParticipantes(1);
    assert.equal((await inscrever(e, novo)).corpo.status, 'confirmada');
  });

  it('cancelar quem está na espera só o tira da fila: ninguém é promovido', async () => {
    const e = await novoEvento(1);
    const [a, b, c, d] = await novosParticipantes(4);
    const ia = (await inscrever(e, a)).corpo.id;
    const ib = (await inscrever(e, b)).corpo.id;
    const ic = (await inscrever(e, c)).corpo.id;
    const id = (await inscrever(e, d)).corpo.id;
    await cancelar(ib);
    assert.equal((await buscar(ia)).status, 'confirmada');
    assert.equal((await buscar(ic)).status, 'espera');
    assert.deepEqual(await fila(e), [[ic, 1], [id, 2]]);
  });

  it('quem cancela e volta a se inscrever entra no fim da fila', async () => {
    const e = await novoEvento(1);
    const [a, b, c] = await novosParticipantes(3);
    await inscrever(e, a);
    const ib = (await inscrever(e, b)).corpo.id;
    const ic = (await inscrever(e, c)).corpo.id;
    await cancelar(ib);
    const volta = await inscrever(e, b);
    assert.equal(volta.corpo.status, 'espera');
    assert.deepEqual(await fila(e), [[ic, 1], [volta.corpo.id, 2]]);
  });

  it('a promoção é só do mesmo evento', async () => {
    const e1 = await novoEvento(1);
    const e2 = await novoEvento(1);
    const [a, b, c, d] = await novosParticipantes(4);
    const a1 = (await inscrever(e1, a)).corpo.id;
    await inscrever(e1, b);
    await inscrever(e2, c);
    const d2 = (await inscrever(e2, d)).corpo.id;
    await cancelar(a1);
    assert.equal((await buscar(d2)).status, 'espera', 'a fila do outro evento não muda');
  });

  it('recusa cancelar de novo (409), id que não existe (404) e id inválido (400)', async () => {
    assert.deepEqual((await cancelar(7)).corpo, { erro: 'Esta inscrição já foi cancelada.' });
    assert.equal((await cancelar(999)).status, 404);
    assert.equal((await cancelar('abc')).status, 400);
  });
});

describe('DELETE /api/inscricoes/:id', () => {
  it('exclui inscrição cancelada (204) e depois dá 404', async () => {
    assert.equal((await pedir('DELETE', '/api/inscricoes/7', { token })).status, 204);
    assert.equal((await pedir('GET', '/api/inscricoes/7', { token })).status, 404);
  });

  it('recusa excluir inscrição confirmada ou na espera (409)', async () => {
    const esperado = { erro: 'Esta inscrição está ativa. Cancele a inscrição antes de excluir.' };
    assert.deepEqual((await pedir('DELETE', '/api/inscricoes/2', { token })).corpo, esperado);
    assert.deepEqual((await pedir('DELETE', '/api/inscricoes/5', { token })).corpo, esperado);
    assert.equal((await pedir('DELETE', '/api/inscricoes/999', { token })).status, 404);
  });

  it('o evento e o participante com inscrições não podem ser excluídos', async () => {
    assert.equal((await pedir('DELETE', '/api/eventos/1', { token })).status, 409);
    assert.equal((await pedir('DELETE', '/api/participantes/1', { token })).status, 409);
  });
});
