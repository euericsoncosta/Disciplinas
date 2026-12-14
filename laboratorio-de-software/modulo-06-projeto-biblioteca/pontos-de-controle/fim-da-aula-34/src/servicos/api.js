import { API } from '../config.js';

const MENSAGEM_SEM_API = 'Não foi possível falar com a API. Ela está ligada?';

// Chama a API e devolve os dados. Se algo der errado, lança um Error com a mensagem para mostrar na tela.
export async function chamarApi(caminho, opcoes = {}) {
  let resposta;
  try {
    resposta = await fetch(`${API}${caminho}`, opcoes);
  } catch (falha) {
    throw new Error(MENSAGEM_SEM_API);
  }

  const dados = await resposta.json();
  if (!resposta.ok) {
    throw new Error(dados.erro);
  }
  return dados;
}

export function fazerLogin(email, senha) {
  return chamarApi('/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, senha }),
  });
}
