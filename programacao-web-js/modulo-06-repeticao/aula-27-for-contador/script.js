// =============================================================
// Aula 27 – for: criando um contador
// Programação Web com JavaScript
// -------------------------------------------------------------
// Escreva seu código logo abaixo de cada comentário numerado.
// Depois de cada passo: salve (Ctrl + S) e clique em Executar.
//
// RECEITA para mostrar um valor na página:
//   document.getElementById("id-da-caixa").textContent = valor;
// =============================================================


// 1. Contador de 1 até um limite digitado. Antes do laço, pergunte e valide (a forma da aula 25, com teto):
//    let respostaQuantidade = prompt("Digite até que número contar (de 0 a 100, exemplo 10):", "10");
//    let quantidade = Number(respostaQuantidade);
//    let quantidadeValida = respostaQuantidade !== null && respostaQuantidade !== "" && quantidade >= 0 && quantidade <= 100;
//    Crie let texto = ""; e use if (quantidadeValida) { ... } else { ... }.
//    Dentro do if: for (let i = 1; i <= quantidade; i = i + 1) e, dentro dele, junte i e "\n" no texto.
//    Depois do laço, mostre texto na caixa "contagem". No else: "Número inválido".
//    Compare com o passo 1 da aula 25 (while): o resultado é o mesmo.


// 2. Números pares de 1 a 20: use for de 1 a 20 e, dentro dele, um if:
//    se i for par (resto da divisão por 2 igual a 0), junte i e um espaço " " no texto.
//    Mostre na caixa "numerosPares" (todos na mesma linha, separados por espaço).


// 3. Tabuada: pergunte "Digite o número da tabuada (de 0 a 100, exemplo 8):", sugerido "8", guardado em numero (mesma validação, com teto).
//    Com for de 1 a 10, monte a tabuada no formato "8 x 1 = 8", uma por linha, dentro do if da validação.
//    Mostre na caixa "tabuadaDoNumero". No else: "Número inválido". Teste com 5.


// 4. Para pensar: no passo 2, como fazer o mesmo SEM o if, mudando só o passo do for?


