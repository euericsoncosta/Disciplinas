# Aula 63 – Botão com onclick chamando o alert

**Módulo 13 · Eventos**

## Objetivo

Mostrar um `alert` ao clicar num botão, das duas formas: com o `onclick` que já vem no HTML e ligando o evento pelo JavaScript. Entender por que o nome da função vai **sem parênteses** na ligação.

## Conceito

O princípio continua: **você não edita o HTML**. A página tem dois tipos de botão.

### Forma 1: o evento já vem no HTML (só para ler)

```html
<button type="button" id="botaoBoasVindas" onclick="darBoasVindas()">Boas-vindas</button>
```

Igual ao módulo 08: quando clicar, chame `darBoasVindas`. Você só escreve a função:

```js
function darBoasVindas() {
  alert("Bem-vindo ao laboratório de Informática!");
}
```

### Forma 2: você liga o evento pelo JavaScript

O botão **não** tem `onclick` no HTML:

```html
<button type="button" id="botaoHorario">Horário do laboratório</button>
```

No `script.js`, você pega o botão pelo id e diz qual função é o `onclick` dele:

```js
function mostrarHorario() {
  alert("Laboratório aberto das 7h às 17h");
}
document.getElementById("botaoHorario").onclick = mostrarHorario;
```

Leia: "o **onclick** do botão `botaoHorario` passa a ser a função `mostrarHorario`". O resultado é igual ao da forma 1. A vantagem: o HTML fica só com a estrutura, e todo o comportamento fica no `script.js`.

O mesmo vale para outros eventos: `.oninput`, `.onchange`.

```js
document.getElementById("campoNome").oninput = atualizarSaudacao;
```

### O erro clássico: parênteses na ligação

```js
document.getElementById("botaoHorario").onclick = mostrarHorario;    // CERTO
document.getElementById("botaoHorario").onclick = mostrarHorario();  // ERRADO
```

- `mostrarHorario`, **sem** parênteses, é a **função**: "guarde para chamar quando clicar".
- `mostrarHorario()`, **com** parênteses, **chama a função agora**, na hora em que a página abre. O alert aparece ao abrir a página, e o que vai para o `onclick` é o resultado da função (nada). Depois disso, **o clique não faz nada**, e o console não mostra erro.

No HTML é o contrário: lá vai **com** parênteses (`onclick="darBoasVindas()"`), porque o atributo guarda o código que vai rodar no clique.

## Passo a passo

1. Abra a pasta `aula-63-botao-onclick-alert` no VS Code e o `index.html` no navegador, com o console aberto (`F12`).
2. Faça os passos 1 a 5 do `script.js`.
3. No passo 3, faça o experimento dos parênteses e depois volte ao certo.
4. **Teste:** clique várias vezes em cada botão; digite e apague o nome.

## Resultado esperado

Ao abrir a página: **nenhum** alert.

| Ação | Resultado |
|---|---|
| Clicar em **Boas-vindas** | alert `Bem-vindo ao laboratório de Informática!` |
| Clicar em **Horário do laboratório** | alert `Laboratório aberto das 7h às 17h` |
| Clicar 3 vezes em **Contar clique** | caixa `totalCliques`: `Cliques: 3` |
| Digitar `Ana` em **Seu nome** | caixa `saudacao`: `Olá, Ana!` (muda a cada letra) |
| Apagar o nome | caixa `saudacao`: `Digite seu nome` |
| Experimento do passo 3 (com parênteses) | o alert do horário aparece **ao abrir** a página; clicar no botão não faz nada |

## Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| O alert aparece ao abrir a página e o botão não funciona | Parênteses na ligação: `.onclick = mostrarHorario();`. Tire os parênteses. |
| Console ao abrir: `Uncaught TypeError: Cannot set properties of null (setting 'onclick')` | O id está errado em `getElementById`: o botão não foi encontrado (`null`). Confira o id na página. |
| Console ao abrir: `Uncaught ReferenceError: mostrarHorarios is not defined` | O nome da função na ligação é diferente do nome na declaração. |
| Ao clicar em Boas-vindas: `Uncaught ReferenceError: darBoasVindas is not defined` | A função não existe ou tem outro nome: tem de ser igual ao do `onclick` do HTML. |
| Clica e nada acontece, sem erro | Escreveu `.onClick` (C maiúsculo) ou colocou o nome da função entre aspas (`= "mostrarHorario"`). O certo é `.onclick = mostrarHorario;`. |
| `Cliques` fica sempre em 1 | `let cliques = 0;` ficou dentro da função. |
