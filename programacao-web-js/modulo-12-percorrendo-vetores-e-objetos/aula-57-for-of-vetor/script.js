// =============================================================
// Aula 57 – for of: percorrendo um vetor
// Programação Web com JavaScript
// -------------------------------------------------------------
// Escreva seu código logo abaixo de cada comentário numerado.
// Depois de cada passo: salve (Ctrl + S) e atualize a página (F5).
//
// RECEITA para mostrar um valor na página:
//   document.getElementById("id-da-caixa").textContent = valor;
// =============================================================

let nomes = ["Ana", "Bruno", "Carla"];

// Exemplo da aula 50, com o for clássico (JÁ PRONTO, para comparar):
let texto = "";
for (let i = 0; i < nomes.length; i = i + 1) {
  texto = texto + `${i + 1}. ${nomes[i]}\n`;
}
document.getElementById("comForClassico").textContent = texto;


// 1. Refaça com for of, mostrando um nome por linha (sem número):
//      let lista = "";
//      for (let nome of nomes) { ... }
//    Mostre na caixa "comForOf".


// 2. Agora numerado, igual ao exemplo pronto ("1. Ana"), mas com for of.
//    O for of não tem índice: crie uma variável contador antes do laço,
//    começando em 1, e aumente dentro dele. Caixa "numeradoComForOf".
//    Qual dos dois laços ficou mais simples para numerar?


// 3. Carrinho da loja de informática: let precos = [120, 45.5, 300];
//    Some os preços com for of e mostre na caixa "totalCarrinho":
//    "Total do carrinho: R$ 465.5"


// Teste: acrescente "Diego" em nomes e 80 em precos; depois deixe os dois vetores vazios.
