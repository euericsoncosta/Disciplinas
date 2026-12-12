// =============================================================
// Aula 11 – Atividade: operadores e resultado na página
// Programação Web com JavaScript
// -------------------------------------------------------------
// Resolva cada questão logo abaixo do comentário com o mesmo número.
// O enunciado completo está na página (index.html) e no README.md.
// Depois de cada questão: salve (Ctrl + S) e atualize a página (F5).
//
// RECEITA para mostrar um valor na página:
//   document.getElementById("id-da-caixa").textContent = valor;
// =============================================================


// 1. Média do bimestre: notas 6, 7.5 e 9.
//    Caixa "mediaBimestre", formato "Média do bimestre: ..."


// 2. Troco na cantina: pastel 6, suco 4.5, pagou com 20.
//    Caixa "trocoLanche", formato "Troco: R$ ..."


// 3. Desconto na loja: fone de 120 reais com 15% de desconto.
//    Caixa "desconto", formato "Desconto: R$ ..."
//    Caixa "precoComDesconto", formato "Preço final: R$ ..."


// 4. Divisão da conta: 150 de pizza + 15 de entrega, dividido por 5 amigos.
//    Caixa "valorPorPessoa", formato "Cada um paga: R$ ..."


// 5. Par ou ímpar (só o cálculo): numero vem do prompt (valor sugerido "47"), convertido com Number(...).
//    Calcule o resto da divisão por 2.
//    Caixa "resto", formato "Resto de 47 por 2: ..." (o 47 vem da variável)


// 6. Interclasse: 38 alunos, times de 5. Quantos ficam sem time?
//    Caixa "alunosSemTime", formato "Alunos sem time: ..."


// 7. IMC: pergunte o peso em kg (sugerido "73.5") e a altura em metros (sugerido "1.75"),
//    cada pergunta dizendo a unidade e pedindo ponto no decimal, e converta com Number(...).
//    Caixa "resultadoImc", formato "IMC: ..."


// 8. Média que não deu certo: o código abaixo mostra um resultado errado.
//    Explique o motivo em um comentário e corrija.
let simulado1 = 8;
let simulado2 = 6;
let simulado3 = 10;
let mediaSimulados = simulado1 + simulado2 + simulado3 / 3;
document.getElementById("mediaCorrigida").textContent = `Média dos simulados: ${mediaSimulados}`;


// 9. Caixa errada: apague as // do começo da linha abaixo, salve e leia o erro no console.
//    Corrija a linha (sem mexer no index.html) para a mensagem aparecer na caixa "mensagemFinal".
// document.getElementById("mensagemfinal").textContent = "Atividade concluída!";


