// =============================================================
// Aula 64 – Atividade e correção: eventos e alert
// Programação Web com JavaScript
// -------------------------------------------------------------
// Resolva cada questão logo abaixo do comentário com o mesmo número.
// O enunciado completo está na página (index.html) e no README.md.
// Depois de cada questão: salve (Ctrl + S) e atualize a página (F5).
//
// RECEITA para mostrar um valor na página:
//   document.getElementById("id-da-caixa").textContent = valor;
// =============================================================

let timeA = "Bits FC";
let timeB = "Byte United";
let golsA = 0;
let golsB = 0;

// 1. mostrarRegras() (botão "Regras do jogo", já ligado no HTML):
//    alert com duas linhas, usando timeA e timeB:
//      Jogo de hoje: Bits FC x Byte United
//      Dois tempos de 10 minutos


// 2. atualizarPlacar(): escreve "Bits FC 0 x 0 Byte United" na caixa "placar".
//    golTimeA() e golTimeB(): somam 1 gol e chamam atualizarPlacar().
//    Ligue pelo JavaScript aos botões "botaoGolA" e "botaoGolB".
//    Chame atualizarPlacar() no FIM deste arquivo (a página abre com 0 x 0).


// 3. encerrarJogo(), ligada ao botão "botaoEncerrar": alert com
//      "Fim de jogo! Bits FC venceu: 2 x 1"      (placar sempre na ordem A x B)
//      "Fim de jogo! Byte United venceu: 0 x 1"
//      "Fim de jogo! Empate: 1 x 1"


// 4. mostrarArtilheiro(), ligada ao evento input do campo "campoArtilheiro":
//    caixa "artilheiro": "Artilheiro: Ana"; campo vazio: "Artilheiro: não informado".


// Teste: abrir (nenhum alert, 0 x 0); Regras; gols; encerrar com cada resultado; artilheiro.
