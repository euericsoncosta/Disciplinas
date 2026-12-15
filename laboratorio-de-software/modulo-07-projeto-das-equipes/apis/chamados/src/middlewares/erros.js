// Tratamento dos erros que não foram respondidos nas rotas.

import { mensagemDeConexao } from '../banco.js';
import { responderErro } from '../respostas.js';

// Rota que não existe.
export function rotaNaoEncontrada(req, res) {
  responderErro(res, 404, `Rota não encontrada: ${req.method} ${req.originalUrl}`);
}

// Qualquer erro que chegou até aqui.
// (O Express reconhece este middleware porque ele tem 4 parâmetros.)
// eslint-disable-next-line no-unused-vars
export function tratarErros(erro, req, res, next) {
  if (erro.type === 'entity.parse.failed') {
    return responderErro(res, 400, 'O corpo da requisição não é um JSON válido.');
  }
  if (erro.type === 'entity.too.large') {
    return responderErro(res, 413, 'O corpo da requisição é grande demais.');
  }
  if (erro.code === 'ER_DUP_ENTRY') {
    return responderErro(res, 409, 'Já existe um cadastro com estes dados.');
  }
  if (erro.code === 'ER_ROW_IS_REFERENCED_2' || erro.code === 'ER_ROW_IS_REFERENCED') {
    return responderErro(res, 409, 'Este registro está em uso e não pode ser excluído.');
  }

  const mensagem = mensagemDeConexao(erro);
  if (mensagem) {
    console.error(mensagem);
    return responderErro(res, 500, `Erro interno no servidor. ${mensagem}`);
  }

  console.error(erro);
  return responderErro(res, 500, 'Erro interno no servidor. Veja a mensagem no terminal da API.');
}
