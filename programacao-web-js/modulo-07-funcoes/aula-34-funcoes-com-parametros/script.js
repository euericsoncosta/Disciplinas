// =============================================================
// Aula 34 – Funções sem parâmetros e com parâmetros
// Programação Web com JavaScript
// -------------------------------------------------------------
// Escreva seu código logo abaixo de cada comentário numerado.
// Depois de cada passo: salve (Ctrl + S) e clique em Executar.
//
// RECEITA para mostrar um valor na página:
//   document.getElementById("id-da-caixa").textContent = valor;
// =============================================================


// 1. Sem parâmetros: crie a função mostrarNome(), que escreve "Meu nome é ..."
//    (com o SEU nome) na caixa "seuNome". Chame a função.


// 2. Com parâmetros: crie a função mostrarDados(nome, idade), que escreve
//    "<nome> tem <idade> anos" na caixa "dados". Chame com o seu nome e a sua idade.
//    Teste: chame com outros valores, por exemplo mostrarDados("Bruno", 17);


// 3. return: crie a função calcularValorFinal(valor, porcentagem), que DEVOLVE o valor
//    com o desconto aplicado. Mostre na caixa "desconto":
//      "Valor final: R$ ..." para uma compra de 230 com 20% de desconto.
//    Teste: 150 com 10%.


// 4. Conferir antes de usar. Copie a função numeroValido do exemplo da página.
//    Crie a função verificarVoto(nome, idade), que escreve na caixa "voto":
//      "<nome>, <idade> anos: <tipo>", sendo o tipo:
//      menos de 16 → "não vota" | 16 ou 17 → "voto facultativo"
//      18 a 70 → "voto obrigatório" | mais de 70 → "voto facultativo"
//    FORA da função, pergunte a idade da Ana (de 0 a 120, valor sugerido 16):
//      let respostaIdade = prompt("Digite a idade da Ana em anos (de 0 a 120, exemplo 16):", "16");
//    Se numeroValido(respostaIdade, 0, 120) devolver true, chame
//    verificarVoto("Ana", Number(respostaIdade)); senão, escreva "Idade inválida" na caixa "voto".


// 5. IMC: crie a função calcularIMC(peso, altura), que DEVOLVE o IMC (peso dividido pela altura ao quadrado).
//    FORA da função, pergunte o peso (de 20 a 300 kg, sugerido 73.5) e a altura (de 1 a 2.5 m, sugerida 1.75).
//    Se as DUAS respostas forem válidas (use numeroValido duas vezes, ligadas por &&), escreva
//    "IMC: ..." na caixa "resultadoImc"; senão, escreva "Dados inválidos".


// 6. Teste: clique em Executar de novo com as idades 15, 16, 17, 18, 70 e 71, e depois com
//    16,5 (vírgula), abc, vazio e Cancelar. Teste também alguns pesos e alturas do roteiro do README.


