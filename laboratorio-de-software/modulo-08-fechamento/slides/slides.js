// =============================================================
// ATENÇÃO, ALUNO: este arquivo NÃO é material de estudo.
// Ele só faz os slides funcionarem (trocar de slide, tela cheia).
// Ele usa JavaScript direto no navegador (addEventListener, DOM),
// que NÃO é o jeito de trabalhar no React. Não copie para as atividades.
// -------------------------------------------------------------
// Para o professor:
//   próximo:   seta para a direita ou para baixo, barra de espaço, Page Down, clique no slide
//   anterior:  seta para a esquerda ou para cima, Page Up
//   primeiro / último:  Home / End
//   tela cheia: F
// FONTE ÚNICA: _modelo/slides/slides.js. As cópias dos módulos são idênticas.
// =============================================================

(function () {
  "use strict";

  const LARGURA = 1280;
  const ALTURA = 720;
  const BARRA = 44; // altura da barra de navegação, embaixo

  document.documentElement.classList.add("com-js");

  const palco = document.querySelector(".palco");
  const slides = Array.from(document.querySelectorAll(".slide"));
  const botaoAnterior = document.querySelector(".navegacao .anterior");
  const botaoProximo = document.querySelector(".navegacao .proximo");
  const contador = document.querySelector(".navegacao .contador");
  let atual = 0;

  function ajustarEscala() {
    const escala = Math.min(window.innerWidth / LARGURA, (window.innerHeight - BARRA) / ALTURA);
    const sobraX = (window.innerWidth - LARGURA * escala) / 2;
    const sobraY = (window.innerHeight - BARRA - ALTURA * escala) / 2;
    palco.style.transform = `translate(${sobraX}px, ${Math.max(sobraY, 0)}px) scale(${escala})`;
  }

  function mostrar(numero) {
    atual = Math.max(0, Math.min(slides.length - 1, numero));
    slides.forEach((slide, i) => slide.classList.toggle("atual", i === atual));
    contador.textContent = `${atual + 1} / ${slides.length}`;
    botaoAnterior.disabled = atual === 0;
    botaoProximo.disabled = atual === slides.length - 1;
    if (location.hash !== `#${atual + 1}`) {
      history.replaceState(null, "", `#${atual + 1}`);
    }
  }

  function telaCheia() {
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {});
    }
  }

  document.addEventListener("keydown", (evento) => {
    if (evento.ctrlKey || evento.altKey || evento.metaKey) return;
    const tecla = evento.key;
    if (["ArrowRight", "ArrowDown", "PageDown", " ", "Spacebar"].includes(tecla)) {
      evento.preventDefault();
      mostrar(atual + 1);
    } else if (["ArrowLeft", "ArrowUp", "PageUp"].includes(tecla)) {
      evento.preventDefault();
      mostrar(atual - 1);
    } else if (tecla === "Home") {
      mostrar(0);
    } else if (tecla === "End") {
      mostrar(slides.length - 1);
    } else if (tecla === "f" || tecla === "F") {
      telaCheia();
    }
  });

  // clique no slide avança (a não ser que a pessoa esteja selecionando texto ou clicando num link)
  palco.addEventListener("click", (evento) => {
    if (evento.target.closest("a")) return;
    if (String(window.getSelection())) return;
    mostrar(atual + 1);
  });

  botaoAnterior.addEventListener("click", () => mostrar(atual - 1));
  botaoProximo.addEventListener("click", () => mostrar(atual + 1));
  window.addEventListener("resize", ajustarEscala);

  ajustarEscala();
  const inicial = parseInt(location.hash.slice(1), 10);
  mostrar(Number.isNaN(inicial) ? 0 : inicial - 1);
})();
