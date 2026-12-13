// =============================================================
// Aula 51 – Vetores: concatenar, mudar e remover
// Programação Web com JavaScript
// -------------------------------------------------------------
// Escreva seu código logo abaixo de cada comentário numerado.
// Depois de cada passo: salve (Ctrl + S) e atualize a página (F5).
//
// RECEITA para mostrar um valor na página:
//   document.getElementById("id-da-caixa").textContent = valor;
// =============================================================


let produtos = ["Mouse", "Teclado", "Pendrive", "Monitor"];
console.log(`Começou com ${produtos.length} produtos: ${produtos}`);

// 1. Crie a função montarLista(lista), que DEVOLVE (return) os elementos do vetor
//    num texto só, separados por vírgula e espaço: "Mouse, Teclado, Pendrive, Monitor".
//    Use o for com .length. Dica: depois de cada elemento, junte ", " só se NÃO for
//    o último (i < lista.length - 1).
//    Se o vetor estiver vazio, devolva "lista vazia".
//    Mostre na caixa "listaInicial": "Produtos: Mouse, Teclado, Pendrive, Monitor".


// 2. Mude o elemento do índice 2 para "HD externo". Mostre no console, DENTRO DE UM TEXTO
//    (veja "Lendo o console" na página), e na caixa "listaAlterada" (formato do passo 1).


// 3. Remova o ÚLTIMO com pop(), guardando o que saiu numa variável.
//    Caixa "removidoDoFim": "Removido do fim: Monitor | Ficou: Mouse, Teclado, HD externo"


// 4. Remova o PRIMEIRO com shift(), guardando o que saiu numa variável.
//    Caixa "removidoDoInicio": "Removido do início: Mouse | Ficou: Teclado, HD externo"


// 5. Complemento: adicione "Webcam" no fim com push().
//    Caixa "listaComPush": "Ficou: Teclado, HD externo, Webcam (3 produtos)"


// Teste: troque o vetor do começo por [] (vazio), salve e atualize.
