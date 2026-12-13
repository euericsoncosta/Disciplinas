// =============================================================
// Aula 35 – Atividade: funções
// Programação Web com JavaScript
// -------------------------------------------------------------
// Resolva cada questão logo abaixo do comentário com o mesmo número.
// O enunciado completo está na página (index.html) e no README.md.
// Depois de cada questão: salve (Ctrl + S) e clique em Executar.
//
// RECEITA para mostrar um valor na página:
//   document.getElementById("id-da-caixa").textContent = valor;
// =============================================================


// 1. Situação do aluno: mostrarSituacao(nome, nota1, nota2, nota3, idCaixa)
//    Média das três notas; formato "Carla: média 7 (Aprovado)".
//    7 ou mais "Aprovado" | 4 ou mais "Recuperação" | abaixo de 4 "Reprovado".
//    Carla (8, 7, 6) → caixa "aluno1", com os valores no código.
//    Diego: pergunte as três notas FORA da função (de 0 a 10, valores sugeridos 4, 5 e 6):
//      let respostaNota1 = prompt("Digite a primeira nota do Diego (de 0 a 10, use ponto, exemplo 4):", "4");
//    Copie numeroValido da aula 34 e confira as três respostas. Se todas forem válidas,
//    chame mostrarSituacao para o Diego na caixa "aluno2"; senão, escreva "Notas inválidas" em "aluno2".


// 2. Classificação do IMC: copie calcularIMC da aula 34.
//    Crie classificarIMC(imc), que DEVOLVE o texto:
//    < 18.5 "Abaixo do peso" | < 25 "Peso normal" | < 30 "Sobrepeso" | senão "Obesidade".
//    Caixa "resultadoImc": "IMC 24: Peso normal" (peso 73.5, altura 1.75, no código).


// 3. Desconto por faixa: calcularPrecoFinal(valor) DEVOLVE o preço com desconto:
//    200 ou mais: 20% | de 100 a 199.99: 10% | abaixo de 100: sem desconto.
//    Caixa "compras": "Compra 1: R$ 184 | Compra 2: R$ 135 | Total: R$ 319" (230 e 150, no código).


// 4. Tabuada: montarTabuada(numero) DEVOLVE o texto da tabuada de 1 a 10,
//    uma linha por conta ("9 x 1 = 9"). Mostre a do 9 na caixa "tabuada".


// Teste: notas do Diego do roteiro do README; peso 50 e altura 1.80; compras de 80 e 100; tabuada do 4.
