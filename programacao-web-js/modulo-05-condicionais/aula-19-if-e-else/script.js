// =============================================================
// Aula 19 – if e else: melhorando o algoritmo de votos
// Programação Web com JavaScript
// -------------------------------------------------------------
// Escreva seu código logo abaixo de cada comentário numerado.
// Depois de cada passo: salve (Ctrl + S) e clique em Executar.
//
// RECEITA para mostrar um valor na página:
//   document.getElementById("id-da-caixa").textContent = valor;
// =============================================================


// -------------------------------------------------------------
// PONTO DE PARTIDA: algoritmo de votos da aula 17 (já funcionando).
// Clique em Executar: as janelas de pergunta aparecem e as três
// primeiras caixas ficam preenchidas.
// -------------------------------------------------------------

let respostaIdade = prompt("Digite sua idade em anos (exemplo 16):", "16");
let idade = Number(respostaIdade);
let idadeValida = respostaIdade !== null && respostaIdade !== "" && idade >= 0;

let situacaoVoto = "Ainda não pode votar";
if (idade >= 16) {
  situacaoVoto = "Pode votar";
}
document.getElementById("situacaoEleitor").textContent = situacaoVoto;

let tipoVoto = "";
if (idade < 16) {
  tipoVoto = "Não vota";
}
if (idade >= 16 && idade < 18) {
  tipoVoto = "Voto facultativo";
}
if (idade >= 18 && idade <= 70) {
  tipoVoto = "Voto obrigatório";
}
if (idade > 70) {
  tipoVoto = "Voto facultativo";
}
document.getElementById("tipoEleitor").textContent = tipoVoto;

if (!idadeValida) {
  document.getElementById("situacaoEleitor").textContent = "Idade inválida";
  document.getElementById("tipoEleitor").textContent = "Idade inválida";
}

let respostaA = prompt("Digite os votos da Chapa A (exemplo 14):", "14");
let votosChapaA = Number(respostaA);
let votosAValidos = respostaA !== null && respostaA !== "" && votosChapaA >= 0;
let respostaB = prompt("Digite os votos da Chapa B (exemplo 11):", "11");
let votosChapaB = Number(respostaB);
let votosBValidos = respostaB !== null && respostaB !== "" && votosChapaB >= 0;
let resultado = "";
if (votosChapaA > votosChapaB) {
  resultado = "Chapa A venceu";
}
if (votosChapaB > votosChapaA) {
  resultado = "Chapa B venceu";
}
if (votosChapaA === votosChapaB) {
  resultado = "Empate";
}
document.getElementById("resultadoGremio").textContent = resultado;
if (!votosAValidos || !votosBValidos) {
  document.getElementById("resultadoGremio").textContent = "Votos inválidos";
}


// -------------------------------------------------------------
// MELHORIAS DA AULA 19
// -------------------------------------------------------------

// 1. Reescreva o bloco de situacaoVoto lá em cima usando if e else:
//    - mude a primeira linha para let situacaoVoto = "";
//    - if: 16 anos ou mais → "Pode votar"
//    - else → "Ainda não pode votar"
//    O resultado na página deve continuar igual. Teste com 15 e com 16.


// 2. Presença na eleição: crie let votou = true; (este valor fica no código, sem pergunta)
//    if (votou) → "Presença registrada"
//    else → "Ausência: justifique em até 60 dias"
//    Mostre na caixa "presenca".
//    (Com uma variável Boolean, a condição pode ser só o nome dela: if (votou) )


// 3. Maioria: crie let totalVotos = votosChapaA + votosChapaB;
//    if votosChapaA for maior que a metade do total → "Chapa A tem maioria"
//    else → "Chapa A não tem maioria"
//    Mostre na caixa "maioria".
//    Depois, se os votos forem inválidos (if (!votosAValidos || !votosBValidos)),
//    escreva "Votos inválidos" na caixa "maioria".


// 4. Para pensar: tente imaginar a eleição do grêmio com um if e um else só
//    (Chapa A venceu / Chapa B venceu). O que apareceria com 12 e 12?
//    Na aula 21, o else if resolve esse caso. Por enquanto, deixe os três ifs.


