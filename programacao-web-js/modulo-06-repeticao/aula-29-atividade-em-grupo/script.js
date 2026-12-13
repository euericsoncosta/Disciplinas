// =============================================================
// Aula 29 – Atividade em dupla ou trio: simulador de parcelamento
// Programação Web com JavaScript
// -------------------------------------------------------------
// Resolvam cada parte logo abaixo do comentário com o mesmo número.
// O enunciado completo está na página (index.html) e no README.md.
// Troquem de papel (piloto, navegador, testador) a cada parte.
// Depois de cada parte: salvem (Ctrl + S) e cliquem em Executar.
//
// RECEITA para mostrar um valor na página:
//   document.getElementById("id-da-caixa").textContent = valor;
// =============================================================

// Integrantes do grupo (escrevam os nomes aqui, como comentário):
//


// ENTRADAS: três perguntas, cada uma com a sua conferência (a forma das aulas 17 a 25):
//   "Digite o nome do produto (exemplo Notebook):", sugerido "Notebook"   → produto
//   "Digite o preço em reais (use ponto, exemplo 2400):", sugerido "2400"   → preco (mínimo 1)
//   "Digite o número de parcelas (exemplo 6):", sugerido "6"   → numeroParcelas (mínimo 1)
//   Se alguma for inválida, as quatro caixas mostram "Dados inválidos" e nada é calculado:
//   use if (todas as respostas válidas) { partes 1 a 4 } else { "Dados inválidos" nas quatro caixas }.


// PARTE 1 · À vista: 10% de desconto. Caixa "aVista", formato "Notebook à vista: R$ ..."


// PARTE 2 · Condição: até 3 parcelas sem juros; de 4 a 10, 5% de juros sobre o preço;
//   mais de 10, não é permitido. Calcule o total parcelado.
//   Caixa "condicao", formato "6x com 5% de juros: total R$ ..." ou "3x sem juros: total R$ ..."
//   Mais de 10 parcelas: "Parcelamento máximo: 10 vezes"


// PARTE 3 · Parcelas: com um laço, "Parcela 1: R$ ..." uma por linha. Caixa "parcelas".
//   (Com mais de 10 parcelas, esta caixa fica vazia.)


// PARTE 4 · Diferença: quanto paga a mais parcelando, em relação ao preço à vista.
//   Caixa "diferencaPrecos", formato "Parcelando, você paga R$ ... a mais"
//   (Com mais de 10 parcelas, esta caixa fica vazia.)


// TESTES: as 12 linhas da tabela do README.md.
