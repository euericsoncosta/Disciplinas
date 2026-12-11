const ano = 2017;
const disponiveis = 0;

if (disponiveis > 0) {
  console.log('Pode agendar.');
} else {
  console.log('Sem exemplar agora.');
}

if (ano < 2000) {
  console.log('Acervo antigo');
} else if (ano < 2020) {
  console.log('Acervo intermediário');
} else {
  console.log('Acervo novo');
}
