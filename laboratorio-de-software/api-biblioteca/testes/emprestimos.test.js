// Testes dos empréstimos: cadastro, filtros e todas as mudanças de status.
//
//   agendado   --retirada-->  emprestado
//   emprestado --devolucao--> devolvido

import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { iniciar, encerrar, pedir, entrar, dataDaqui } from './apoio.js';

let token;
let hoje;
let amanha;
let ontem;
let daquiSete;
before(async () => {
  await iniciar();
  token = await entrar();
  hoje = await dataDaqui(0);
  amanha = await dataDaqui(1);
  ontem = await dataDaqui(-1);
  daquiSete = await dataDaqui(7);
});
after(encerrar);

const ids = (lista) => lista.map((emprestimo) => emprestimo.id);

describe('listar e buscar', () => {
  it('GET lista os 10 empréstimos com todos os campos', async () => {
    const r = await pedir('GET', '/api/emprestimos', { token });
    assert.equal(r.status, 200);
    assert.deepEqual(ids(r.corpo), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    assert.deepEqual(Object.keys(r.corpo[0]), [
      'id', 'status', 'atrasado', 'aluno_id', 'aluno_nome', 'livro_id', 'livro_titulo',
      'funcionario_id', 'funcionario_nome', 'data_retirada_prevista', 'data_emprestimo',
      'data_devolucao_prevista', 'data_devolucao',
    ]);
  });

  it('atrasado é true ou false', async () => {
    const r = await pedir('GET', '/api/emprestimos', { token });
    const atrasados = r.corpo.filter((emprestimo) => emprestimo.atrasado === true);
    assert.deepEqual(ids(atrasados), [7, 8]);
    assert.ok(r.corpo.every((emprestimo) => typeof emprestimo.atrasado === 'boolean'));
  });

  it('filtro ?status=', async () => {
    const esperado = { agendado: [9, 10], emprestado: [5, 6, 7, 8], devolvido: [1, 2, 3, 4], atrasado: [7, 8] };
    for (const [status, lista] of Object.entries(esperado)) {
      const r = await pedir('GET', `/api/emprestimos?status=${status}`, { token });
      assert.deepEqual(ids(r.corpo), lista, status);
    }
  });

  it('status inválido no filtro: 400', async () => {
    const r = await pedir('GET', '/api/emprestimos?status=perdido', { token });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo, { erro: 'Status inválido. Use agendado, emprestado, devolvido ou atrasado.' });
  });

  it('?busca= procura no nome do aluno e no título do livro', async () => {
    const porAluno = await pedir('GET', '/api/emprestimos?busca=isabela', { token });
    assert.deepEqual(ids(porAluno.corpo), [7]);
    const porLivro = await pedir('GET', '/api/emprestimos?busca=farol&status=atrasado', { token });
    assert.deepEqual(ids(porLivro.corpo), [7]);
  });

  it('GET /:id, 404 e id inválido', async () => {
    const r = await pedir('GET', '/api/emprestimos/9', { token });
    assert.equal(r.corpo.status, 'agendado');
    assert.equal(r.corpo.data_retirada_prevista, amanha);
    assert.deepEqual((await pedir('GET', '/api/emprestimos/99', { token })).corpo, { erro: 'Empréstimo não encontrado.' });
    assert.equal((await pedir('GET', '/api/emprestimos/x', { token })).status, 400);
  });
});

