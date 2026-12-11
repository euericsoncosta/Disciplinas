const BASE = 'http://localhost:3000/api';

async function principal() {
  const login = await fetch(`${BASE}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'paulo.sales@exemplo.com', senha: 'biblioteca123' }),
  });
  const { token } = await login.json();

  const resposta = await fetch(`${BASE}/livros`, { headers: { Authorization: `Bearer ${token}` } });
  const livros = resposta.json();
  console.log(livros);
  console.log(livros.length);
}

principal();
