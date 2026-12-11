async function principal() {
  const resposta = await fetch('http://localhost:3000/api/livros');
  console.log(resposta.status);
  console.log(resposta.ok);

  const dados = await resposta.json();
  console.log(dados);
}

principal();
