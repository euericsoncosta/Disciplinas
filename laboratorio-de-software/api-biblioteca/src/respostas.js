// Respostas de erro, sempre no formato { "erro": "mensagem" }.

export function responderErro(res, status, mensagem) {
  return res.status(status).json({ erro: mensagem });
}

// Erro de validação: 400 com a lista de problemas em "detalhes".
export function responderInvalido(res, detalhes) {
  return res.status(400).json({ erro: 'Dados inválidos.', detalhes });
}

// Lê o :id da rota. Se não for um inteiro maior que zero, já responde 400 e devolve null.
export function lerId(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    responderErro(res, 400, 'O id deve ser um número inteiro maior que zero.');
    return null;
  }
  return id;
}

// Junta as mensagens de erro, deixando de fora as que vieram null.
export function juntarErros(...mensagens) {
  return mensagens.filter((mensagem) => mensagem !== null);
}
