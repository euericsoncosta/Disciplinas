// Rotas das empresas: listar, buscar uma empresa, cadastrar, alterar e excluir.

import { Router } from 'express';
import { consultar } from '../banco.js';
import { responderErro, responderInvalido, juntarErros, lerId } from '../respostas.js';
import { textoObrigatorio, limpar } from '../validacao.js';

export const rotasEmpresas = Router();

const SELECT_EMPRESAS = `
  SELECT t.id, t.nome, t.cidade, t.area
  FROM empresas t`;

function validarEmpresa(corpo) {
  return juntarErros(
    textoObrigatorio(corpo.nome, 'O nome', 'o', 100),
    textoObrigatorio(corpo.cidade, 'A cidade', 'a', 60),
    textoObrigatorio(corpo.area, 'A área de atuação', 'a', 60),
  );
}

function dadosDaEmpresa(corpo) {
  return {
    nome: limpar(corpo.nome),
    cidade: limpar(corpo.cidade),
    area: limpar(corpo.area),
  };
}

// Confere se o nome já é de outra empresa.
async function conferirRepetidos(item, idAtual) {
  const [mesmoNome] = await consultar(
    'SELECT id FROM empresas WHERE nome = ? AND id <> ?',
    [item.nome, idAtual],
  );
  if (mesmoNome) {
    return 'Já existe uma empresa com este nome.';
  }
  return null;
}

async function buscarEmpresa(id) {
  const [item] = await consultar(`${SELECT_EMPRESAS} WHERE t.id = ?`, [id]);
  return item;
}

rotasEmpresas.get('/empresas', async (req, res) => {
  const busca = limpar(req.query.busca || '');
  const itens = await consultar(
    `${SELECT_EMPRESAS} WHERE t.nome LIKE ? OR t.cidade LIKE ? ORDER BY t.nome`,
    [`%${busca}%`, `%${busca}%`],
  );
  res.json(itens);
});

rotasEmpresas.get('/empresas/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  const item = await buscarEmpresa(id);
  if (!item) {
    return responderErro(res, 404, 'Empresa não encontrada.');
  }
  res.json(item);
});

rotasEmpresas.post('/empresas', async (req, res) => {
  const corpo = req.body || {};
  const erros = validarEmpresa(corpo);
  if (erros.length > 0) {
    return responderInvalido(res, erros);
  }
  const item = dadosDaEmpresa(corpo);
  const repetido = await conferirRepetidos(item, 0);
  if (repetido) {
    return responderErro(res, 409, repetido);
  }
  const resultado = await consultar(
    'INSERT INTO empresas (nome, cidade, area) VALUES (?, ?, ?)',
    [item.nome, item.cidade, item.area],
  );
  res.status(201).json(await buscarEmpresa(resultado.insertId));
});

rotasEmpresas.put('/empresas/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  if (!(await buscarEmpresa(id))) {
    return responderErro(res, 404, 'Empresa não encontrada.');
  }
  const corpo = req.body || {};
  const erros = validarEmpresa(corpo);
  if (erros.length > 0) {
    return responderInvalido(res, erros);
  }
  const item = dadosDaEmpresa(corpo);
  const repetido = await conferirRepetidos(item, id);
  if (repetido) {
    return responderErro(res, 409, repetido);
  }
  await consultar(
    'UPDATE empresas SET nome = ?, cidade = ?, area = ? WHERE id = ?',
    [item.nome, item.cidade, item.area, id],
  );
  res.json(await buscarEmpresa(id));
});

rotasEmpresas.delete('/empresas/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  if (!(await buscarEmpresa(id))) {
    return responderErro(res, 404, 'Empresa não encontrada.');
  }
  const [usoVagas] = await consultar('SELECT id FROM vagas WHERE empresa_id = ? LIMIT 1', [id]);
  if (usoVagas) {
    return responderErro(res, 409, 'Esta empresa tem vagas registradas e não pode ser excluída.');
  }
  await consultar('DELETE FROM empresas WHERE id = ?', [id]);
  res.status(204).end();
});
