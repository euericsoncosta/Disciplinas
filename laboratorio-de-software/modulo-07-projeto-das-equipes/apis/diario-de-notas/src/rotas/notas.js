// Rotas das notas dos alunos em cada avaliação.
//
// Como a nota é escrita e devolvida:
//   - A API recebe e devolve a nota como NÚMERO do JSON, com PONTO (7.5). A vírgula (7,5) é só da tela.
//   - A nota vai de 0 a 10, com no MÁXIMO uma casa decimal. 7.25 é recusada: nada é arredondado em silêncio.
//   - O banco guarda a nota como DECIMAL(3,1); o MariaDB devolve "7.5" (texto) e a API o converte em número.
//
// Regras do POST (a ordem é a das conferências, e cada uma tem a sua mensagem):
//   1. aluno_id, avaliacao_id e valor precisam vir certos (400, com `detalhes`).
//   2. O aluno e a avaliação precisam existir (400).
//   3. Cada aluno tem UMA nota por avaliação: lançar de novo é recusado (409). Para mudar a nota, use o PUT.
// O PUT troca só o valor. O DELETE exclui a nota.

import { Router } from 'express';
import { consultar } from '../banco.js';
import { responderErro, responderInvalido, juntarErros, lerId } from '../respostas.js';
import { idObrigatorio } from '../validacao.js';

export const rotasNotas = Router();

const MENSAGEM_NOTA = 'A nota deve ser um número entre 0 e 10, com no máximo uma casa decimal.';

const SELECT_NOTAS = `
  SELECT n.id, n.aluno_id, al.nome AS aluno_nome,
         n.avaliacao_id, av.nome AS avaliacao_nome, av.peso,
         av.disciplina_id, d.nome AS disciplina_nome,
         n.valor,
         n.funcionario_id, f.nome AS funcionario_nome
  FROM notas n
  JOIN alunos al ON al.id = n.aluno_id
  JOIN avaliacoes av ON av.id = n.avaliacao_id
  JOIN disciplinas d ON d.id = av.disciplina_id
  JOIN funcionarios f ON f.id = n.funcionario_id`;

// O mysql2 devolve DECIMAL como texto ("7.5"): a API sempre devolve a nota como número.
function formatar(nota) {
  return nota ? { ...nota, valor: Number(nota.valor) } : nota;
}

async function buscarNota(id) {
  const [nota] = await consultar(`${SELECT_NOTAS} WHERE n.id = ?`, [id]);
  return formatar(nota);
}

// Devolve a mensagem de erro, ou null quando a nota está certa.
export function validarValor(valor) {
  if (valor === undefined || valor === null || valor === '') {
    return 'A nota é obrigatória.';
  }
  if (typeof valor !== 'number' || !Number.isFinite(valor) || valor < 0 || valor > 10) {
    return MENSAGEM_NOTA;
  }
  // Uma casa decimal: o valor em décimos precisa ser inteiro (7.5 * 10 = 75; 7.25 * 10 = 72.5).
  if (Math.abs(valor * 10 - Math.round(valor * 10)) > 1e-9) {
    return MENSAGEM_NOTA;
  }
  return null;
}

// Filtros opcionais da listagem: ?aluno_id=, ?avaliacao_id= e ?disciplina_id=
rotasNotas.get('/notas', async (req, res) => {
  const condicoes = [];
  const valores = [];
  const { aluno_id: alunoId, avaliacao_id: avaliacaoId, disciplina_id: disciplinaId } = req.query;
  for (const [nome, valor, coluna] of [
    ['aluno_id', alunoId, 'n.aluno_id'], ['avaliacao_id', avaliacaoId, 'n.avaliacao_id'], ['disciplina_id', disciplinaId, 'av.disciplina_id'],
  ]) {
    if (valor !== undefined) {
      if (!/^[1-9]\d*$/.test(valor)) {
        return responderErro(res, 400, `O filtro ${nome} deve ser um número inteiro maior que zero.`);
      }
      condicoes.push(`${coluna} = ?`);
      valores.push(Number(valor));
    }
  }
  const onde = condicoes.length > 0 ? ` WHERE ${condicoes.join(' AND ')}` : '';
  const notas = await consultar(`${SELECT_NOTAS}${onde} ORDER BY n.id`, valores);
  res.json(notas.map(formatar));
});

rotasNotas.get('/notas/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  const nota = await buscarNota(id);
  if (!nota) {
    return responderErro(res, 404, 'Nota não encontrada.');
  }
  res.json(nota);
});

rotasNotas.post('/notas', async (req, res) => {
  const corpo = req.body || {};
  const erros = juntarErros(
    idObrigatorio(corpo.aluno_id, 'O aluno', 'o'),
    idObrigatorio(corpo.avaliacao_id, 'A avaliação', 'a'),
    validarValor(corpo.valor),
  );
  if (erros.length > 0) {
    return responderInvalido(res, erros);
  }
  const [aluno] = await consultar('SELECT id, nome FROM alunos WHERE id = ?', [corpo.aluno_id]);
  if (!aluno) {
    return responderErro(res, 400, 'O aluno informado não existe.');
  }
  const [avaliacao] = await consultar('SELECT id, nome FROM avaliacoes WHERE id = ?', [corpo.avaliacao_id]);
  if (!avaliacao) {
    return responderErro(res, 400, 'A avaliação informada não existe.');
  }
  const [repetida] = await consultar('SELECT id FROM notas WHERE aluno_id = ? AND avaliacao_id = ?', [aluno.id, avaliacao.id]);
  if (repetida) {
    return responderErro(res, 409, `O aluno "${aluno.nome}" já tem nota na avaliação "${avaliacao.nome}". Altere a nota que já existe.`);
  }
  const resultado = await consultar(
    'INSERT INTO notas (aluno_id, avaliacao_id, valor, funcionario_id) VALUES (?, ?, ?, ?)',
    [aluno.id, avaliacao.id, corpo.valor, req.funcionario.id],
  );
  res.status(201).json(await buscarNota(resultado.insertId));
});

rotasNotas.put('/notas/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  const atual = await buscarNota(id);
  if (!atual) {
    return responderErro(res, 404, 'Nota não encontrada.');
  }
  const corpo = req.body || {};
  const erros = juntarErros(validarValor(corpo.valor));
  if (erros.length > 0) {
    return responderInvalido(res, erros);
  }
  await consultar('UPDATE notas SET valor = ? WHERE id = ?', [corpo.valor, id]);
  res.json(await buscarNota(id));
});

rotasNotas.delete('/notas/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  const nota = await buscarNota(id);
  if (!nota) {
    return responderErro(res, 404, 'Nota não encontrada.');
  }
  await consultar('DELETE FROM notas WHERE id = ?', [id]);
  res.status(204).end();
});
