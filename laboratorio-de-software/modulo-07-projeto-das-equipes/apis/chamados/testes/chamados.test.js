// Testes dos chamados: listagem (ordem pela prioridade), filtros, cadastro e as mudanças de situação.
// Cada mudança permitida e cada mudança recusada tem o seu teste.

import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { iniciar, encerrar, pedir, entrar } from './apoio.js';

let token;
before(async () => {
  await iniciar();
  token = await entrar();
});
after(encerrar);

const corpoValido = (extra = {}) => ({
  solicitante_id: 4, categoria_id: 1, titulo: 'Rede lenta no laboratório', descricao: 'A internet do laboratório está muito lenta.', prioridade: 'media', ...extra,
});
const abrir = (extra) => pedir('POST', '/api/chamados', { token, corpo: corpoValido(extra) });
const atender = (id) => pedir('PUT', `/api/chamados/${id}/atendimento`, { token });
const resolver = (id, corpo = { solucao: 'Problema resolvido.' }) => pedir('PUT', `/api/chamados/${id}/resolucao`, { token, corpo });
const buscar = async (id) => (await pedir('GET', `/api/chamados/${id}`, { token })).corpo;

describe('GET /api/chamados', () => {
  it('lista os 9 chamados de exemplo, com a prioridade alta primeiro e depois pelo id', async () => {
    const r = await pedir('GET', '/api/chamados', { token });
    assert.equal(r.status, 200);
    assert.deepEqual(r.corpo.map((c) => c.id), [1, 2, 7, 3, 4, 9, 5, 6, 8]);
    assert.deepEqual(r.corpo.map((c) => c.prioridade), ['alta', 'alta', 'alta', 'media', 'media', 'media', 'baixa', 'baixa', 'baixa']);
  });

  it('cada chamado traz os nomes do solicitante, da categoria, de quem registrou e de quem atende', async () => {
    assert.deepEqual(await buscar(2), {
      id: 2, status: 'em_atendimento', prioridade: 'alta', titulo: 'Computador não liga',
      descricao: 'O computador da coordenação não liga, nem a luz acende.', solucao: null,
      solicitante_id: 2, solicitante_nome: 'Roberto Alves Cunha', categoria_id: 2, categoria_nome: 'Computadores',
      funcionario_id: 1, funcionario_nome: 'Renato Cavalcante Souza', atendido_por: 2, atendido_por_nome: 'Juliana Barros Lopes',
    });
    const aberto = await buscar(1);
    assert.equal(aberto.atendido_por, null);
    assert.equal(aberto.atendido_por_nome, null);
    assert.equal((await buscar(4)).solucao, 'Senha redefinida pelo suporte.');
  });

  it('filtra por situação, prioridade, solicitante e categoria', async () => {
    assert.equal((await pedir('GET', '/api/chamados?status=aberto', { token })).corpo.length, 4);
    assert.equal((await pedir('GET', '/api/chamados?status=em_atendimento', { token })).corpo.length, 3);
    assert.equal((await pedir('GET', '/api/chamados?status=resolvido', { token })).corpo.length, 2);
    assert.equal((await pedir('GET', '/api/chamados?prioridade=alta', { token })).corpo.length, 3);
    assert.equal((await pedir('GET', '/api/chamados?solicitante_id=2', { token })).corpo.length, 2);
    assert.equal((await pedir('GET', '/api/chamados?categoria_id=1', { token })).corpo.length, 3);
    assert.equal((await pedir('GET', '/api/chamados?status=aberto&prioridade=alta', { token })).corpo.length, 1);
  });

  it('recusa filtros inválidos (400)', async () => {
    assert.deepEqual((await pedir('GET', '/api/chamados?status=feito', { token })).corpo, { erro: 'Status inválido. Use aberto, em_atendimento ou resolvido.' });
    assert.deepEqual((await pedir('GET', '/api/chamados?prioridade=urgente', { token })).corpo, { erro: 'Prioridade inválida. Use baixa, media ou alta.' });
    assert.deepEqual((await pedir('GET', '/api/chamados?solicitante_id=abc', { token })).corpo, { erro: 'O filtro solicitante_id deve ser um número inteiro maior que zero.' });
  });

  it('exige o token, e dá 404 e 400 na busca por id', async () => {
    assert.equal((await pedir('GET', '/api/chamados')).status, 401);
    assert.deepEqual((await pedir('GET', '/api/chamados/999', { token })).corpo, { erro: 'Chamado não encontrado.' });
    assert.equal((await pedir('GET', '/api/chamados/abc', { token })).status, 400);
  });
});

