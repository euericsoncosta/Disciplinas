// Testes do boletim: média ponderada, arredondamento e situação por faixa (nos limites), pesos incompletos e notas faltando.

import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { iniciar, encerrar, pedir, entrar } from './apoio.js';

let token;
before(async () => {
  await iniciar();
  token = await entrar();
});
after(encerrar);

const boletim = async (aluno) => (await pedir('GET', `/api/alunos/${aluno}/boletim`, { token })).corpo;
const daDisciplina = (b, nome) => b.disciplinas.find((d) => d.disciplina_nome === nome);
const resumo = (d) => [d.soma_pesos, d.media, d.situacao];

// Cria uma disciplina nova com as avaliações pedidas ([peso, nota], uma por avaliação) e lança as notas do aluno 5.
let contador = 0;
async function montar(pesosENotas) {
  contador += 1;
  const nome = `Disciplina de teste ${contador}`;
  const d = await pedir('POST', '/api/disciplinas', { token, corpo: { nome, professor: 'Cláudio Prado Neto' } });
  for (const [indice, [peso, nota]] of pesosENotas.entries()) {
    const a = await pedir('POST', '/api/avaliacoes', { token, corpo: { disciplina_id: d.corpo.id, nome: `Avaliação ${indice + 1}`, peso } });
    assert.equal(a.status, 201);
    if (nota !== null) {
      const n = await pedir('POST', '/api/notas', { token, corpo: { aluno_id: 5, avaliacao_id: a.corpo.id, valor: nota } });
      assert.equal(n.status, 201);
    }
  }
  return nome;
}

describe('GET /api/alunos/:id/boletim com os dados de exemplo', () => {
  it('Alice: aprovada, recuperação, aprovada e pesos incompletos', async () => {
    const b = await boletim(1);
    assert.equal(b.aluno_nome, 'Alice Ferraz Nobre');
    assert.equal(b.disciplinas.length, 4);
    assert.deepEqual(resumo(daDisciplina(b, 'Matemática')), [100, 9.3, 'aprovado']);
    assert.deepEqual(resumo(daDisciplina(b, 'Português')), [100, 6.8, 'recuperacao']);
    assert.deepEqual(resumo(daDisciplina(b, 'Programação')), [100, 8.9, 'aprovado']);
    assert.deepEqual(resumo(daDisciplina(b, 'Banco de Dados')), [70, null, 'pesos_incompletos']);
  });

  it('cada disciplina traz as avaliações com o peso e a nota (nula quando falta)', async () => {
    const mat = daDisciplina(await boletim(2), 'Matemática');
    assert.deepEqual(mat.avaliacoes.map((a) => [a.nome, a.peso, a.nota]), [['Prova 1', 30, 4], ['Prova 2', 30, 5], ['Trabalho', 40, null]]);
  });

  it('faltando uma nota, a situação é "em andamento" e não há média', async () => {
    const b = await boletim(2);
    assert.deepEqual(resumo(daDisciplina(b, 'Matemática')), [100, null, 'em_andamento']);
    assert.deepEqual(resumo(daDisciplina(b, 'Programação')), [100, null, 'em_andamento']);
    assert.deepEqual(resumo(daDisciplina(b, 'Português')), [100, 4, 'reprovado']);
  });

  it('as fronteiras com os dados de exemplo: 7,0 aprova, 5,0 é recuperação, 4,9 reprova, 6,9 é recuperação', async () => {
    const b3 = await boletim(3);
    assert.deepEqual(resumo(daDisciplina(b3, 'Matemática')), [100, 7, 'aprovado']);
    assert.deepEqual(resumo(daDisciplina(b3, 'Português')), [100, 6.9, 'recuperacao']);
    assert.deepEqual(resumo(daDisciplina(b3, 'Programação')), [100, 5, 'recuperacao']);
    const b4 = await boletim(4);
    assert.deepEqual(resumo(daDisciplina(b4, 'Matemática')), [100, 4.9, 'reprovado']);
    assert.deepEqual(resumo(daDisciplina(b4, 'Programação')), [100, 4.9, 'reprovado']);
  });

  it('6,95 é arredondado para 7,0 e aprova (o meio sobe)', async () => {
    assert.deepEqual(resumo(daDisciplina(await boletim(4), 'Português')), [100, 7, 'aprovado']);
  });

  it('10,0 e 0,0 são médias válidas', async () => {
    const b = await boletim(6);
    assert.deepEqual(resumo(daDisciplina(b, 'Matemática')), [100, 10, 'aprovado']);
    assert.deepEqual(resumo(daDisciplina(b, 'Português')), [100, 0, 'reprovado']);
  });

  it('aluno sem nenhuma nota: tudo "em andamento" (ou pesos incompletos)', async () => {
    const b = await boletim(5);
    assert.deepEqual(b.disciplinas.map((d) => d.situacao), ['em_andamento', 'em_andamento', 'em_andamento', 'pesos_incompletos']);
  });
});

