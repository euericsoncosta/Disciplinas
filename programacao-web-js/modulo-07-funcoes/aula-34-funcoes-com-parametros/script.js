// =============================================================
// Aula 34 – Funções sem parâmetros e com parâmetros
// Programação Web com JavaScript
// -------------------------------------------------------------
// Escreva seu código logo abaixo de cada comentário numerado.
// Depois de cada passo: salve (Ctrl + S) e atualize a página (F5).
//
// RECEITA para mostrar um valor na página:
//   document.getElementById("id-da-caixa").textContent = valor;
// =============================================================


// 1. Sem parâmetros: crie a função mostrarNome(), que escreve "Meu nome é ..."
//    (com o SEU nome) na caixa "seuNome". Chame a função.


// 2. Com parâmetros: crie a função mostrarDados(nome, idade), que escreve
//    "<nome> tem <idade> anos" na caixa "dados". Chame com o seu nome e a sua idade.
//    Teste: chame com outros valores, por exemplo mostrarDados("Bruno", 17);


// 3. Reaproveitando a aula 21: crie a função verificarVoto(nome, idade), que escreve na
//    caixa "voto" o texto "<nome>, <idade> anos: <tipo>", sendo o tipo:
//      menos de 16 → "não vota" | 16 ou 17 → "voto facultativo"
//      18 a 70 → "voto obrigatório" | mais de 70 → "voto facultativo"
//    Use if, else if e else dentro da função.
//    Teste com 15, 16, 18, 70 e 71 (troque o valor na chamada).


// 4. return: crie a função calcularIMC(peso, altura), que DEVOLVE (return) o IMC,
//    sem escrever na página. Depois, fora da função:
//      let imc = calcularIMC(73.5, 1.75);
//    e mostre na caixa "resultadoImc" no formato "IMC: ...".


// 5. return: crie a função calcularValorFinal(valor, porcentagem), que devolve o valor
//    com o desconto aplicado. Use-a para mostrar na caixa "desconto":
//      "Valor final: R$ ..." para uma compra de 230 com 20% de desconto.
//    Teste: 150 com 10%.


