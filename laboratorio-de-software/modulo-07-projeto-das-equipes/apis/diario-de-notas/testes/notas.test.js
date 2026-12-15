// Testes das notas: número com ponto, de 0 a 10 com no máximo uma casa decimal (nos limites), uma nota por avaliação,
// alteração e exclusão.

import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { iniciar, encerrar, pedir, entrar } from './apoio.js';

let token;
before(async () => {
  await iniciar();
  token = await entrar();
});
after(encerrar);

const MENSAGEM_NOTA = 'A nota deve ser um número entre 0 e 10, com no máximo uma casa decimal.';
const lancar = (aluno_id, avaliacao_id, valor) => pedir('POST', '/api/notas', { token, corpo: { aluno_id, avaliacao_id, valor } });

describe('GET /api/notas', () => {
  it('lista as 31 notas de exemplo, com a nota como número', async () => {
    const r = await pedir('GET', '/api/notas', { token });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.length, 31);
    assert.deepEqual(r.corpo[0], {
      id: 1, aluno_id: 1, aluno_nome: 'Alice Ferraz Nobre', avaliacao_id: 1, avaliacao_nome: 'Prova 1', peso: 30,
      disciplina_id: 1, disciplina_nome: 'Matemática', valor: 8.5, funcionario_id: 1, funcionario_nome: 'Sandra Regina Peixoto',
    });
    for (const nota of r.corpo) {
      assert.equal(typeof nota.valor, 'number');
    }
  });

  it('10 e 0 voltam como número, sem casas', async () => {
    const r = await pedir('GET', '/api/notas?aluno_id=6&disciplina_id=1', { token });
    assert.deepEqual(r.corpo.map((n) => n.valor), [10, 10, 10]);
    const zeros = await pedir('GET', '/api/notas?aluno_id=6&disciplina_id=2', { token });
    assert.deepEqual(zeros.corpo.map((n) => n.valor), [0, 0]);
  });

  it('filtra por aluno, por avaliação e por disciplina', async () => {
    assert.equal((await pedir('GET', '/api/notas?aluno_id=2', { token })).corpo.length, 4);
    assert.equal((await pedir('GET', '/api/notas?avaliacao_id=1', { token })).corpo.length, 5);
    assert.equal((await pedir('GET', '/api/notas?disciplina_id=2', { token })).corpo.length, 10);
    assert.equal((await pedir('GET', '/api/notas?aluno_id=5', { token })).corpo.length, 0);
  });

  it('recusa filtro que não é número', async () => {
    const r = await pedir('GET', '/api/notas?aluno_id=abc', { token });
    assert.equal(r.status, 400);
    assert.equal(r.corpo.erro, 'O filtro aluno_id deve ser um número inteiro maior que zero.');
  });

  it('devolve 404 para nota que não existe e exige o token', async () => {
    assert.equal((await pedir('GET', '/api/notas/999', { token })).corpo.erro, 'Nota não encontrada.');
    assert.equal((await pedir('GET', '/api/notas')).status, 401);
  });
});

