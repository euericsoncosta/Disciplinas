async function principal() {
  try {
    const resposta = await fetch('http://localhost:3000/api/livros');
    console.log(resposta.status);
  } catch (erro) {
    console.log('Não foi possível falar com a API. Ela está ligada?');
    console.log(erro.message);
    console.log(erro.cause.code);
  }
}

principal();
