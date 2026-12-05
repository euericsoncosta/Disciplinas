# Aula 59 – Objetos dentro de um vetor

**Módulo 12 · Percorrendo vetores e objetos**

## Objetivo

Guardar vários alunos num vetor em que cada aluno é um objeto, acessar um aluno, percorrer todos com `for of` e adicionar um novo com `push`.

## Conceito

Um **vetor de objetos** é uma **lista** (vetor) em que cada elemento é a **descrição** de uma coisa (objeto). É a estrutura mais usada para guardar cadastros, e é a estrutura do **projeto de cadastro do módulo 15**.

```js
let alunos = [
  { nome: "Ana", idade: 16, curso: "Informática" },
  { nome: "Bruno", idade: 17, curso: "Informática" },
  { nome: "Carla", idade: 16, curso: "Enfermagem" },
  { nome: "Diego", idade: 18, curso: "Informática" }
];
```

### Acessar um aluno

```js
alunos[1]          // o objeto do Bruno: { nome: "Bruno", idade: 17, curso: "Informática" }
alunos[1].nome     // "Bruno"
alunos.length      // 4
```

Leia `alunos[1].nome` da esquerda para a direita: no vetor `alunos`, o elemento `[1]` (um objeto); nesse objeto, o atributo `.nome`.

### Percorrer todos com `for of`

```js
for (let aluno of alunos) {
  // a cada volta, aluno é UM objeto
  // aluno.nome, aluno.idade, aluno.curso
}
```

Repare nos nomes: `alunos` (plural) é o vetor; `aluno` (singular) é um objeto de cada vez.

### Adicionar com `push`

```js
alunos.push({ nome: "Elisa", idade: 16, curso: "Administração" });
```

### Lendo o console

`console.log(alunos);` mostra:

```text
(4) [{…}, {…}, {…}, {…}]
```

Foi assim no Chrome usado para preparar a aula; em outra versão do navegador a aparência pode mudar um pouco **(conferir no laboratório)**.

São 4 elementos, e cada `{…}` é um objeto "fechado". Clique na setinha ▸ do vetor para ver os índices (`0`, `1`, …) e depois na setinha de cada objeto para ver os atributos.

### Na página: `[object Object]` de novo

Escrever o vetor inteiro na caixa mostra `[object Object],[object Object],[object Object],[object Object]`: um `[object Object]` para cada aluno (aula 54), separados por vírgula (aula 50). Por isso montamos o texto com o laço.

## Passo a passo

1. Abra a pasta `aula-59-vetor-de-objetos` no VS Code e o `index.html` no navegador, com o console aberto (`F12`).
2. O vetor `alunos` já está no começo do `script.js`. Faça os passos 1 a 5.
3. **Teste:** deixe o vetor com um aluno só; depois, vazio: `[]`.

## Resultado esperado na página

| Caixa (id) | Vetor do começo |
|---|---|
| `vetorDeObjetosDireto` | `[object Object],[object Object],[object Object],[object Object]` |
| `segundoAluno` | `Segundo aluno: Bruno, 17 anos` |
| `listaAlunos` | `Ana, 16 anos, Informática`, `Bruno, 17 anos, Informática`, `Carla, 16 anos, Enfermagem`, `Diego, 18 anos, Informática`, um por linha |
| `listaAtualizada` | `5 alunos:` e, embaixo, os quatro alunos e `Elisa, 16 anos, Administração` |

Com um aluno só, o passo 3 dá erro no console (não existe o segundo aluno), e a página para nesse ponto. Com o vetor vazio, o mesmo acontece. Veja a primeira linha da tabela de erros.

## Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Console: `Uncaught TypeError: Cannot read properties of undefined (reading 'nome')` | Pediu o atributo de um aluno que não existe (`alunos[1].nome` num vetor com um aluno só, ou `alunos[4]` com quatro). O `alunos[4]` é `undefined`, e `undefined` não tem atributos. |
| Aparece `undefined` | Usou o atributo direto no **vetor** (`alunos.nome`): o vetor não tem `nome`, cada objeto tem. Use `alunos[1].nome` ou, no laço, `aluno.nome`. |
| Aparece `[object Object]` | Escreveu o objeto inteiro (`aluno`) em vez dos atributos (`aluno.nome`). |
| Console: `Uncaught SyntaxError: Unexpected token '{'` | Faltou a vírgula entre dois objetos do vetor: `{ ... }` seguido de `{ ... }`. |
| `listaAtualizada` diz `4 alunos:`, mas lista cinco | O `push` foi feito depois da linha que usa `alunos.length`. A ordem importa: primeiro o `push`, depois o texto. |