describe('o arredondamento e as faixas, nos limites', () => {
  it('4,9 e 5,0 (pesos 50 e 50): média 4,95 vira 5,0 e é recuperação', async () => {
    const nome = await montar([[50, 4.9], [50, 5.0]]);
    assert.deepEqual(resumo(daDisciplina(await boletim(5), nome)), [100, 5, 'recuperacao']);
  });

  it('6,8 e 7,0: média 6,9 continua recuperação', async () => {
    const nome = await montar([[50, 6.8], [50, 7.0]]);
    assert.deepEqual(resumo(daDisciplina(await boletim(5), nome)), [100, 6.9, 'recuperacao']);
  });

  it('pesos 33, 33 e 34: 7,0 7,0 e 6,9 dá 70,16 e vira 7,0 (aprovado)', async () => {
    const nome = await montar([[33, 7.0], [33, 7.0], [34, 6.9]]);
    assert.deepEqual(resumo(daDisciplina(await boletim(5), nome)), [100, 7, 'aprovado']);
  });

  it('pesos 33, 33 e 34: 6,9 6,9 e 7,0 dá 69,84 e vira 6,9 (recuperação)', async () => {
    const nome = await montar([[33, 6.9], [33, 6.9], [34, 7.0]]);
    assert.deepEqual(resumo(daDisciplina(await boletim(5), nome)), [100, 6.9, 'recuperacao']);
  });

  it('4,9 e 4,9: reprovado; 4,9 e 5,1 (média 5,0): recuperação', async () => {
    const reprovada = await montar([[50, 4.9], [50, 4.9]]);
    const recuperacao = await montar([[50, 4.9], [50, 5.1]]);
    const b = await boletim(5);
    assert.deepEqual(resumo(daDisciplina(b, reprovada)), [100, 4.9, 'reprovado']);
    assert.deepEqual(resumo(daDisciplina(b, recuperacao)), [100, 5, 'recuperacao']);
  });

  it('uma só avaliação com peso 100: a média é a própria nota', async () => {
    const nome = await montar([[100, 7.0]]);
    assert.deepEqual(resumo(daDisciplina(await boletim(5), nome)), [100, 7, 'aprovado']);
  });
});

describe('os pesos', () => {
  it('pesos que não somam 100 dão "pesos incompletos", mesmo com todas as notas lançadas', async () => {
    const nome = await montar([[40, 9.0], [30, 9.0]]);
    assert.deepEqual(resumo(daDisciplina(await boletim(5), nome)), [70, null, 'pesos_incompletos']);
  });

  it('completar os pesos muda a situação: com a nota que falta, "em andamento"', async () => {
    const antes = await boletim(1);
    assert.equal(daDisciplina(antes, 'Banco de Dados').situacao, 'pesos_incompletos');
    const nova = await pedir('POST', '/api/avaliacoes', { token, corpo: { disciplina_id: 4, nome: 'Prova final', peso: 30 } });
    assert.equal(nova.status, 201);
    assert.deepEqual(resumo(daDisciplina(await boletim(1), 'Banco de Dados')), [100, null, 'em_andamento']);
    await pedir('POST', '/api/notas', { token, corpo: { aluno_id: 1, avaliacao_id: nova.corpo.id, valor: 8.0 } });
    // Modelagem 8,0 (40) e Consultas ainda sem nota para a Alice: continua em andamento.
    assert.equal(daDisciplina(await boletim(1), 'Banco de Dados').situacao, 'em_andamento');
  });
});

describe('o boletim acompanha as notas', () => {
  it('lançar a nota que faltava calcula a média; alterar muda a média e a situação; excluir volta para "em andamento"', async () => {
    const lancada = await pedir('POST', '/api/notas', { token, corpo: { aluno_id: 2, avaliacao_id: 3, valor: 6.0 } });
    assert.equal(lancada.status, 201);
    // 4,0 x 30 + 5,0 x 30 + 6,0 x 40 = 5,1
    assert.deepEqual(resumo(daDisciplina(await boletim(2), 'Matemática')), [100, 5.1, 'recuperacao']);
    await pedir('PUT', `/api/notas/${lancada.corpo.id}`, { token, corpo: { valor: 4.0 } });
    // 4,0 x 30 + 5,0 x 30 + 4,0 x 40 = 4,3
    assert.deepEqual(resumo(daDisciplina(await boletim(2), 'Matemática')), [100, 4.3, 'reprovado']);
    await pedir('DELETE', `/api/notas/${lancada.corpo.id}`, { token });
    assert.deepEqual(resumo(daDisciplina(await boletim(2), 'Matemática')), [100, null, 'em_andamento']);
  });
});

describe('erros do boletim', () => {
  it('devolve 404 para aluno que não existe', async () => {
    const r = await pedir('GET', '/api/alunos/999/boletim', { token });
    assert.equal(r.status, 404);
    assert.equal(r.corpo.erro, 'Aluno não encontrado.');
  });

  it('recusa id que não é número (400) e exige o token (401)', async () => {
    assert.equal((await pedir('GET', '/api/alunos/abc/boletim', { token })).status, 400);
    assert.equal((await pedir('GET', '/api/alunos/1/boletim')).status, 401);
  });
});
