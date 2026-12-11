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

async function buscar(caminho, token) {
  const resposta = await fetch(`${BASE}${caminho}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const dados = await resposta.json();
  if (!resposta.ok) {
    console.log(`Erro ${resposta.status}: ${dados.erro}`);
    return null;
  }
  return dados;
}

async function principal() {
  const token = await entrar('paulo.sales@exemplo.com', 'biblioteca123');

  const livro = await buscar('/livros/6', token);
  console.log(livro.titulo);

  await buscar('/livros/999', token);
  await buscar('/livro', token);
  await buscar('/livros', 'token-que-nao-existe');
}

principal();