describe('POST /api/chamados', () => {
  it('cadastra como aberto, guarda o funcionário do token e devolve 201', async () => {
    const r = await abrir();
    assert.equal(r.status, 201);
    assert.equal(r.corpo.status, 'aberto');
    assert.equal(r.corpo.solucao, null);
    assert.equal(r.corpo.atendido_por, null);
    assert.equal(r.corpo.funcionario_nome, 'Renato Cavalcante Souza');
    assert.equal(r.corpo.solicitante_nome, 'Tiago Ribeiro Neves');
    assert.equal(r.corpo.categoria_nome, 'Rede e internet');
  });

  it('aceita cada uma das três prioridades', async () => {
    for (const prioridade of ['baixa', 'media', 'alta']) {
      assert.equal((await abrir({ prioridade })).corpo.prioridade, prioridade);
    }
  });

  it('recusa campos faltando (400, com detalhes)', async () => {
    const r = await pedir('POST', '/api/chamados', { token, corpo: {} });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, [
      'O solicitante é obrigatório.', 'A categoria é obrigatória.',
      'O título é obrigatório.', 'A descrição é obrigatória.', 'A prioridade é obrigatória.',
    ]);
  });

  it('recusa prioridade inválida, título e descrição longos demais', async () => {
    assert.deepEqual((await abrir({ prioridade: 'urgente' })).corpo.detalhes, ['A prioridade deve ser baixa, media ou alta.']);
    assert.deepEqual((await abrir({ titulo: 'x'.repeat(101) })).corpo.detalhes, ['O título deve ter no máximo 100 caracteres.']);
    assert.equal((await abrir({ titulo: 'x'.repeat(100) })).status, 201);
    assert.deepEqual((await abrir({ descricao: 'x'.repeat(301) })).corpo.detalhes, ['A descrição deve ter no máximo 300 caracteres.']);
    assert.equal((await abrir({ descricao: 'x'.repeat(300) })).status, 201);
  });

  it('recusa solicitante e categoria que não existem (400)', async () => {
    assert.deepEqual((await abrir({ solicitante_id: 999 })).corpo, { erro: 'O solicitante informado não existe.' });
    assert.deepEqual((await abrir({ categoria_id: 999 })).corpo, { erro: 'A categoria informada não existe.' });
  });
});

describe('aberto -> em atendimento (PUT /api/chamados/:id/atendimento)', () => {
  it('inicia o atendimento e guarda quem atende', async () => {
    const r = await atender(1);
    assert.equal(r.status, 200);
    assert.equal(r.corpo.status, 'em_atendimento');
    assert.equal(r.corpo.atendido_por, 1);
    assert.equal(r.corpo.atendido_por_nome, 'Renato Cavalcante Souza');
  });

  it('recusa quando o chamado já está em atendimento ou resolvido (409)', async () => {
    assert.deepEqual((await atender(1)).corpo, { erro: 'Só um chamado aberto pode entrar em atendimento. Este chamado está em atendimento.' });
    assert.deepEqual((await atender(2)).corpo, { erro: 'Só um chamado aberto pode entrar em atendimento. Este chamado está em atendimento.' });
    assert.deepEqual((await atender(4)).corpo, { erro: 'Só um chamado aberto pode entrar em atendimento. Este chamado está resolvido.' });
  });

  it('404 e 400', async () => {
    assert.equal((await atender(999)).status, 404);
    assert.equal((await atender('abc')).status, 400);
  });
});

