# Aula 53 – Objetos: atributos e valores

**Módulo 11 · Objetos**

## Objetivo

Entender o que é um objeto, como se escreve, o que são atributos e valores, como pegar um valor com o ponto, e quando usar objeto ou vetor.

## Conceito

Um **objeto** guarda vários dados sobre **uma coisa só**. Cada dado tem um **nome** (o **atributo**) e um **valor**.

```js
let aluno = {
  nome: "Ana",
  idade: 16,
  curso: "Informática"
};
```

- Os dados ficam entre **chaves** `{ }`.
- Cada par é `atributo: valor`, com **dois-pontos**. Os pares são separados por **vírgula**.
- Os valores podem ser texto (entre aspas), número ou `true`/`false`.
- Pode escrever tudo numa linha (`{ nome: "Ana", idade: 16 }`) ou um atributo por linha, que fica mais fácil de ler.

### Pegar um valor: o ponto

```js
aluno.nome      // "Ana"
aluno.idade     // 16
aluno.turma     // undefined: esse atributo não existe
```

- Leia `aluno.nome` como "o nome do aluno".
- Um atributo que **não existe** vale `undefined` e **não dá erro**, igual a uma posição que não existe num vetor (aula 49).
- O nome do atributo diferencia maiúsculas: `aluno.Nome` também é `undefined`.

### Vetor ou objeto?

| | Vetor | Objeto |
|---|---|---|
| Serve para | uma **lista** de coisas do mesmo tipo | a **descrição** de uma coisa só |
| Exemplo | os nomes da turma | um aluno: nome, idade, curso |
| Escrito com | colchetes `[ ]` | chaves `{ }` |
| Cada valor é achado pela | posição (índice): `nomes[0]` | nome do atributo: `aluno.nome` |

Pense assim: "os alunos da turma" é uma **lista** (vetor); "a Ana, que tem 16 anos e faz Informática" é a **descrição** de uma pessoa (objeto). No módulo 12, os dois se juntam: uma lista de alunos, em que cada aluno é um objeto.

## Passo a passo

1. Abra a pasta `aula-53-objetos-atributos-valores` no VS Code e o `index.html` no navegador, com o console aberto (`F12`).
2. No `script.js`, faça os passos 1 a 5.
3. **Teste:** troque os valores do objeto (outra marca, memória 16, `funcionando: false`), salve e atualize.

## Resultado esperado na página

| Caixa (id) | Objeto do passo 1 | Com `funcionando: false` |
|---|---|---|
| `marcaComputador` | `Marca: Positivo` | igual |
| `memoriaComputador` | `Memória: 8 GB` | igual |
| `situacaoComputador` | `Situação: funcionando` | `Situação: com defeito` |
| `atributoInexistente` | `Processador: undefined` | igual |

## Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Aparece `undefined` | Atributo que não existe, ou escrito diferente: `computador.Marca` (maiúscula) ou `computador.memória` (acento). Tem de ser igual ao nome no objeto. |
| Console: `Uncaught SyntaxError: Unexpected identifier 'memoria'` | Faltou a **vírgula** depois do atributo de cima (`marca: "Positivo"` sem vírgula). |
| Console: `Uncaught SyntaxError: Invalid shorthand property initializer` | Usou `=` no lugar de `:` dentro do objeto (`marca = "Positivo"`). |
| Console: `Uncaught ReferenceError: Positivo is not defined` | Faltaram as aspas num valor de texto: `marca: Positivo`. |
| A caixa fica vazia, sem erro | O `undefined` foi escrito direto, sem texto em volta. Use `` `Processador: ${computador.processador}` ``. |
