# Aula 05 – Conceito de variáveis, variáveis dinâmicas, let e const

**Módulo 02 · Variáveis e tipos primitivos**

## Objetivo

Criar variáveis para guardar valores, usar o nome delas no `console.log`, mudar o valor de uma variável `let` e entender por que uma `const` não pode mudar.

## Conceito

- **Variável:** uma caixa com nome que guarda um valor. Cria-se uma vez e usa-se o nome quantas vezes quiser.
- **`let`:** cria uma variável cujo valor **pode mudar** depois.
- **`const`:** cria uma variável cujo valor **não muda**. Tentar mudar gera erro no console.
- **Mudar o valor:** depois de criada, escreve-se só o nome, sem `let`: `idade = 17;`.
- **Variável dinâmica:** no JavaScript a mesma variável `let` pode guardar um número e, depois, um texto.
- **Regras para nomes:** sem espaço, sem acento, não começa com número. Quando o nome tem duas palavras, a segunda começa com maiúscula: `precoSalgado`, `notaFinal` (esse estilo se chama *camelCase*).
- **Maiúsculas importam:** `nome` e `Nome` são variáveis diferentes.

```js
let pontos = 10;
console.log("Pontos:", pontos);   // Pontos: 10
pontos = pontos + 5;
console.log("Pontos:", pontos);   // Pontos: 15

const escola = "EEEP";
console.log(escola);              // EEEP
```

## Passo a passo

1. Abra a pasta `aula-05-variaveis` no VS Code e o `index.html` no navegador, com o console aberto (`F12` → aba **Console**).
2. No `script.js`, faça os passos 1 a 7, salvando (`Ctrl + S`) e atualizando (`F5`) a cada passo.
3. No passo 5 o erro é **de propósito**: leia a mensagem e depois desative a linha com `//`.

## Resultado esperado no console

Depois do passo 5, enquanto a linha estiver ativa, aparece em vermelho:

```
Uncaught TypeError: Assignment to constant variable.
```

Esse erro faz o navegador **parar de ler** o `script.js` naquela linha. Por isso os passos 6 e 7 só aparecem depois que você desativa a linha com `//`.

Ao final, com a linha do passo 5 desativada (os dados pessoais são os seus):

```
Maria Eduarda da Silva
Idade: 16
Nova idade: 17
EEEP Nome da Sua Escola
10
dez
Total do lanche: 9
```
