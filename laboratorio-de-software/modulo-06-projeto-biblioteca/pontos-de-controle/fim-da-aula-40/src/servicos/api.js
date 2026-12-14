import { API } from '../config.js';
import { lerSessao, apagarSessao } from './sessao.js';

const MENSAGEM_SEM_API = 'Não foi possível falar com a API. Ela está ligada?';

// O App registra aqui o que fazer quando a API disser que a sessão acabou (401).
let aoExpirar = null;

export function definirAoExpirar(funcao) {
  aoExpirar = funcao;
}

// Chama a API e devolve os dados. Com sessão guardada, envia o token em todas as chamadas.
export async function chamarApi(caminho, opcoes = {}) {
  const sessao = lerSessao();
  const cabecalhos = { ...opcoes.headers };
  if (sessao !== null) {
    cabecalhos.Authorization = `Bearer ${sessao.token}`;
  }

  let resposta;
  try {
    resposta = await fetch(`${API}${caminho}`, { ...opcoes, headers: cabecalhos });
  } catch (falha) {
    throw new Error(MENSAGEM_SEM_API);
  }

  // O DELETE responde 204, sem corpo: não há JSON para ler.
  const dados = resposta.status === 204 ? null : await resposta.json();
  if (resposta.status === 401 && sessao !== null) {
    apagarSessao();
    if (aoExpirar !== null) {
      aoExpirar(dados.erro);
    }
  }
  if (!resposta.ok) {
    const erro = new Error(dados.erro);
    erro.detalhes = dados.detalhes || [];
    throw erro;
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

// Envia um corpo JSON (POST ou PUT).
export function enviarJson(metodo, caminho, corpo) {
  return chamarApi(caminho, {
    method: metodo,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(corpo),
  });
}