describe('cadastrar', () => {
  it('emprestado: data de hoje e devolução em 7 dias; funcionário vem do token', async () => {
    const tokenDoPaulo = await entrar('paulo.sales@exemplo.com', 'biblioteca123');
    const r = await pedir('POST', '/api/emprestimos', {
      token: tokenDoPaulo,
      corpo: { aluno_id: 1, livro_id: 1, status: 'emprestado' },
    });
    assert.equal(r.status, 201);
    assert.equal(r.corpo.id, 11);
    assert.equal(r.corpo.status, 'emprestado');
    assert.equal(r.corpo.atrasado, false);
    assert.equal(r.corpo.funcionario_id, 2);
    assert.equal(r.corpo.data_emprestimo, hoje);
    assert.equal(r.corpo.data_devolucao_prevista, daquiSete);
    assert.equal(r.corpo.data_retirada_prevista, null);
    assert.equal(r.corpo.data_devolucao, null);
  });

  it('emprestado com data de devolução escolhida', async () => {
    const r = await pedir('POST', '/api/emprestimos', {
      token,
      corpo: { aluno_id: 2, livro_id: 1, status: 'emprestado', data_devolucao_prevista: amanha },
    });
    assert.equal(r.status, 201);
    assert.equal(r.corpo.data_devolucao_prevista, amanha);
  });

  it('agendado: guarda a data de retirada prevista', async () => {
    const r = await pedir('POST', '/api/emprestimos', {
      token,
      corpo: { aluno_id: 3, livro_id: 15, status: 'agendado', data_retirada_prevista: amanha },
    });
    assert.equal(r.status, 201);
    assert.equal(r.corpo.status, 'agendado');
    assert.equal(r.corpo.data_retirada_prevista, amanha);
    assert.equal(r.corpo.data_emprestimo, null);
  });

  it('agendamento ocupa o exemplar: o livro 15 (1 exemplar) fica indisponível', async () => {
    const livro = await pedir('GET', '/api/livros/15', { token });
    assert.equal(livro.corpo.disponiveis, 0);
    const r = await pedir('POST', '/api/emprestimos', { token, corpo: { aluno_id: 4, livro_id: 15, status: 'emprestado' } });
    assert.equal(r.status, 409);
    assert.deepEqual(r.corpo, { erro: 'Não há exemplar disponível deste livro.' });
  });

  it('sem dados: 400 com todos os problemas', async () => {
    const r = await pedir('POST', '/api/emprestimos', { token, corpo: {} });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, [
      'O aluno é obrigatório.',
      'O livro é obrigatório.',
      'O status é obrigatório: agendado ou emprestado.',
    ]);
  });

  it('status devolvido não pode ser cadastrado: 400', async () => {
    const r = await pedir('POST', '/api/emprestimos', { token, corpo: { aluno_id: 1, livro_id: 2, status: 'devolvido' } });
    assert.deepEqual(r.corpo.detalhes, ['O status de um novo empréstimo deve ser agendado ou emprestado.']);
  });

  it('agendado sem data, com data mal escrita ou que não existe: 400', async () => {
    const casos = [
      [undefined, 'A data de retirada prevista é obrigatória.'],
      ['10/12/2026', 'A data de retirada prevista deve estar no formato AAAA-MM-DD.'],
      ['2026-02-30', 'A data de retirada prevista não existe no calendário.'],
      [ontem, 'A data de retirada prevista não pode ser antes de hoje.'],
    ];
    for (const [data, mensagem] of casos) {
      const r = await pedir('POST', '/api/emprestimos', {
        token,
        corpo: { aluno_id: 1, livro_id: 2, status: 'agendado', data_retirada_prevista: data },
      });
      assert.equal(r.status, 400, mensagem);
      assert.deepEqual(r.corpo.detalhes, [mensagem]);
    }
  });

  it('emprestado com devolução prevista antes de hoje: 400', async () => {
    const r = await pedir('POST', '/api/emprestimos', {
      token,
      corpo: { aluno_id: 1, livro_id: 2, status: 'emprestado', data_devolucao_prevista: ontem },
    });
    assert.deepEqual(r.corpo.detalhes, ['A data de devolução prevista não pode ser antes de hoje.']);
  });

  it('aluno ou livro que não existe: 400', async () => {
    const semAluno = await pedir('POST', '/api/emprestimos', { token, corpo: { aluno_id: 99, livro_id: 2, status: 'emprestado' } });
    assert.equal(semAluno.status, 400);
    assert.deepEqual(semAluno.corpo, { erro: 'O aluno informado não existe.' });
    const semLivro = await pedir('POST', '/api/emprestimos', { token, corpo: { aluno_id: 1, livro_id: 99, status: 'emprestado' } });
    assert.deepEqual(semLivro.corpo, { erro: 'O livro informado não existe.' });
  });

  it('livro sem exemplar disponível: 409', async () => {
    const r = await pedir('POST', '/api/emprestimos', { token, corpo: { aluno_id: 1, livro_id: 6, status: 'agendado', data_retirada_prevista: amanha } });
    assert.equal(r.status, 409);
  });
});

