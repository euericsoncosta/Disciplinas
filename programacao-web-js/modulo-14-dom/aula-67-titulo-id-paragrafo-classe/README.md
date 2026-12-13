# Aula 67 – Título por id, parágrafo por classe, console e alterações

**Módulo 14 · DOM**

## Objetivo

Selecionar o título de uma página pelo **id** e o parágrafo pela **classe**, imprimir os valores no console, ver que o `querySelector` devolve só o **primeiro** e pegar todos com `querySelectorAll`. Depois, **alterar** os elementos: texto, estilo (`.style`) e classes (`classList`).

## Conceito

A página de exemplo tem um título e dois parágrafos com a mesma classe:

```html
<h2 id="tituloLaboratorio">Laboratório de Informática</h2>
<p class="paragrafo">O laboratório tem 20 computadores.</p>
<p class="paragrafo">Ele abre das 7h às 17h.</p>
```

### Selecionar e imprimir no console

```js
let titulo = document.querySelector("#tituloLaboratorio");   // pelo id
console.log(titulo.textContent);                             // Laboratório de Informática

let primeiro = document.querySelector(".paragrafo");         // pela classe
console.log(primeiro.textContent);                           // O laboratório tem 20 computadores.
```

Dois parágrafos têm a classe `paragrafo`, mas o `querySelector` devolve **só o primeiro**.

### Todos: `querySelectorAll` com `for of`

```js
let paragrafos = document.querySelectorAll(".paragrafo");
for (let paragrafo of paragrafos) {
  console.log(paragrafo.textContent);
}
console.log(paragrafos.length);   // 2
```

O `querySelectorAll` devolve uma **lista** com todos os elementos que combinam. Ela funciona como um vetor para o que você já sabe: `for of`, `.length` e índice (`paragrafos[1]` é o segundo).

### Alterar o elemento selecionado

**Texto** (como desde a aula 10):

```js
titulo.textContent = "Laboratório de Informática (aberto)";
```

**Estilo**, com `.style`:

```js
titulo.style.color = "darkblue";
titulo.style.fontSize = "28px";
```

No CSS, a propriedade é `font-size`, com hífen. No JavaScript, ela vira `fontSize`: tira o hífen e a letra seguinte fica maiúscula.

**Classes**, com `classList`. As classes já estão prontas no `style.css` da disciplina; você **não escreve CSS**, só liga e desliga:

| Classe pronta | Efeito |
|---|---|
| `destaque` | fundo amarelo e letra forte |
| `escondido` | o elemento some da página (continua no HTML) |
| `tema-escuro` | cores escuras; usar no `body` (aula 68) |

```js
titulo.classList.add("destaque");        // liga a classe
titulo.classList.remove("destaque");     // desliga
titulo.classList.toggle("destaque");     // alterna: liga se está desligada, desliga se está ligada
```

## Passo a passo

1. Abra a pasta `aula-67-titulo-id-paragrafo-classe` no VS Code e o `index.html` no navegador, com o console aberto (`F12`).
2. Faça os passos 1 a 3 e confira o **console**. Use os **nomes de variável** que o `script.js` pede: assim a mensagem de erro do console fica igual à da tabela de erros (com outro nome, a mensagem mostra o nome que você escolheu).
3. Faça os passos 4 a 7 e confira a **página de exemplo**.
4. **Teste:** clique no botão **Destacar parágrafos** várias vezes; faça o passo 6 sem o `remove` e veja o segundo parágrafo sumir.

## Resultado esperado

No **console**, nesta ordem:

```text
Laboratório de Informática
O laboratório tem 20 computadores.
O laboratório tem 20 computadores.
Ele abre das 7h às 17h.
```

Na **página**:

| Onde | O que aparece |
|---|---|
| caixa `quantidadeParagrafos` | `Parágrafos com a classe paragrafo: 2` |
| título da página de exemplo | `Laboratório de Informática (aberto)`, azul-escuro, maior e com fundo amarelo (`destaque`) |
| segundo parágrafo | visível (foi escondido e mostrado de novo) |
| botão **Destacar parágrafos**, 1 clique | os dois parágrafos com fundo amarelo |
| 2 cliques | os dois sem destaque de novo |

## Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Console: `TypeError: can't access property "textContent", titulo is null` | Faltou o `#` ou o ponto no seletor (o nome da variável que ficou `null` aparece na mensagem). |
| Aparece `undefined` | Usou `.textContent` direto no resultado do `querySelectorAll`: a lista não tem texto. Percorra com `for of` e use em cada item. |
| Console: `TypeError: can't access property "textContent", paragrafos[2] is undefined` | Índice que não existe: `paragrafos[2]` numa lista com dois. |
| Console: `TypeError: paragrafos is not iterable` | Usou `querySelector` (devolve um elemento só) no lugar de `querySelectorAll`: o `for of` precisa de uma lista. |
| A cor ou o tamanho não mudam, sem erro | Escreveu `fontsize` (com s minúsculo): o certo é `fontSize`. Ou o tamanho ficou sem unidade (`"28"`): use `"28px"`. |
| Console: `SyntaxError: invalid assignment left-hand side` | Escreveu `style.font-size` com hífen: o JavaScript lê como uma conta de menos. Use `fontSize`. |
| A classe não faz efeito | Escreveu a classe com ponto: `classList.add(".destaque")`. No `classList`, vai **sem** ponto. |
| O botão destaca e não tira mais | Usou `add` no lugar de `toggle`. |
