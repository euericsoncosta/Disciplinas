// =============================================================
// Aula 17 – Condição if: algoritmo de votos
// Programação Web com JavaScript
// -------------------------------------------------------------
// Escreva seu código logo abaixo de cada comentário numerado.
// Depois de cada passo: salve (Ctrl + S) e clique em Executar.
//
// RECEITA para mostrar um valor na página:
//   document.getElementById("id-da-caixa").textContent = valor;
// =============================================================


// 1. Pergunte a idade, com a validação das três linhas (copie o modelo da aula):
//    let respostaIdade = prompt("Digite sua idade em anos (exemplo 16):", "16");
//    let idade = Number(respostaIdade);
//    let idadeValida = respostaIdade !== null && respostaIdade !== "" && idade >= 0;


// 2. Pode votar? Crie let situacaoVoto = "Ainda não pode votar";
//    Use um if: se idade for 16 ou mais, situacaoVoto passa a ser "Pode votar".
//    Mostre situacaoVoto na caixa "situacaoEleitor".


// 3. Tipo de voto: crie let tipoVoto = "";
//    Use QUATRO ifs, um para cada faixa de idade:
//      menos de 16           → "Não vota"
//      16 ou 17              → "Voto facultativo"
//      de 18 até 70          → "Voto obrigatório"
//      mais de 70            → "Voto facultativo"
//    Mostre tipoVoto na caixa "tipoEleitor".


// 4. Idade inválida: DEPOIS de mostrar os dois resultados, use um if:
//    se idadeValida NÃO for verdadeira (if (!idadeValida)), escreva "Idade inválida"
//    nas duas caixas, "situacaoEleitor" e "tipoEleitor" (por cima do que já estava).


// 5. Eleição do grêmio: pergunte os votos das duas chapas, cada um com a sua validação:
//    "Digite os votos da Chapa A (exemplo 14):", valor sugerido "14" → votosChapaA e votosAValidos
//    "Digite os votos da Chapa B (exemplo 11):", valor sugerido "11" → votosChapaB e votosBValidos
//    Crie let resultado = ""; e use três ifs:
//      Chapa A com mais votos → "Chapa A venceu"
//      Chapa B com mais votos → "Chapa B venceu"
//      votos iguais           → "Empate"
//    Mostre resultado na caixa "resultadoGremio".
//    Depois, se algum dos votos for inválido (if (!votosAValidos || !votosBValidos)),
//    escreva "Votos inválidos" na mesma caixa.


// 6. Teste: clique em Executar de novo com as idades 15, 16, 17, 18, 70 e 71, e com 16,5 e abc.
//    Depois teste Cancelar e vazio. Por fim, os votos 9 e 11, 12 e 12.