describe('retirada: agendado -> emprestado', () => {
  it('registra a retirada com devolução em 7 dias', async () => {
    const r = await pedir('PUT', '/api/emprestimos/9/retirada', { token });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.status, 'emprestado');
    assert.equal(r.corpo.data_emprestimo, hoje);
    assert.equal(r.corpo.data_devolucao_prevista, daquiSete);
    assert.equal(r.corpo.data_retirada_prevista, amanha, 'a data agendada continua guardada');
  });

  it('aceita a data de devolução prevista no corpo', async () => {
    const r = await pedir('PUT', '/api/emprestimos/10/retirada', { token, corpo: { data_devolucao_prevista: amanha } });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.data_devolucao_prevista, amanha);
  });

  it('retirada de novo (já emprestado): 409', async () => {
    const r = await pedir('PUT', '/api/emprestimos/9/retirada', { token });
    assert.equal(r.status, 409);
    assert.deepEqual(r.corpo, { erro: 'Este livro já foi retirado.' });
  });

  it('retirada de empréstimo devolvido: 409', async () => {
    const r = await pedir('PUT', '/api/emprestimos/1/retirada', { token });
    assert.equal(r.status, 409);
    assert.deepEqual(r.corpo, { erro: 'Este empréstimo já foi devolvido.' });
  });

  it('retirada com data inválida: 400; de empréstimo que não existe: 404', async () => {
    const criado = await pedir('POST', '/api/emprestimos', { token, corpo: { aluno_id: 5, livro_id: 2, status: 'agendado', data_retirada_prevista: hoje } });
    const id = criado.corpo.id;
    const passada = await pedir('PUT', `/api/emprestimos/${id}/retirada`, { token, corpo: { data_devolucao_prevista: ontem } });
    assert.equal(passada.status, 400);
    const malEscrita = await pedir('PUT', `/api/emprestimos/${id}/retirada`, { token, corpo: { data_devolucao_prevista: 'amanhã' } });
    assert.equal(malEscrita.status, 400);
    assert.equal((await pedir('PUT', '/api/emprestimos/99/retirada', { token })).status, 404);
  });
});

describe('devolução: emprestado -> devolvido', () => {
  it('registra a devolução e o exemplar volta a ficar disponível', async () => {
    const antes = (await pedir('GET', '/api/livros/6', { token })).corpo.disponiveis;
    const r = await pedir('PUT', '/api/emprestimos/7/devolucao', { token });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.status, 'devolvido');
    assert.equal(r.corpo.data_devolucao, hoje);
    assert.equal(r.corpo.atrasado, false);
    const depois = (await pedir('GET', '/api/livros/6', { token })).corpo.disponiveis;
    assert.equal(depois, antes + 1);
  });

  it('devolução de agendado (ainda não retirado): 409', async () => {
    const criado = await pedir('POST', '/api/emprestimos', { token, corpo: { aluno_id: 6, livro_id: 3, status: 'agendado', data_retirada_prevista: amanha } });
    const r = await pedir('PUT', `/api/emprestimos/${criado.corpo.id}/devolucao`, { token });
    assert.equal(r.status, 409);
    assert.deepEqual(r.corpo, { erro: 'Este livro ainda não foi retirado. Registre a retirada antes da devolução.' });
  });

  it('devolução de novo (já devolvido): 409', async () => {
    const r = await pedir('PUT', '/api/emprestimos/7/devolucao', { token });
    assert.equal(r.status, 409);
    assert.deepEqual(r.corpo, { erro: 'Este empréstimo já foi devolvido.' });
  });

  it('devolução de empréstimo que não existe: 404', async () => {
    assert.equal((await pedir('PUT', '/api/emprestimos/99/devolucao', { token })).status, 404);
  });
});

