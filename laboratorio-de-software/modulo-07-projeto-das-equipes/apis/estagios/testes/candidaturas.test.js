// Testes das candidaturas: listagem, filtros, cadastro e as regras (vaga preenchida, repetição, limite de 3),
// aprovação (a vaga fecha), cancelamento e exclusão, nos limites.

import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { iniciar, encerrar, pedir, entrar } from './apoio.js';

let token;
before(async () => {
  await iniciar();
  token = await entrar();
});
after(encerrar);

const candidatar = (aluno_id, vaga_id) => pedir('POST', '/api/candidaturas', { token, corpo: { aluno_id, vaga_id } });
const aprovar = (id) => pedir('PUT', `/api/candidaturas/${id}/aprovacao`, { token });
const cancelar = (id) => pedir('PUT', `/api/candidaturas/${id}/cancelamento`, { token });
const buscar = async (id) => (await pedir('GET', `/api/candidaturas/${id}`, { token })).corpo;
const situacaoDaVaga = async (id) => (await pedir('GET', `/api/vagas/${id}`, { token })).corpo;

describe('GET /api/candidaturas', () => {
  it('lista as 9 candidaturas de exemplo, na ordem do cadastro', async () => {
    const r = await pedir('GET', '/api/candidaturas', { token });
    assert.equal(r.status, 200);
    assert.deepEqual(r.corpo.map((c) => c.id), [1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });

  it('cada candidatura traz os nomes do aluno, da vaga, da empresa e do funcionário', async () => {
    const r = await pedir('GET', '/api/candidaturas/1', { token });
    assert.deepEqual(r.corpo, {
      id: 1, status: 'aprovada', aluno_id: 1, aluno_nome: 'Ana Beatriz Moura',
      vaga_id: 1, vaga_titulo: 'Estágio em desenvolvimento web', empresa_id: 1, empresa_nome: 'Tecnova Sistemas',
      funcionario_id: 1, funcionario_nome: 'Marcos Teixeira Lima',
    });
  });

  it('filtra por situação, aluno e vaga', async () => {
    assert.equal((await pedir('GET', '/api/candidaturas?status=ativa', { token })).corpo.length, 5);
    assert.equal((await pedir('GET', '/api/candidaturas?status=aprovada', { token })).corpo.length, 2);
    assert.equal((await pedir('GET', '/api/candidaturas?status=recusada', { token })).corpo.length, 1);
    assert.equal((await pedir('GET', '/api/candidaturas?status=cancelada', { token })).corpo.length, 1);
    assert.equal((await pedir('GET', '/api/candidaturas?aluno_id=4', { token })).corpo.length, 4);
    assert.equal((await pedir('GET', '/api/candidaturas?vaga_id=3', { token })).corpo.length, 2);
    assert.equal((await pedir('GET', '/api/candidaturas?aluno_id=4&status=ativa', { token })).corpo.length, 3);
  });

  it('recusa filtros inválidos (400)', async () => {
    assert.deepEqual((await pedir('GET', '/api/candidaturas?status=feita', { token })).corpo, { erro: 'Status inválido. Use ativa, aprovada, recusada ou cancelada.' });
    assert.deepEqual((await pedir('GET', '/api/candidaturas?aluno_id=abc', { token })).corpo, { erro: 'O filtro aluno_id deve ser um número inteiro maior que zero.' });
    assert.deepEqual((await pedir('GET', '/api/candidaturas?vaga_id=0', { token })).corpo, { erro: 'O filtro vaga_id deve ser um número inteiro maior que zero.' });
  });

  it('exige o token, e dá 404 e 400 na busca por id', async () => {
    assert.equal((await pedir('GET', '/api/candidaturas')).status, 401);
    assert.deepEqual((await pedir('GET', '/api/candidaturas/999', { token })).corpo, { erro: 'Candidatura não encontrada.' });
    assert.equal((await pedir('GET', '/api/candidaturas/abc', { token })).status, 400);
  });
});

describe('POST /api/candidaturas: dados', () => {
  it('cadastra como ativa, guarda o funcionário do token e devolve 201', async () => {
    const r = await candidatar(3, 1);
    assert.equal(r.status, 201);
    assert.equal(r.corpo.status, 'ativa');
    assert.equal(r.corpo.aluno_nome, 'Carla Mendes Rocha');
    assert.equal(r.corpo.vaga_titulo, 'Estágio em desenvolvimento web');
    assert.equal(r.corpo.funcionario_nome, 'Marcos Teixeira Lima');
  });

  it('recusa campos faltando e ids inválidos (400, com detalhes)', async () => {
    const r = await pedir('POST', '/api/candidaturas', { token, corpo: {} });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ['O aluno é obrigatório.', 'A vaga é obrigatória.']);
    const t = await pedir('POST', '/api/candidaturas', { token, corpo: { aluno_id: 'um', vaga_id: 0 } });
    assert.equal(t.status, 400);
    assert.equal(t.corpo.detalhes.length, 2);
  });

  it('recusa aluno e vaga que não existem (400)', async () => {
    assert.deepEqual((await candidatar(999, 1)).corpo, { erro: 'O aluno informado não existe.' });
    assert.deepEqual((await candidatar(1, 999)).corpo, { erro: 'A vaga informada não existe.' });
  });

  it('JSON mal escrito dá 400', async () => {
    const r = await pedir('POST', '/api/candidaturas', { token, texto: '{aluno' });
    assert.equal(r.status, 400);
  });
});

describe('regra: sem repetir a mesma vaga', () => {
  it('recusa candidatura ativa repetida (409)', async () => {
    assert.equal((await candidatar(2, 6)).status, 201);
    const r = await candidatar(2, 6);
    assert.equal(r.status, 409);
    assert.deepEqual(r.corpo, { erro: 'O aluno "Bruno Carvalho Dias" já se candidatou à vaga "Estágio em banco de dados".' });
  });

  it('recusa quando a candidatura anterior foi aprovada (409)', async () => {
    const r = await candidatar(1, 1);
    assert.equal(r.status, 409);
    assert.match(r.corpo.erro, /já se candidatou/);
  });

  it('quem cancelou pode se candidatar de novo à mesma vaga', async () => {
    const r = await candidatar(5, 5);
    assert.equal(r.status, 201);
    assert.equal(r.corpo.status, 'ativa');
  });
});

describe('regra: no máximo 3 candidaturas ativas por aluno', () => {
  it('o aluno com 3 ativas é recusado na quarta (409)', async () => {
    const r = await candidatar(4, 1);
    assert.equal(r.status, 409);
    assert.deepEqual(r.corpo, { erro: 'O aluno "Diego Farias Lima" já tem 3 candidaturas ativas. Cancele uma antes de se candidatar a outra vaga.' });
  });

  it('o limite está em 3: com 2 ativas, a terceira é aceita; a quarta, não', async () => {
    // Elisa (aluno 5) tem 1 ativa (a de teste acima, vaga 5). Candidata-se a mais 2 e depois à quarta.
    assert.equal((await candidatar(5, 4)).status, 201);
    assert.equal((await candidatar(5, 6)).status, 201);
    const r = await candidatar(5, 2);
    assert.equal(r.status, 409);
    assert.match(r.corpo.erro, /já tem 3 candidaturas ativas/);
  });

  it('cancelar uma candidatura libera o espaço', async () => {
    const ativa = (await pedir('GET', '/api/candidaturas?aluno_id=4&status=ativa', { token })).corpo[0];
    assert.equal((await cancelar(ativa.id)).status, 200);
    assert.equal((await candidatar(4, 2)).status, 201);
  });

  it('candidatura aprovada, recusada ou cancelada não conta no limite', async () => {
    // Fábio (aluno 6) tem 1 ativa; Carla (aluno 3) tem 1 aprovada e 1 ativa (criada acima).
    assert.equal((await candidatar(6, 4)).status, 201);
    assert.equal((await candidatar(6, 5)).status, 201);
    assert.equal((await candidatar(3, 4)).status, 201);
    assert.equal((await candidatar(3, 5)).status, 201);
    const r = await candidatar(3, 6);
    assert.equal(r.status, 409, 'Carla tem 3 ativas (vagas 1, 4 e 5); a aprovada da vaga 3 não conta');
  });
});

describe('regra: a vaga fecha quando é preenchida', () => {
  it('a vaga de 1 lugar com uma aprovação já está preenchida (409)', async () => {
    assert.equal((await situacaoDaVaga(3)).status, 'preenchida');
    const r = await candidatar(1, 3);
    assert.equal(r.status, 409);
    assert.deepEqual(r.corpo, { erro: 'A vaga "Estágio em recepção clínica" já foi preenchida.' });
  });

  it('a vaga de 2 lugares com 1 aprovação ainda está aberta; com 2, fecha', async () => {
    assert.deepEqual(
      [(await situacaoDaVaga(1)).status, (await situacaoDaVaga(1)).aprovadas],
      ['aberta', 1],
    );
    const nova = await candidatar(2, 1);
    assert.equal(nova.status, 201);
    const aprovada = await aprovar(nova.corpo.id);
    assert.equal(aprovada.status, 200);
    assert.equal(aprovada.corpo.status, 'aprovada');
    assert.deepEqual([(await situacaoDaVaga(1)).status, (await situacaoDaVaga(1)).aprovadas], ['preenchida', 2]);
    assert.equal((await candidatar(5, 1)).status, 409);
  });

  it('a vaga preenchida só vale para novas candidaturas: as existentes continuam', async () => {
    assert.equal((await buscar(1)).status, 'aprovada');
  });
});

describe('PUT /api/candidaturas/:id/aprovacao', () => {
  it('aprovar a última vaga recusa as outras candidaturas ativas da mesma vaga', async () => {
    // Vaga 6 (1 lugar): o aluno 4 (id 7) e o aluno 6 (id 8) estão ativos. Aprova o 8.
    const antes = (await pedir('GET', '/api/candidaturas?vaga_id=6&status=ativa', { token })).corpo.map((c) => c.id);
    assert.ok(antes.length >= 2);
    const r = await aprovar(8);
    assert.equal(r.status, 200);
    const depois = (await pedir('GET', '/api/candidaturas?vaga_id=6', { token })).corpo;
    for (const c of depois) {
      assert.equal(c.status, c.id === 8 ? 'aprovada' : (antes.includes(c.id) ? 'recusada' : c.status), `candidatura ${c.id}`);
    }
    assert.equal((await situacaoDaVaga(6)).status, 'preenchida');
  });

  it('aprovar sem completar a vaga não recusa as outras', async () => {
    // Vaga 4 (2 lugares, 0 aprovadas): aprovando uma, a outra continua ativa.
    const ativas = (await pedir('GET', '/api/candidaturas?vaga_id=4&status=ativa', { token })).corpo;
    assert.ok(ativas.length >= 2);
    assert.equal((await aprovar(ativas[0].id)).status, 200);
    assert.equal((await buscar(ativas[1].id)).status, 'ativa');
    assert.equal((await situacaoDaVaga(4)).status, 'aberta');
  });

  it('só aprova candidatura ativa (409) e responde 404 e 400', async () => {
    const r = await aprovar(1);
    assert.equal(r.status, 409);
    assert.deepEqual(r.corpo, { erro: 'Só uma candidatura ativa pode ser aprovada. Esta candidatura está aprovada.' });
    assert.match((await aprovar(3)).corpo.erro, /está recusada/);
    assert.match((await aprovar(9)).corpo.erro, /está cancelada/);
    assert.equal((await aprovar(999)).status, 404);
    assert.equal((await aprovar('abc')).status, 400);
  });

  it('recusa aprovar quando a vaga já está preenchida (409)', async () => {
    // Cria uma candidatura ativa na vaga 5 (1 lugar) e reduz a quantidade para criar a situação de vaga cheia.
    const aprovadaDaVaga = await candidatar(1, 5);
    assert.equal(aprovadaDaVaga.status, 201);
    const outra = await candidatar(2, 5);
    assert.equal(outra.status, 201);
    assert.equal((await aprovar(aprovadaDaVaga.corpo.id)).status, 200);
    // A outra foi recusada automaticamente; para testar a regra isolada, faz a vaga 2 (1 lugar) encher por outra via.
    const vaga2 = await pedir('GET', '/api/candidaturas?vaga_id=2&status=ativa', { token });
    const a = vaga2.corpo[0].id;
    const nova = await pedir('PUT', '/api/vagas/2', { token, corpo: { empresa_id: 1, titulo: 'Estágio em suporte de TI', habilidades: 'redes, hardware, atendimento', quantidade: 2 } });
    assert.equal(nova.status, 200);
    const extra = await candidatar(6, 2);
    assert.equal(extra.status, 201);
    assert.equal((await aprovar(a)).status, 200);
    // Agora a vaga 2 tem 1 aprovada de 2. Reduz para 1: fica preenchida com uma candidatura ainda ativa.
    await pedir('PUT', '/api/vagas/2', { token, corpo: { empresa_id: 1, titulo: 'Estágio em suporte de TI', habilidades: 'redes, hardware, atendimento', quantidade: 1 } });
    const r = await aprovar(extra.corpo.id);
    assert.equal(r.status, 409);
    assert.deepEqual(r.corpo, { erro: 'A vaga "Estágio em suporte de TI" já foi preenchida.' });
  });
});

describe('PUT /api/candidaturas/:id/cancelamento', () => {
  it('cancela uma candidatura ativa', async () => {
    const ativa = (await pedir('GET', '/api/candidaturas?status=ativa', { token })).corpo[0];
    const r = await cancelar(ativa.id);
    assert.equal(r.status, 200);
    assert.equal(r.corpo.status, 'cancelada');
  });

  it('recusa cancelar uma candidatura que não está ativa (409)', async () => {
    assert.deepEqual((await cancelar(1)).corpo, { erro: 'Uma candidatura aprovada não pode ser cancelada.' });
    assert.deepEqual((await cancelar(3)).corpo, { erro: 'Só uma candidatura ativa pode ser cancelada. Esta candidatura está recusada.' });
    assert.deepEqual((await cancelar(9)).corpo, { erro: 'Só uma candidatura ativa pode ser cancelada. Esta candidatura está cancelada.' });
    assert.equal((await cancelar(999)).status, 404);
  });
});

describe('DELETE /api/candidaturas/:id', () => {
  it('exclui candidatura cancelada ou recusada (204)', async () => {
    assert.equal((await pedir('DELETE', '/api/candidaturas/9', { token })).status, 204);
    assert.equal((await pedir('DELETE', '/api/candidaturas/3', { token })).status, 204);
    assert.equal((await pedir('GET', '/api/candidaturas/9', { token })).status, 404);
  });

  it('recusa excluir candidatura ativa ou aprovada (409)', async () => {
    assert.deepEqual((await pedir('DELETE', '/api/candidaturas/1', { token })).corpo, { erro: 'Uma candidatura aprovada não pode ser excluída.' });
    const ativa = (await pedir('GET', '/api/candidaturas?status=ativa', { token })).corpo[0];
    assert.deepEqual((await pedir('DELETE', `/api/candidaturas/${ativa.id}`, { token })).corpo, { erro: 'Esta candidatura está ativa. Cancele a candidatura antes de excluir.' });
    assert.equal((await pedir('DELETE', '/api/candidaturas/999', { token })).status, 404);
  });

  it('o aluno, a empresa e a vaga com candidaturas não podem ser excluídos', async () => {
    assert.equal((await pedir('DELETE', '/api/alunos/1', { token })).status, 409);
    assert.equal((await pedir('DELETE', '/api/vagas/1', { token })).status, 409);
  });
});
