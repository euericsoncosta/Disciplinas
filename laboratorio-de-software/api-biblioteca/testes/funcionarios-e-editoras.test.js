// Testes das rotas de funcionários e de editoras.

import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { iniciar, encerrar, pedir, entrar } from './apoio.js';

let token;
before(async () => {
  await iniciar();
  token = await entrar();
});
after(encerrar);

describe('funcionários', () => {
  const novo = { nome: 'Novo Funcionário', email: 'novo@exemplo.com', cargo: 'Auxiliar', senha: 'senha-nova' };

  it('GET lista sem mostrar senha nem hash', async () => {
    const r = await pedir('GET', '/api/funcionarios', { token });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.length, 3);
    for (const funcionario of r.corpo) {
      assert.deepEqual(Object.keys(funcionario), ['id', 'nome', 'email', 'cargo']);
    }
  });

  it('GET ?busca= procura no nome e no e-mail', async () => {
    const r = await pedir('GET', '/api/funcionarios?busca=paulo', { token });
    assert.deepEqual(r.corpo.map((f) => f.id), [2]);
  });

  it('GET /:id e 404', async () => {
    assert.equal((await pedir('GET', '/api/funcionarios/2', { token })).status, 200);
    const r = await pedir('GET', '/api/funcionarios/99', { token });
    assert.deepEqual(r.corpo, { erro: 'Funcionário não encontrado.' });
  });

  it('POST cadastra e o novo funcionário consegue entrar', async () => {
    const r = await pedir('POST', '/api/funcionarios', { token, corpo: novo });
    assert.equal(r.status, 201);
    assert.deepEqual(r.corpo, { id: 4, nome: novo.nome, email: novo.email, cargo: novo.cargo });
    await entrar(novo.email, novo.senha);
  });

  it('POST sem senha: 400', async () => {
    const r = await pedir('POST', '/api/funcionarios', { token, corpo: { ...novo, email: 'x@exemplo.com', senha: '' } });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ['A senha é obrigatória.']);
  });

  it('POST com senha curta: 400', async () => {
    const r = await pedir('POST', '/api/funcionarios', { token, corpo: { ...novo, email: 'x@exemplo.com', senha: '123' } });
    assert.deepEqual(r.corpo.detalhes, ['A senha deve ter pelo menos 6 caracteres.']);
  });

  it('POST com e-mail repetido: 409', async () => {
    const r = await pedir('POST', '/api/funcionarios', { token, corpo: novo });
    assert.equal(r.status, 409);
    assert.deepEqual(r.corpo, { erro: 'Já existe um funcionário com este e-mail.' });
  });

  it('PUT sem senha mantém a senha antiga', async () => {
    const { senha, ...semSenha } = novo;
    const r = await pedir('PUT', '/api/funcionarios/4', { token, corpo: { ...semSenha, cargo: 'Bibliotecário' } });
    assert.equal(r.status, 200);
    assert.equal(r.corpo.cargo, 'Bibliotecário');
    await entrar(novo.email, senha);
  });

  it('PUT com senha nova troca a senha', async () => {
    const r = await pedir('PUT', '/api/funcionarios/4', { token, corpo: { ...novo, senha: 'outra-senha' } });
    assert.equal(r.status, 200);
    await entrar(novo.email, 'outra-senha');
    const antiga = await pedir('POST', '/api/login', { corpo: { email: novo.email, senha: novo.senha } });
    assert.equal(antiga.status, 401);
  });

  it('PUT com e-mail de outro funcionário: 409', async () => {
    const r = await pedir('PUT', '/api/funcionarios/4', { token, corpo: { ...novo, email: 'bibliotecaria@exemplo.com' } });
    assert.equal(r.status, 409);
  });

  it('DELETE do próprio usuário: 409', async () => {
    const r = await pedir('DELETE', '/api/funcionarios/1', { token });
    assert.equal(r.status, 409);
    assert.deepEqual(r.corpo, { erro: 'Você não pode excluir o seu próprio usuário.' });
  });

  it('DELETE de quem registrou empréstimos: 409', async () => {
    const r = await pedir('DELETE', '/api/funcionarios/2', { token });
    assert.equal(r.status, 409);
    assert.deepEqual(r.corpo, { erro: 'Este funcionário registrou empréstimos e não pode ser excluído.' });
  });

  it('DELETE exclui e o token dele deixa de valer', async () => {
    const tokenDoNovo = await entrar(novo.email, 'outra-senha');
    const r = await pedir('DELETE', '/api/funcionarios/4', { token });
    assert.equal(r.status, 204);
    const depois = await pedir('GET', '/api/perfil', { token: tokenDoNovo });
    assert.equal(depois.status, 401);
  });
});

describe('editoras', () => {
  it('GET lista as 5 editoras', async () => {
    const r = await pedir('GET', '/api/editoras', { token });
    assert.equal(r.corpo.length, 5);
    assert.deepEqual(Object.keys(r.corpo[0]), ['id', 'nome', 'cidade']);
  });

  it('GET ?busca= procura no nome e na cidade', async () => {
    const r = await pedir('GET', '/api/editoras?busca=fortaleza', { token });
    assert.deepEqual(r.corpo, [{ id: 1, nome: 'Editora Carnaúba Dourada', cidade: 'Fortaleza' }]);
  });

  it('GET /:id que não existe: 404', async () => {
    const r = await pedir('GET', '/api/editoras/99', { token });
    assert.deepEqual(r.corpo, { erro: 'Editora não encontrada.' });
  });

  it('POST, PUT e DELETE', async () => {
    const criada = await pedir('POST', '/api/editoras', { token, corpo: { nome: 'Editora Teste', cidade: 'Sobral' } });
    assert.equal(criada.status, 201);
    assert.deepEqual(criada.corpo, { id: 6, nome: 'Editora Teste', cidade: 'Sobral' });

    const alterada = await pedir('PUT', '/api/editoras/6', { token, corpo: { nome: 'Editora Teste 2', cidade: 'Crato' } });
    assert.deepEqual(alterada.corpo, { id: 6, nome: 'Editora Teste 2', cidade: 'Crato' });

    const excluida = await pedir('DELETE', '/api/editoras/6', { token });
    assert.equal(excluida.status, 204);
  });

  it('POST sem dados: 400', async () => {
    const r = await pedir('POST', '/api/editoras', { token, corpo: { nome: ' ' } });
    assert.deepEqual(r.corpo.detalhes, ['O nome é obrigatório.', 'A cidade é obrigatória.']);
  });

  it('nome repetido: 409', async () => {
    const r = await pedir('POST', '/api/editoras', { token, corpo: { nome: 'Editora Vento Leste', cidade: 'Natal' } });
    assert.equal(r.status, 409);
    assert.deepEqual(r.corpo, { erro: 'Já existe uma editora com este nome.' });
    const put = await pedir('PUT', '/api/editoras/1', { token, corpo: { nome: 'Editora Vento Leste', cidade: 'Natal' } });
    assert.equal(put.status, 409);
  });

  it('DELETE de editora com livros: 409', async () => {
    const r = await pedir('DELETE', '/api/editoras/1', { token });
    assert.equal(r.status, 409);
    assert.deepEqual(r.corpo, { erro: 'Esta editora tem livros cadastrados e não pode ser excluída.' });
  });

  it('PUT e DELETE em editora que não existe: 404', async () => {
    assert.equal((await pedir('PUT', '/api/editoras/99', { token, corpo: { nome: 'a', cidade: 'b' } })).status, 404);
    assert.equal((await pedir('DELETE', '/api/editoras/99', { token })).status, 404);
  });
});
