# Aula 06 – Tipos primitivos, concatenação e interpolação

**Módulo 02 · Variáveis e tipos primitivos**

## Objetivo

Reconhecer os tipos String, Number e Boolean, mostrar o tipo de um valor com `typeof` e montar frases juntando texto e variáveis por concatenação e por interpolação.

## Conceito

- **String:** texto, sempre entre aspas: `"Maria"`. Até `"16"` entre aspas é texto.
- **Number:** número, sem aspas: `16`, `7.5` (a casa decimal usa **ponto**, não vírgula).
- **Boolean:** só dois valores, `true` (verdadeiro) e `false` (falso), sem aspas.
- **`typeof`:** mostra o tipo de um valor: `typeof "Maria"` dá `string`, `typeof 16` dá `number`, `typeof true` dá `boolean`.
- **Concatenação (`+`):** junta textos. Os espaços precisam estar dentro das aspas: `"Aluno: " + nome`.
- **Texto + número:** quando um dos lados do `+` é texto, o JavaScript **junta** em vez de somar. `"10" + 5` dá `105`.
- **Interpolação:** o texto vai entre **crases** (`` ` ``) e cada variável entra dentro de `${ }`. É mais fácil de ler que a concatenação.
- **Crase no teclado ABNT2:** tecla ao lado do `P`, com `Shift`, e depois `Espaço`.

```js
let nome = "Maria";
let idade = 16;

console.log("Aluno: " + nome + ", " + idade + " anos");   // concatenação
console.log(`Aluno: ${nome}, ${idade} anos`);             // interpolação
// as duas linhas mostram: Aluno: Maria, 16 anos
```

## Passo a passo

1. Abra a pasta `aula-06-tipos-primitivos` no VS Code e o `index.html` no navegador, com o console aberto (`F12` → aba **Console**).
2. No `script.js`, faça os passos 1 a 8, salvando (`Ctrl + S`) e atualizando (`F5`) a cada passo.
3. Nos passos 4 e 5, preste atenção aos espaços dentro das aspas.

## Resultado esperado no console

Com os dados da Maria (os seus serão diferentes):

```
Maria
16
true
string
number
boolean
Aluno: Maria
Idade: 16 anos
Olá, Maria! Você tem 16 anos.
Matriculado: true
105
15
```

No passo 8, `"10" + 5` **junta** (`105`) e `10 + 5` **soma** (`15`).

> Apareceu `${nome}` escrito na tela, em vez do nome? Você usou aspas no lugar das crases.
