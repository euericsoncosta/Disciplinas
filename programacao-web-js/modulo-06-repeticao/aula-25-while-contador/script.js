// =============================================================
// Aula 25 – while: criando um contador
// Programação Web com JavaScript
// -------------------------------------------------------------
// Escreva seu código logo abaixo de cada comentário numerado.
// Depois de cada passo: salve (Ctrl + S) e clique em Executar.
//
// RECEITA para mostrar um valor na página:
//   document.getElementById("id-da-caixa").textContent = valor;
// =============================================================


// 1. Contagem até um limite digitado. Antes do laço, pergunte e valide (a forma das aulas 17 a 24, agora com teto):
//    let respostaQuantos = prompt("Digite até que número contar (de 0 a 100, exemplo 10):", "10");
//    let quantos = Number(respostaQuantos);
//    let quantosValido = respostaQuantos !== null && respostaQuantos !== "" && quantos >= 0 && quantos <= 100;
//    Crie let contador = 1; e let texto = "";
//    Use if (quantosValido) { ... } else { ... }. Dentro do if, use while (contador <= quantos):
//      - junte o contador e uma quebra de linha no texto: texto = texto + contador + "\n";
//      - aumente o contador em 1.
//    Depois do laço (ainda dentro do if), mostre texto na caixa "contagem".
//    No else, escreva "Número inválido" na caixa "contagem".


// 2. Contagem regressiva do intervalo: crie let segundos = 10; e let regressiva = "";
//    Use while para juntar 10, 9, 8, ... 1 (um por linha), diminuindo segundos em 1.
//    Depois do laço, junte a frase "Fim do intervalo!" e mostre na caixa "contagemRegressiva".


// 3. Soma de 1 até um limite: crie let limite = 100; let numero = 1; e let soma = 0;
//    Enquanto numero for menor ou igual a limite: some numero em soma e aumente numero em 1.
//    Caixa "somaNumeros", formato: Soma de 1 a 100: ...
//    Teste com limite 10 (troque o valor aqui no código).


// 4. Prompt DENTRO do laço (só para ver o efeito): crie let nomes = ""; e let volta = 1;
//    Use while (volta <= 2). Dentro do laço:
//      let nomeConvidado = prompt("Digite o nome do convidado:", "Ana");
//      nomes = nomes + volta + ". " + nomeConvidado + "\n";
//      volta = volta + 1;
//    Depois do laço, mostre nomes na caixa "listaConvidados".
//    ATENÇÃO: o prompt dentro do laço abre uma janela A CADA VOLTA. Por isso o limite é pequeno
//    e fixo (2 voltas). Nunca use um limite digitado pela pessoa para repetir um prompt.


// 5. Laço infinito (leitura). A linha abaixo NÃO tem a parte que muda o contador.
//    Leia, descubra o problema e NÃO tire as // se não quiser travar a aba.
//    Se tirar: a página trava. Feche a aba (Ctrl + W), coloque as // de volta,
//    salve e só então abra a página de novo.
// let i = 1; let total = 0; while (i <= 5) { total = total + i; }


