// =============================================================
// Aula 56 – Atividade e correção: objetos
// Programação Web com JavaScript
// -------------------------------------------------------------
// Resolva cada questão logo abaixo do comentário com o mesmo número.
// O enunciado completo está na página (index.html) e no README.md.
// Depois de cada questão: salve (Ctrl + S) e atualize a página (F5).
//
// RECEITA para mostrar um valor na página:
//   document.getElementById("id-da-caixa").textContent = valor;
// =============================================================

let produto = { nome: "Notebook", preco: 2400, estoque: 5 };
let quantidadeVendida = 2;
let time = { nome: "Bits FC", turma: "2º ano de Informática", vitorias: 3, empates: 1, derrotas: 1 };

// 1. Produto: caixa "dadosProduto", formato "Notebook: R$ 2400 | Estoque: 5".


// 2. Venda: se houver estoque para a quantidadeVendida, diminua o estoque do objeto e
//    mostre "Venda de 2: estoque agora é 3". Senão: "Estoque insuficiente: só há 5".
//    Caixa "resultadoVenda".


// 3. Promoção: mude o atributo preco para o preço com 10% de desconto.
//    Caixa "precoPromocional": "Preço com 10% de desconto: R$ 2160".


// 4. Interclasse: pontos (vitória 3, empate 1, derrota 0) e total de jogos.
//    Caixa "classificacao": "Bits FC (2º ano de Informática): 10 pontos em 5 jogos".


// Teste: quantidadeVendida 5 e 6; um time com 0 vitórias.
