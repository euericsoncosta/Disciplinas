# Aula 01 – Introdução ao JavaScript

**Módulo 01 · Introdução e primeiro script**

## Objetivo

Entender o que é o JavaScript e para que ele serve. Escrever as primeiras linhas de código e ver o resultado no console do navegador.

## Conceito

- **Breve história:** o JavaScript foi criado em **1995** por **Brendan Eich**, na empresa Netscape, em cerca de 10 dias. O nome lembra Java só por marketing: são linguagens diferentes. Hoje a linguagem é padronizada com o nome **ECMAScript**.
- **Onde roda:** em todo navegador (Firefox, Chrome, Safari…). Hoje também roda em servidores (Node.js) e em aplicativos.
- **HTML, CSS e JS:** o HTML é a estrutura da página, o CSS é a aparência e o JavaScript é o comportamento.
- **Console:** é uma área do navegador onde o JavaScript pode escrever mensagens. Para abrir no Firefox, pressione `F12` (ou `Ctrl + Shift + K`) e clique na aba **Console** **(conferir na tela)**.
- **`console.log(...)`:** é o comando que escreve no console. Texto vai entre aspas (`"Olá"`). Número vai sem aspas (`10`). Se você colocar uma conta sem aspas, o JavaScript calcula o resultado.

```js
console.log("Olá, JavaScript!");
console.log(2 + 3);
```

## Passo a passo

1. Abra a pasta `aula-01-introducao` no VS Code.
2. Abra o `index.html` no navegador (dois cliques no arquivo).
3. Pressione `F12` (ou `Ctrl + Shift + K`) e clique na aba **Console**.
4. No VS Code, abra o `script.js` e escreva o código do **passo 1** logo abaixo do comentário.
5. Salve (`Ctrl + S`), volte ao navegador e atualize a página (`F5`). A mensagem aparece no console.
6. Faça os passos 2 a 6, sempre salvando e atualizando.

## Resultado esperado no console

Seis linhas, uma por passo, parecidas com estas (os textos dos passos 2 e 3 são os seus):

```
Olá, JavaScript!
Maria Eduarda da Silva
EEEP Nome da Sua Escola
15
10 + 5
31
```

No passo 4 aparece o **resultado** (`15`). No passo 5 aparece o **texto** `10 + 5`, porque está entre aspas. No passo 6 aparece a idade do JavaScript; em 2026 ele faz 31 anos.

> Apareceu uma mensagem vermelha no console? Confira se você fechou as aspas e os parênteses e se escreveu `console.log` com letras minúsculas.