describe('em atendimento -> resolvido (PUT /api/chamados/:id/resolucao)', () => {
  it('resolve e guarda a solução', async () => {
    const r = await resolver(2, { solucao: 'Fonte do computador trocada.' });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.status, 'resolvido');
    assert.equal(r.corpo.solucao, 'Fonte do computador trocada.');
    assert.equal(r.corpo.atendido_por_nome, 'Juliana Barros Lopes', 'quem atende continua o mesmo');
  });

  it('a solução é obrigatória (400) e o chamado continua em atendimento', async () => {
    assert.deepEqual((await resolver(6, {})).corpo.detalhes, ['A solução é obrigatória.']);
    assert.deepEqual((await resolver(6, { solucao: '   ' })).corpo.detalhes, ['A solução é obrigatória.']);
    assert.deepEqual((await resolver(6, { solucao: 'x'.repeat(301) })).corpo.detalhes, ['A solução deve ter no máximo 300 caracteres.']);
    assert.equal((await buscar(6)).status, 'em_atendimento');
    assert.equal((await resolver(6, { solucao: 'x'.repeat(300) })).status, 200);
  });

  it('recusa resolver chamado aberto ou já resolvido (409), mesmo com a solução', async () => {
    assert.deepEqual((await resolver(3)).corpo, { erro: 'Só um chamado em atendimento pode ser resolvido. Este chamado está aberto.' });
    assert.deepEqual((await resolver(4)).corpo, { erro: 'Só um chamado em atendimento pode ser resolvido. Este chamado está resolvido.' });
    assert.equal((await buscar(3)).status, 'aberto');
  });

  it('a conferência da situação vem antes da conferência da solução', async () => {
    assert.equal((await resolver(3, {})).status, 409);
  });

  it('404 e 400', async () => {
    assert.equal((await resolver(999)).status, 404);
    assert.equal((await resolver('abc')).status, 400);
  });
});

describe('o chamado resolvido não muda mais', () => {
  it('não volta para atendimento, não é alterado e não é excluído', async () => {
    assert.equal((await atender(8)).status, 409);
    assert.equal((await resolver(8)).status, 409);
    const alterar = await pedir('PUT', '/api/chamados/8', { token, corpo: corpoValido() });
    assert.deepEqual(alterar.corpo, { erro: 'Só um chamado aberto pode ser alterado. Este chamado está resolvido.' });
    assert.deepEqual((await pedir('DELETE', '/api/chamados/8', { token })).corpo, { erro: 'Só um chamado aberto pode ser excluído. Este chamado está resolvido.' });
    assert.equal((await buscar(8)).status, 'resolvido');
  });
});

describe('PUT e DELETE só valem para chamado aberto', () => {
  it('altera um chamado aberto (200)', async () => {
    const r = await pedir('PUT', '/api/chamados/3', { token, corpo: corpoValido({ titulo: 'Papel enroscado (alterado)', prioridade: 'alta' }) });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.titulo, 'Papel enroscado (alterado)');
    assert.equal(r.corpo.prioridade, 'alta');
    assert.equal(r.corpo.status, 'aberto');
  });

  it('recusa alterar chamado em atendimento (409) e dados inválidos (400)', async () => {
    assert.deepEqual((await pedir('PUT', '/api/chamados/7', { token, corpo: corpoValido() })).corpo, { erro: 'Só um chamado aberto pode ser alterado. Este chamado está em atendimento.' });
    assert.equal((await pedir('PUT', '/api/chamados/5', { token, corpo: {} })).status, 400);
    assert.equal((await pedir('PUT', '/api/chamados/999', { token, corpo: corpoValido() })).status, 404);
  });

  it('exclui um chamado aberto (204, sem corpo) e depois dá 404', async () => {
    const r = await pedir('DELETE', '/api/chamados/9', { token });
    assert.equal(r.status, 204);
    assert.equal((await pedir('GET', '/api/chamados/9', { token })).status, 404);
  });

  it('recusa excluir chamado em atendimento (409) e chamado que não existe (404)', async () => {
    assert.deepEqual((await pedir('DELETE', '/api/chamados/7', { token })).corpo, { erro: 'Só um chamado aberto pode ser excluído. Este chamado está em atendimento.' });
    assert.equal((await pedir('DELETE', '/api/chamados/999', { token })).status, 404);
  });
});

describe('o ciclo completo e as cadastros ligados', () => {
  it('abrir, atender e resolver um chamado novo, e a lista acompanha', async () => {
    const novo = await abrir({ prioridade: 'alta' });
    assert.equal(novo.status, 201);
    assert.equal((await atender(novo.corpo.id)).corpo.status, 'em_atendimento');
    const fim = await resolver(novo.corpo.id, { solucao: 'Roteador reiniciado.' });
    assert.equal(fim.corpo.status, 'resolvido');
    const lista = (await pedir('GET', '/api/chamados?status=resolvido', { token })).corpo.map((c) => c.id);
    assert.ok(lista.includes(novo.corpo.id));
  });

  it('o solicitante e a categoria com chamados não podem ser excluídos', async () => {
    assert.equal((await pedir('DELETE', '/api/solicitantes/1', { token })).status, 409);
    assert.equal((await pedir('DELETE', '/api/categorias/1', { token })).status, 409);
  });
});
