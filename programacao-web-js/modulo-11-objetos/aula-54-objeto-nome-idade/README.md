# Aula 54 – Objeto com nome e idade: imprimir o objeto e um atributo

**Módulo 11 · Objetos**

## Objetivo

Criar um objeto com dois atributos, ver o objeto inteiro no console, entender o `[object Object]` e mostrar na página um atributo de cada vez.

## Conceito

```js
let aluno = { nome: "Ana", idade: 16 };
```

### Imprimir o objeto: no console

```js
console.log(aluno);
```

No console (`F12`, aba **Console**), aparece:

```text
Object { nome: "Ana", idade: 16 }
```

Foi assim no Firefox usado para preparar a aula; em outra versão do navegador a aparência pode mudar um pouco **(conferir na tela)**.

Como ler:

- `Object`: o tipo (objeto). Depois, entre **chaves**, cada atributo com o seu valor, separados por vírgula, na ordem em que foram escritos;
- textos aparecem entre **aspas duplas** (`"Ana"`); números, sem aspas;
- clicando na setinha ▸ à esquerda, o console mostra **um atributo por linha** (`idade: 16`, `nome: "Ana"`), em **ordem alfabética** (por isso a idade vem antes do nome), e uma linha `<prototype>: Object { … }`, que você pode ignorar.

O `console.log` é o jeito certo de **ver a estrutura** de um objeto enquanto você programa.

### O erro clássico: `[object Object]`

```js
document.getElementById("objetoDireto").textContent = aluno;   // aparece [object Object]
```

Na página, o navegador transforma o objeto em texto e só consegue dizer que "é um objeto": `[object Object]`. Ele não sabe quais atributos você quer mostrar nem em que formato.

**Solução:** escreva os **atributos**, com o ponto:

```js
document.getElementById("atributoNome").textContent = `Nome: ${aluno.nome}`;
```

## Passo a passo

1. Abra a pasta `aula-54-objeto-nome-idade` no VS Code e o `index.html` no navegador, com o console aberto (`F12`).
2. No `script.js`, faça os passos 1 a 5.
3. **Teste:** troque o nome e a idade no objeto (por exemplo, Bruno, 17).

## Resultado esperado

| Onde | Aparece |
|---|---|
| Console | `Object { nome: "Ana", idade: 16 }` |
| Caixa `objetoDireto` | `[object Object]` |
| Caixa `atributoNome` | `Nome: Ana` |
| Caixa `atributoIdade` | `Idade: 16` |

## Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Aparece `[object Object]` | O objeto inteiro foi escrito na caixa. Escreva os atributos: `aluno.nome`, `aluno.idade`. |
| Aparece `Nome: undefined` | Nome do atributo errado (`aluno.Nome`, `aluno.nomes`). |
| Console: `ReferenceError: alunos is not defined` | Nome do **objeto** errado (aqui, com um `s` a mais). |
| Console: `SyntaxError: missing } after property list` | Faltou a vírgula entre `nome: "Ana"` e `idade: 16`. |
