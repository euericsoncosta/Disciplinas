# Aula 65 – O que é a DOM

**Módulo 14 · DOM**

## Objetivo

Entender a DOM como a árvore da página, ver a árvore da própria página da aula e explicar formalmente o `document.getElementById`, o `textContent` (usado desde a aula 10) e o `.value` (usado desde a aula 37).

## Conceito

Quando o navegador abre o `index.html`, ele monta na memória uma **árvore** com todos os elementos da página. Essa árvore se chama **DOM** (*Document Object Model*, modelo de objetos do documento).

- O JavaScript **não mexe no arquivo** `index.html`. Ele mexe na **DOM**, e a página na tela muda na hora. Atualizou com `F5`, a página volta a ser o que está no arquivo.
- A raiz da árvore é o **`document`**.
- Cada elemento é um **nó**. Quem está dentro é **filho**; quem está por fora é **pai**. O `body` é filho do `html` e pai do `header`, do `main` e do `footer`.

### A árvore desta página

É a árvore da própria página da aula 65, como o navegador montou. Os cartões de texto aparecem resumidos; o cartão de exemplo e as caixas de resultado aparecem inteiros:

```text
document
└── html
    ├── head
    │   ├── meta
    │   ├── meta
    │   ├── title  "Aula 65 – O que é a DOM"
    │   └── link (style.css)
    └── body
        ├── header class="topo"
        │   ├── p class="disciplina"  "Programação Web com JavaScript"
        │   └── h1  "Aula 65 · O que é a DOM"
        ├── main class="conteudo"
        │   ├── section class="cartao"  (cartão "O que é a DOM")
        │   ├── section class="cartao"  (cartão "A árvore desta página")
        │   ├── section class="cartao"  (cartão "O que você usa desde a aula 10, agora com n…")
        │   ├── section class="cartao"  (cartão "Onde você já usou cada um")
        │   ├── section class="cartao"  (cartão "Para ver a árvore no Firefox (opcional)")
        │   ├── section class="cartao"  (cartão "Onde a DOM é usada")
        │   ├── section id="exemploDom" class="cartao"
        │   │   ├── span class="etiqueta"
        │   │   ├── h2  "Página de exemplo"
        │   │   ├── p id="frase"  "A DOM é a página vista pelo JavaScript."
        │   │   └── div class="campo"
        │   │       ├── label for="campoCurso"
        │   │       └── input type="text" id="campoCurso"
        │   ├── section class="cartao"  (cartão "O que fazer")
        │   └── section class="cartao"  (cartão "Resultados")
        │       ├── p id="tituloDaAba" class="saida"
        │       ├── p id="fraseLida" class="saida"
        │       ├── p id="cursoLido" class="saida"
        │       ├── p id="textoDoCampo" class="saida"
        │       └── p id="elementoInexistente" class="saida"
        ├── footer class="rodape"
        │   ├── strong
        │   └── kbd
        └── script (script.js)
```

Repare que o `<script src="script.js">` é o **último** filho do `body`: quando o `script.js` roda, todos os elementos de cima já estão na árvore. Por isso o `getElementById` encontra as caixas.

### O que você usa desde a aula 10, agora com nome

```js
document.getElementById("frase").textContent = "Novo texto";
```

| Parte | O que é |
|---|---|
| `document` | a raiz da árvore: a página inteira |
| `.getElementById("frase")` | procura, na árvore inteira, o elemento com `id="frase"` e devolve o **elemento**. Se não encontrar, devolve **`null`** (nada) |
| `.textContent` | o **texto** dentro do elemento. Dá para **ler** (`let t = elemento.textContent;`) e para **trocar** (`elemento.textContent = "...";`) |
| `.value` | o que está **digitado no campo** (aula 37). Um `input` não tem texto dentro: o `textContent` dele é vazio (`""`) |

### Onde você já usou cada um

| Peça | Onde você já usou |
|---|---|
| `document.getElementById` | na **aula 10**, para achar a caixa onde escrever o resultado; na **aula 37**, para achar os campos do formulário; e no botão **Executar** (leitura opcional da aula 61), que achava o botão pelo id `botaoExecutar` |
| `.textContent` | na **aula 10**, para escrever o resultado na página (e em todas as aulas depois dela); o botão **Executar** também o usava para trocar o texto para "Executar de novo" |
| `.value` | na **aula 37**, para ler o que foi digitado no campo (e nas aulas 38 a 40 e 60) |

Nada aqui é novo: agora você sabe o **nome** de cada peça e o que ela faz na árvore.

### Para ver a árvore de verdade no Firefox (opcional)

Abra as ferramentas com `F12` e clique na aba **Inspetor** (no Firefox em inglês, *Inspector*) **(conferir na tela)**. O painel da esquerda mostra a árvore da página: `<html>`, `<head>`, `<body>` e, dentro do `<body>`, o `<header>`, o `<main>`, o `<footer>` e o `<script>`. Cada setinha ▸ abre os filhos de um elemento. Algumas marcas ao lado dos elementos (como `event`, `scroll` ou `overflow`) são avisos do Firefox e você pode ignorá-las. O Inspetor também mostra os textos como nós; a árvore desta aula mostra só os elementos.

### Onde a DOM é usada

Em todo site que muda sem recarregar a página:

- o número do carrinho que aumenta ao comprar;
- a mensagem de erro que aparece embaixo de um campo do formulário;
- o tema escuro que muda as cores da página;
- o menu que abre e fecha no celular;
- as curtidas da aula 61.

Nas próximas aulas: outro jeito de **selecionar** elementos (`querySelector`, aula 66) e como **mudar** o estilo e as classes deles (aula 67).

## Passo a passo

1. Abra a pasta `aula-65-o-que-e-dom` no VS Code e o `index.html` no navegador, com o console aberto (`F12`).
2. Compare a árvore do cartão **A árvore desta página** com o `index.html` aberto no VS Code: cada tag do arquivo é um nó da árvore.
3. Faça os passos 1 a 5 do `script.js`.
4. **Teste:** no passo 4, troque `"naoExiste"` por `"frase"`; no passo 2, erre o id (`"Frase"`) e leia a mensagem do console. Depois volte ao certo.

## Resultado esperado na página

| Caixa (id) | Aparece |
|---|---|
| `tituloDaAba` | `Título da aba: Aula 65 – O que é a DOM` |
| `fraseLida` | `Frase: A DOM é a página vista pelo JavaScript.` |
| `cursoLido` | `Curso: Informática` |
| `textoDoCampo` | `textContent do campo: ""` |
| `elementoInexistente` | `Elemento inexistente: null` |

No teste do passo 4 com `"frase"`, a caixa mostra `Elemento inexistente: [object HTMLParagraphElement]`: agora o elemento existe, e o JavaScript mostra o tipo dele (um parágrafo).

E a frase do cartão **Página de exemplo** passa a ser `Este texto foi trocado pelo JavaScript.` Atualize com `F5` sem o passo 5: a frase original volta, porque o arquivo `index.html` nunca mudou.

## Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Console: `TypeError: can't access property "textContent", document.getElementById(...) is null` | O id está errado, ao **ler** ou ao **escrever**: `getElementById` não achou o elemento e devolveu `null`. Confira maiúsculas e minúsculas. A mensagem mostra a expressão que deu `null`. |
| Aparece `Frase: [object HTMLParagraphElement]` | Faltou o `.textContent`: mostrou o **elemento**, não o texto dele. |
| `Curso:` vazio | Usou `.textContent` no campo. Campo se lê com `.value`. |
| Mudou a frase, deu `F5` e ela voltou | Correto: o JavaScript muda a DOM (a página na memória), não o arquivo. |
