// Arquivo pronto. Não é material de estudo.
// A equipe muda UMA linha, uma vez só, no começo do projeto: o nome da API escolhida (a lista está logo abaixo).
// A IA não mexe neste arquivo. A API escolhida precisa estar ligada (npm start, na pasta dela).
const API_ESCOLHIDA = 'reserva-de-laboratorios';

const PORTAS = {
  'reserva-de-laboratorios': 3001,
  estagios: 3002,
  chamados: 3003,
  eventos: 3004,
  'diario-de-notas': 3005,
};

if (!PORTAS[API_ESCOLHIDA]) {
  console.error(`config.js: «${API_ESCOLHIDA}» não é uma API da lista. Use um destes nomes: ${Object.keys(PORTAS).join(', ')}.`);
}

export const API = `http://localhost:${PORTAS[API_ESCOLHIDA]}/api`;
