// Testes do login, do token e dos erros gerais da API.

import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import jwt from 'jsonwebtoken';
import { iniciar, encerrar, pedir, entrar, EMAIL, SENHA } from './apoio.js';

before(iniciar);
after(encerrar);

describe('POST /api/login', () => {
  it('devolve o token e os dados do funcionário', async () => {
    const r = await pedir('POST', '/api/login', { corpo: { email: EMAIL, senha: SENHA } });
    assert.equal(r.status, 200);
    assert.equal(typeof r.corpo.token, 'string');
    assert.deepEqual(r.corpo.funcionario, {
      id: 1,
      nome: 'Helena Prado Matos',
      email: EMAIL,
      cargo: 'Coordenadora de laboratórios',
    });
  });

  it('aceita o e-mail com letras maiúsculas e espaços', async () => {
    const r = await pedir('POST', '/api/login', { corpo: { email: '  Coordenacao@exemplo.com ', senha: SENHA } });
    assert.equal(r.status, 200);
  });

  it('recusa senha errada com 401', async () => {
    const r = await pedir('POST', '/api/login', { corpo: { email: EMAIL, senha: 'errada' } });
    assert.equal(r.status, 401);
    assert.deepEqual(r.corpo, { erro: 'E-mail ou senha incorretos.' });
  });

  it('recusa e-mail que não existe com a mesma mensagem', async () => {
    const r = await pedir('POST', '/api/login', { corpo: { email: 'ninguem@exemplo.com', senha: SENHA } });
    assert.equal(r.status, 401);
    assert.deepEqual(r.corpo, { erro: 'E-mail ou senha incorretos.' });
  });

  it('recusa corpo vazio com 400 e a lista de problemas', async () => {
    const r = await pedir('POST', '/api/login', { corpo: {} });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo, {
      erro: 'Dados inválidos.',
      detalhes: ['O e-mail é obrigatório.', 'A senha é obrigatória.'],
    });
  });

  it('recusa e-mail mal escrito', async () => {
    const r = await pedir('POST', '/api/login', { corpo: { email: 'sem-arroba', senha: SENHA } });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo.detalhes, ['O e-mail não é válido.']);
  });

  it('recusa requisição sem corpo', async () => {
    const r = await pedir('POST', '/api/login');
    assert.equal(r.status, 400);
  });
});

describe('token', () => {
  it('sem token: 401', async () => {
    const r = await pedir('GET', '/api/laboratorios');
    assert.equal(r.status, 401);
    assert.deepEqual(r.corpo, {
      erro: 'Token não enviado. Faça login e envie o cabeçalho Authorization: Bearer <token>.',
    });
  });

  it('cabeçalho sem a palavra Bearer: 401', async () => {
    const token = await entrar();
    const r = await pedir('GET', '/api/laboratorios', { cabecalhos: { Authorization: token } });
    assert.equal(r.status, 401);
    assert.match(r.corpo.erro, /^Token não enviado/);
  });

  it('token inventado: 401', async () => {
    const r = await pedir('GET', '/api/laboratorios', { token: 'abc.def.ghi' });
    assert.equal(r.status, 401);
    assert.deepEqual(r.corpo, { erro: 'Token inválido. Faça login novamente.' });
  });

  it('token assinado com outra frase: 401', async () => {
    const falso = jwt.sign({ id: 1 }, 'outra-frase-qualquer');
    const r = await pedir('GET', '/api/laboratorios', { token: falso });
    assert.equal(r.status, 401);
    assert.deepEqual(r.corpo, { erro: 'Token inválido. Faça login novamente.' });
  });

  it('token vencido: 401 com "Sessão expirada"', async () => {
    const vencido = jwt.sign({ id: 1, exp: Math.floor(Date.now() / 1000) - 60 }, process.env.JWT_SEGREDO);
    const r = await pedir('GET', '/api/laboratorios', { token: vencido });
    assert.equal(r.status, 401);
    assert.deepEqual(r.corpo, { erro: 'Sessão expirada. Faça login novamente.' });
  });

  it('token de funcionário que não existe mais: 401', async () => {
    const token = jwt.sign({ id: 9999 }, process.env.JWT_SEGREDO);
    const r = await pedir('GET', '/api/laboratorios', { token });
    assert.equal(r.status, 401);
    assert.deepEqual(r.corpo, { erro: 'O funcionário deste token não existe mais. Faça login novamente.' });
  });

  it('o token do login vale 8 horas', async () => {
    const token = await entrar();
    const dados = jwt.decode(token);
    assert.equal(dados.exp - dados.iat, 8 * 60 * 60);
  });
});

describe('GET /api/perfil', () => {
  it('devolve o funcionário logado', async () => {
    const r = await pedir('GET', '/api/perfil', { token: await entrar() });
    assert.equal(r.status, 200);
    assert.deepEqual(r.corpo, { id: 1, nome: 'Helena Prado Matos', email: EMAIL, cargo: 'Coordenadora de laboratórios' });
  });
});

describe('erros gerais', () => {
  it('JSON mal escrito: 400', async () => {
    const r = await pedir('POST', '/api/laboratorios', { token: await entrar(), texto: '{"nome": "Ana",' });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo, { erro: 'O corpo da requisição não é um JSON válido.' });
  });

  it('JSON mal escrito no login também: 400', async () => {
    const r = await pedir('POST', '/api/login', { texto: '{email' });
    assert.equal(r.status, 400);
    assert.deepEqual(r.corpo, { erro: 'O corpo da requisição não é um JSON válido.' });
  });

  it('rota que não existe: 404', async () => {
    const r = await pedir('GET', '/api/nada', { token: await entrar() });
    assert.equal(r.status, 404);
    assert.deepEqual(r.corpo, { erro: 'Rota não encontrada: GET /api/nada' });
  });

  it('endereço fora de /api: 404 sem pedir token', async () => {
    const r = await pedir('GET', '/');
    assert.equal(r.status, 404);
    assert.deepEqual(r.corpo, { erro: 'Rota não encontrada: GET /' });
  });

  it('CORS libera o endereço do Vite', async () => {
    const r = await pedir('POST', '/api/login', {
      corpo: { email: EMAIL, senha: SENHA },
      cabecalhos: { Origin: 'http://localhost:5173' },
    });
    assert.equal(r.cabecalhos.get('access-control-allow-origin'), 'http://localhost:5173');
  });

  it('CORS não libera outros endereços', async () => {
    const r = await pedir('POST', '/api/login', {
      corpo: { email: EMAIL, senha: SENHA },
      cabecalhos: { Origin: 'http://site-qualquer.exemplo.com' },
    });
    assert.equal(r.cabecalhos.get('access-control-allow-origin'), null);
  });
});
