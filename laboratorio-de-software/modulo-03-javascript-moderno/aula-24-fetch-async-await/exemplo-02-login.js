async function entrar() {
  const resposta = await fetch('http://localhost:3000/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'paulo.sales@exemplo.com', senha: 'biblioteca123' }),
  });

  const { token, funcionario } = await resposta.json();
  console.log(resposta.status);
  console.log(funcionario);
  console.log(token.length > 100);
}

entrar();
