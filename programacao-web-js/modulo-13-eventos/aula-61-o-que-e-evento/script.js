// =============================================================
// Aula 61 – Eventos: o que são e os mais comuns
// Programação Web com JavaScript
// -------------------------------------------------------------
// Escreva seu código logo abaixo de cada comentário numerado.
// Depois de cada passo: salve (Ctrl + S) e atualize a página (F5).
//
// RECEITA para mostrar um valor na página:
//   document.getElementById("id-da-caixa").textContent = valor;
// =============================================================

// Cada função abaixo JÁ está ligada a um evento no index.html:
//   botão "Curtir"           onclick="curtir()"
//   campo "Apelido"          oninput="contarLetras()"
//   campo "Cidade"           onchange="confirmarCidade()"
//   área "Passe o mouse"     onmouseover="mostrarDica()"
//   campo "Aperte teclas"    onkeydown="contarTeclas()"
// Por enquanto, cada função só avisa que o evento aconteceu.

// 1. Observe: abra a página, faça cada evento acontecer e veja qual caixa muda e QUANDO.
//    O change do campo Cidade só acontece quando você sai do campo (ou aperta Enter).

let curtidas = 0;
function curtir() {
  document.getElementById("totalCurtidas").textContent = "Evento click aconteceu";
  // 2. Some 1 em curtidas e mostre "Curtidas: 1", "Curtidas: 2", ...
  //    (curtidas está FORA da função, para guardar o valor entre um clique e outro).
}

function contarLetras() {
  document.getElementById("contagemLetras").textContent = "Evento input aconteceu";
  // 3. Leia o campo "campoApelido" e mostre "Apelido: Ana (3 letras)". Use .length.
}

function confirmarCidade() {
  document.getElementById("cidadeConfirmada").textContent = "Evento change aconteceu";
  // 4. Leia o campo "campoCidade" e mostre "Cidade confirmada: Horizonte".
  //    Campo vazio: "Nenhuma cidade informada".
}

let passagens = 0;
function mostrarDica() {
  document.getElementById("passagensMouse").textContent = "Evento mouseover aconteceu";
  // 5. Conte as passagens do mouse e mostre "O mouse passou aqui 1 vez(es)".
}

let teclas = 0;
function contarTeclas() {
  document.getElementById("teclasApertadas").textContent = "Evento keydown aconteceu";
  // 6. Conte as teclas apertadas e mostre "Teclas apertadas: 1", "Teclas apertadas: 2", ...
  //    Apagar (Backspace) também é uma tecla?
}
