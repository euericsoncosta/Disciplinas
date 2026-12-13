# Aula 66 – Selecionando um elemento com querySelector

**Módulo 14 · DOM**

## Objetivo

Selecionar elementos da página com `querySelector`, pelo **id** (`#`), pela **classe** (`.`) e pela **tag**, e comparar com o `getElementById`.

## Conceito

```js
document.querySelector("#manchete")   // pelo id: com #
document.querySelector(".resumo")     // pela classe: com ponto
document.querySelector("h1")          // pela tag: só o nome
```

- `querySelector` recebe um **seletor**, escrito do mesmo jeito que no CSS, e devolve o **primeiro** elemento da página que combina com ele.
- Se nenhum elemento combinar, devolve **`null`**.
- Com o elemento na mão, vale tudo o que você já sabe: `.textContent`, `.value`, `.onclick`.

### Sintaxe dos seletores

| Seletor | Quer dizer | Exemplo no HTML |
|---|---|---|
| `"#manchete"` | o elemento com `id="manchete"` | `<h2 id="manchete">` |
| `".resumo"` | o primeiro elemento com `class="resumo"` | `<p class="resumo">` |
| `"h1"` | a primeira tag `h1` da página | `<h1>` |
| `"p"` | a primeira tag `p` da página | o primeiro `<p>` |

### `querySelector` x `getElementById`

```js
document.getElementById("manchete")     // só id, escrito SEM #
document.querySelector("#manchete")     // o mesmo elemento, escrito COM #
```

As duas linhas devolvem **o mesmo elemento**. A diferença:

- `getElementById` só procura por id, e o id vai **sem** `#`.
- `querySelector` procura por id, classe, tag (e outros seletores do CSS), e o id vai **com** `#`.

### Erros clássicos: esquecer o `#` ou o ponto

```js
document.querySelector("manchete")              // procura a TAG <manchete>: devolve null
document.querySelector("manchete").textContent  // erro: não dá para pegar o texto de null
```

Sem o `#` ou o ponto, o `querySelector` entende que é o **nome de uma tag**. Como não existe tag `<manchete>`, devolve `null`. Usar `.textContent` em `null` dá o erro do console da tabela abaixo.

## Passo a passo

1. Abra a pasta `aula-66-selecionando-com-queryselector` no VS Code e o `index.html` no navegador, com o console aberto (`F12`).
2. O cartão **Página de exemplo** tem um `h2` com id e dois parágrafos com classe. Faça os passos 1 a 5 do `script.js`. Use os **nomes de variável** que o `script.js` pede: assim a mensagem de erro do console fica igual à da tabela de erros (com outro nome, a mensagem mostra o nome que você escolheu).
3. **Teste:** tire o ponto de `".resumo"` no passo 2, leia o erro do console e volte ao certo.

## Resultado esperado na página

| Caixa (id) | Aparece |
|---|---|
| `textoManchete` | `Manchete: Interclasse começa na segunda-feira` |
| `textoResumo` | `Resumo: Os jogos de futsal acontecem no ginásio da escola.` |
| `tituloDaAula` | `Título da aula: Aula 66 · Selecionando um elemento com querySelector` |
| `primeiroParagrafo` | `Primeiro p da página: Programação Web com JavaScript` (o primeiro `p` é o do cabeçalho, lá em cima) |
| `mesmoElemento` | `Mesmo elemento? true` |
| `semCerquilha` | `Sem o #: null` |

## Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Console: `TypeError: can't access property "textContent", elementoResumo is null` | O seletor não achou nada: faltou o `#` ou o ponto, ou o nome está errado. O Firefox mostra o **nome da variável** que ficou `null` (aqui, `elementoResumo`); no seu código pode ser outro. |
| Console: `TypeError: can't access property "textContent", document.querySelector(...) is null` | O mesmo, quando o `querySelector` está direto na linha, sem variável. |
| `getElementById("#manchete")` devolve `null` | No `getElementById`, o id vai **sem** `#`. O `#` é só do `querySelector`. |
| Aparece outro texto, não o esperado | Pela tag ou pela classe, o `querySelector` devolve só o **primeiro** da página. |
| Console: `TypeError: document.querySelecter is not a function` | Escreveu `querySelector` com letra errada (aqui, `querySelecter`). A mensagem mostra o nome do jeito que foi escrito. |
