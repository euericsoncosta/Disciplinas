const BASE = 'http://localhost:3000/api';

async function entrar(email, senha) {
  const resposta = await fetch(`${BASE}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, senha }),
  });
  const { token } = await resposta.json();
  return token;
}

async function principal() {
  const token = await entrar('paulo.sales@exemplo.com', 'biblioteca123');

  const resposta = await fetch(`${BASE}/livros`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const livros = await resposta.json();

  console.log(`${resposta.status}: ${livros.length} livros`);
  const semExemplar = livros.filter((livro) => livro.disponiveis === 0);
  console.log(semExemplar.map((livro) => livro.titulo));
}

principal();
