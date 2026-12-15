// Testes das vagas recomendadas (ranking por regras, e não aprendizado de máquina).

import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { iniciar, encerrar, pedir, entrar } from './apoio.js';

let token;
before(async () => {
  await iniciar();
  token = await entrar();
});
after(encerrar);

const recomendadas = async (id) => pedir('GET', `/api/alunos/${id}/vagas-recomendadas`, { token });

describe('GET /api/alunos/:id/vagas-recomendadas', () => {
  it('ordena pela pontuação e traz as habilidades em comum', async () => {
    const r = await recomendadas(5);
    assert.equal(r.status, 200);
    assert.deepEqual(r.corpo, [
      { vaga_id: 5, titulo: 'Estágio em rotinas contábeis', empresa_nome: 'Contabilidade Alfa', habilidades_em_comum: ['planilhas', 'contabilidade'], pontuacao: 67 },
      { vaga_id: 4, titulo: 'Estágio em controle de estoque', empresa_nome: 'Mercado Bom Preço', habilidades_em_comum: ['planilhas'], pontuacao: 33 },
      { vaga_id: 6, titulo: 'Estágio em banco de dados', empresa_nome: 'Tecnova Sistemas', habilidades_em_comum: ['planilhas'], pontuacao: 33 },
    ]);
  });

  it('em caso de empate fica a vaga de menor id', async () => {
    const r = await recomendadas(5);
    assert.deepEqual(r.corpo.map((v) => v.vaga_id).slice(1), [4, 6]);
  });

  it('não sugere vaga preenchida nem vaga em que o aluno já tem candidatura ativa ou aprovada', async () => {
    // Carla (3): a vaga 3 está preenchida (e é a dela). Sobram as vagas 4 (67), 2 (33) e 5 (33).
    const r = await recomendadas(3);
    assert.deepEqual(r.corpo.map((v) => [v.vaga_id, v.pontuacao]), [[4, 67], [2, 33], [5, 33]]);
    // Bruno (2) já tem candidatura ativa na vaga 2: ela sai da lista.
    assert.ok(!(await recomendadas(2)).corpo.some((v) => v.vaga_id === 2));
  });

  it('quem cancelou volta a receber a vaga de novo', async () => {
    assert.ok((await recomendadas(5)).corpo.some((v) => v.vaga_id === 5), 'a candidatura 9 da Elisa está cancelada');
  });

  it('sem nenhuma habilidade em comum a lista é vazia', async () => {
    const novo = await pedir('POST', '/api/alunos', { token, corpo: { nome: 'Gabriel Teste', matricula: '20260399', curso: 'Mecânica', habilidades: 'soldagem' } });
    assert.equal(novo.status, 201);
    assert.deepEqual((await recomendadas(novo.corpo.id)).corpo, []);
  });

  it('maiúsculas e espaços não atrapalham a comparação', async () => {
    const novo = await pedir('POST', '/api/alunos', { token, corpo: { nome: 'Helena Teste', matricula: '20260398', curso: 'Informática', habilidades: '  SQL ,Modelagem ' } });
    const r = await recomendadas(novo.corpo.id);
    const banco = r.corpo.find((v) => v.vaga_id === 6);
    assert.deepEqual(banco.habilidades_em_comum, ['sql', 'modelagem']);
    assert.equal(banco.pontuacao, 67);
  });

  it('devolve no máximo 5 vagas', async () => {
    const novo = await pedir('POST', '/api/alunos', { token, corpo: { nome: 'Igor Teste', matricula: '20260397', curso: 'Informática', habilidades: 'html, redes, planilhas, atendimento, sql, organização' } });
    for (let i = 0; i < 3; i += 1) {
      await pedir('POST', '/api/vagas', { token, corpo: { empresa_id: 1, titulo: `Estágio extra ${i}`, habilidades: 'html', quantidade: 1 } });
    }
    const r = await recomendadas(novo.corpo.id);
    assert.equal(r.corpo.length, 5);
    assert.ok(r.corpo.every((v, i, todos) => i === 0 || todos[i - 1].pontuacao >= v.pontuacao));
  });

  it('404 para aluno que não existe, 400 para id inválido e 401 sem token', async () => {
    assert.deepEqual((await recomendadas(999)).corpo, { erro: 'Aluno não encontrado.' });
    assert.equal((await recomendadas('abc')).status, 400);
    assert.equal((await pedir('GET', '/api/alunos/1/vagas-recomendadas')).status, 401);
  });
});