describe('alterar (PUT /api/emprestimos/:id)', () => {
  let agendado;
  before(async () => {
    const r = await pedir('POST', '/api/emprestimos', {
      token,
      corpo: { aluno_id: 7, livro_id: 12, status: 'agendado', data_retirada_prevista: amanha },
    });
    agendado = r.corpo.id;
  });

  it('agendado: muda aluno, livro e data de retirada', async () => {
    const r = await pedir('PUT', `/api/emprestimos/${agendado}`, {
      token,
      corpo: { aluno_id: 8, livro_id: 13, data_retirada_prevista: hoje },
    });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.aluno_id, 8);
    assert.equal(r.corpo.livro_id, 13);
    assert.equal(r.corpo.data_retirada_prevista, hoje);
  });

  it('agendado: aceita o mesmo status no corpo', async () => {
    const r = await pedir('PUT', `/api/emprestimos/${agendado}`, {
      token,
      corpo: { aluno_id: 8, livro_id: 13, data_retirada_prevista: amanha, status: 'agendado' },
    });
    assert.equal(r.status, 200);
  });

  it('agendado: trocar para livro sem exemplar: 409', async () => {
    const r = await pedir('PUT', `/api/emprestimos/${agendado}`, {
      token,
      corpo: { aluno_id: 8, livro_id: 11, data_retirada_prevista: amanha },
    });
    assert.equal(r.status, 409);
  });

  it('agendado: data passada ou faltando: 400; aluno que não existe: 400', async () => {
    const passada = await pedir('PUT', `/api/emprestimos/${agendado}`, { token, corpo: { aluno_id: 8, livro_id: 13, data_retirada_prevista: ontem } });
    assert.equal(passada.status, 400);
    const faltando = await pedir('PUT', `/api/emprestimos/${agendado}`, { token, corpo: { aluno_id: 8, livro_id: 13 } });
    assert.deepEqual(faltando.corpo.detalhes, ['A data de retirada prevista é obrigatória.']);
    const semAluno = await pedir('PUT', `/api/emprestimos/${agendado}`, { token, corpo: { aluno_id: 99, livro_id: 13, data_retirada_prevista: amanha } });
    assert.deepEqual(semAluno.corpo, { erro: 'O aluno informado não existe.' });
  });

  it('mudar o status por esta rota: 409', async () => {
    const r = await pedir('PUT', `/api/emprestimos/${agendado}`, {
      token,
      corpo: { aluno_id: 8, livro_id: 13, data_retirada_prevista: amanha, status: 'emprestado' },
    });
    assert.equal(r.status, 409);
    assert.deepEqual(r.corpo, {
      erro: 'O status não muda por esta rota. Use PUT /api/emprestimos/:id/retirada ou PUT /api/emprestimos/:id/devolucao.',
    });
  });

  it('emprestado: muda só a data de devolução prevista (deixa de estar atrasado)', async () => {
    const r = await pedir('PUT', '/api/emprestimos/8', { token, corpo: { data_devolucao_prevista: daquiSete } });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.data_devolucao_prevista, daquiSete);
    assert.equal(r.corpo.atrasado, false);
  });

  it('emprestado: aceita aluno e livro iguais aos atuais', async () => {
    const r = await pedir('PUT', '/api/emprestimos/8', { token, corpo: { aluno_id: 10, livro_id: 11, data_devolucao_prevista: daquiSete } });
    assert.equal(r.status, 200);
  });

  it('emprestado: trocar aluno ou livro: 409', async () => {
    const r = await pedir('PUT', '/api/emprestimos/8', { token, corpo: { aluno_id: 1, livro_id: 11, data_devolucao_prevista: daquiSete } });
    assert.equal(r.status, 409);
    assert.deepEqual(r.corpo, {
      erro: 'Depois da retirada não é possível trocar o aluno nem o livro. Só a data de devolução prevista pode mudar.',
    });
  });

  it('emprestado: data passada ou faltando: 400', async () => {
    assert.equal((await pedir('PUT', '/api/emprestimos/8', { token, corpo: { data_devolucao_prevista: ontem } })).status, 400);
    const faltando = await pedir('PUT', '/api/emprestimos/8', { token, corpo: {} });
    assert.deepEqual(faltando.corpo.detalhes, ['A data de devolução prevista é obrigatória.']);
  });

  it('devolvido: não pode ser alterado: 409', async () => {
    const r = await pedir('PUT', '/api/emprestimos/1', { token, corpo: { data_devolucao_prevista: amanha } });
    assert.equal(r.status, 409);
    assert.deepEqual(r.corpo, { erro: 'Este empréstimo já foi devolvido e não pode ser alterado.' });
  });

  it('empréstimo que não existe: 404', async () => {
    assert.equal((await pedir('PUT', '/api/emprestimos/99', { token, corpo: {} })).status, 404);
  });
});

describe('excluir', () => {
  it('agendado: exclui (cancela o agendamento) e libera o exemplar', async () => {
    const criado = await pedir('POST', '/api/emprestimos', { token, corpo: { aluno_id: 9, livro_id: 9, status: 'agendado', data_retirada_prevista: amanha } });
    const antes = (await pedir('GET', '/api/livros/9', { token })).corpo.disponiveis;
    const r = await pedir('DELETE', `/api/emprestimos/${criado.corpo.id}`, { token });
    assert.equal(r.status, 204);
    const depois = (await pedir('GET', '/api/livros/9', { token })).corpo.disponiveis;
    assert.equal(depois, antes + 1);
  });

  it('emprestado: 409', async () => {
    const r = await pedir('DELETE', '/api/emprestimos/6', { token });
    assert.equal(r.status, 409);
    assert.deepEqual(r.corpo, { erro: 'Este livro está com o aluno. Registre a devolução antes de excluir.' });
  });

  it('devolvido: exclui; de novo: 404', async () => {
    assert.equal((await pedir('DELETE', '/api/emprestimos/2', { token })).status, 204);
    assert.equal((await pedir('DELETE', '/api/emprestimos/2', { token })).status, 404);
  });
});