describe('POST /api/notas: os limites da nota', () => {
  it('lança uma nota (201), com o funcionário que lançou', async () => {
    const r = await lancar(5, 1, 7.5);
    assert.equal(r.status, 201);
    assert.equal(r.corpo.valor, 7.5);
    assert.equal(r.corpo.aluno_nome, 'Eduarda Rocha Vilela');
    assert.equal(r.corpo.funcionario_nome, 'Sandra Regina Peixoto');
  });

  it('aceita 0, 0.1, 9.9 e 10 (as pontas da faixa)', async () => {
    assert.equal((await lancar(5, 2, 0)).corpo.valor, 0);
    assert.equal((await lancar(5, 3, 0.1)).corpo.valor, 0.1);
    assert.equal((await lancar(5, 4, 9.9)).corpo.valor, 9.9);
    assert.equal((await lancar(5, 5, 10)).corpo.valor, 10);
  });

  it('aceita valores de uma casa que o ponto flutuante tornaria inexatos (0.3, 1.1, 7.3)', async () => {
    assert.equal((await lancar(5, 6, 0.3)).corpo.valor, 0.3);
    assert.equal((await lancar(5, 7, 1.1)).corpo.valor, 1.1);
    assert.equal((await lancar(5, 8, 7.3)).corpo.valor, 7.3);
  });

  it('recusa nota fora de 0 a 10 (-0.1, 10.1, 11)', async () => {
    for (const valor of [-0.1, 10.1, 11, -1]) {
      const r = await lancar(5, 9, valor);
      assert.equal(r.status, 400, `valor ${valor}`);
      assert.deepEqual(r.corpo.detalhes, [MENSAGEM_NOTA]);
    }
  });

  it('recusa nota com duas casas decimais: nada é arredondado em silêncio (7.25, 7.05, 7.123)', async () => {
    for (const valor of [7.25, 7.05, 7.123, 0.01]) {
      const r = await lancar(5, 9, valor);
      assert.equal(r.status, 400, `valor ${valor}`);
      assert.deepEqual(r.corpo.detalhes, [MENSAGEM_NOTA]);
    }
  });

  it('recusa a nota que não é número: texto com vírgula ou ponto, booleano', async () => {
    for (const valor of ['7,5', '7.5', 'abc', true]) {
      const r = await lancar(5, 9, valor);
      assert.equal(r.status, 400, `valor ${JSON.stringify(valor)}`);
      assert.deepEqual(r.corpo.detalhes, [MENSAGEM_NOTA]);
    }
  });

  it('nenhuma nota recusada foi gravada', async () => {
    const r = await pedir('GET', '/api/notas?aluno_id=5&avaliacao_id=9', { token });
    assert.equal(r.corpo.length, 0);
  });

  it('recusa campos faltando (400, com detalhes)', async () => {
    const r = await pedir('POST', '/api/notas', { token, corpo: {} });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ['O aluno é obrigatório.', 'A avaliação é obrigatória.', 'A nota é obrigatória.']);
  });

  it('nota vazia ou nula é "obrigatória", não "fora da faixa"', async () => {
    assert.deepEqual((await lancar(5, 9, null)).corpo.detalhes, ['A nota é obrigatória.']);
    assert.deepEqual((await lancar(5, 9, '')).corpo.detalhes, ['A nota é obrigatória.']);
  });

  it('recusa aluno ou avaliação que não existe (400)', async () => {
    const aluno = await lancar(999, 9, 7);
    assert.equal(aluno.status, 400);
    assert.equal(aluno.corpo.erro, 'O aluno informado não existe.');
    const avaliacao = await lancar(5, 999, 7);
    assert.equal(avaliacao.status, 400);
    assert.equal(avaliacao.corpo.erro, 'A avaliação informada não existe.');
  });

  it('recusa a segunda nota do mesmo aluno na mesma avaliação (409)', async () => {
    const r = await lancar(1, 1, 7.5);
    assert.equal(r.status, 409);
    assert.equal(r.corpo.erro, 'O aluno "Alice Ferraz Nobre" já tem nota na avaliação "Prova 1". Altere a nota que já existe.');
  });

  it('o mesmo aluno pode ter nota em outra avaliação, e a mesma avaliação aceita outro aluno', async () => {
    assert.equal((await lancar(3, 8, 6)).status, 201);
    assert.equal((await lancar(2, 3, 6)).status, 201);
  });
});

describe('PUT /api/notas/:id', () => {
  it('troca só o valor (200) e a nota continua um número', async () => {
    const r = await pedir('PUT', '/api/notas/1', { token, corpo: { valor: 9.5 } });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.valor, 9.5);
    assert.equal(r.corpo.aluno_id, 1);
    assert.equal(r.corpo.avaliacao_id, 1);
  });

  it('as mesmas regras da nota valem na alteração', async () => {
    const duas = await pedir('PUT', '/api/notas/1', { token, corpo: { valor: 7.25 } });
    assert.equal(duas.status, 400);
    assert.deepEqual(duas.corpo.detalhes, [MENSAGEM_NOTA]);
    assert.deepEqual((await pedir('PUT', '/api/notas/1', { token, corpo: { valor: 12 } })).corpo.detalhes, [MENSAGEM_NOTA]);
    assert.deepEqual((await pedir('PUT', '/api/notas/1', { token, corpo: {} })).corpo.detalhes, ['A nota é obrigatória.']);
    assert.equal((await pedir('GET', '/api/notas/1', { token })).corpo.valor, 9.5);
  });

  it('devolve 404 para nota que não existe', async () => {
    assert.equal((await pedir('PUT', '/api/notas/999', { token, corpo: { valor: 5 } })).status, 404);
  });
});

describe('DELETE /api/notas/:id', () => {
  it('exclui a nota (204) e depois ela não existe mais; dá para lançar de novo', async () => {
    assert.equal((await pedir('DELETE', '/api/notas/1', { token })).status, 204);
    assert.equal((await pedir('GET', '/api/notas/1', { token })).status, 404);
    assert.equal((await lancar(1, 1, 8)).status, 201);
  });

  it('devolve 404 para nota que não existe', async () => {
    assert.equal((await pedir('DELETE', '/api/notas/999', { token })).status, 404);
  });
});
