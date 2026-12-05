# Aula 58 – for in: percorrendo um objeto

**Módulo 12 · Percorrendo vetores e objetos**

## Objetivo

Percorrer os atributos de um objeto com `for in`, mostrando cada chave e cada valor, e entender por que, aqui, o valor é pego com colchetes.

## Conceito

```js
let aluno = { nome: "Ana", idade: 16, curso: "Informática", turma: "2º ano" };

for (let chave in aluno) {
  // 1ª volta: chave = "nome"   → aluno[chave] = "Ana"
  // 2ª volta: chave = "idade"  → aluno[chave] = 16
  // ...
}
```

- Leia como "para cada `chave` **no** objeto `aluno`" (*in* quer dizer "em").
- A **chave** é o **nome** do atributo, como texto: `"nome"`, `"idade"`, …
- O **valor** é pego com **colchetes**: `aluno[chave]`.

### Por que colchetes, e não o ponto?

- `aluno.nome` procura o atributo **chamado** `nome`.
- `aluno.chave` procura um atributo **chamado** `chave`, que não existe: dá `undefined`.
- `aluno[chave]` usa o **valor da variável** `chave`. Quando `chave` vale `"nome"`, `aluno[chave]` é o mesmo que `aluno.nome`.

Regra prática: **nome do atributo escrito no código → ponto** (`aluno.nome`); **nome do atributo numa variável → colchetes** (`aluno[chave]`).

### Atenção: não use `for in` em vetor

```js
let nomes = ["Ana", "Bruno", "Carla"];
for (let x in nomes) {
  // x recebe "0", "1", "2": as POSIÇÕES, como texto
}
```

Num vetor, o `for in` devolve as posições como texto, não os valores. Isso confunde e causa erros (por exemplo, `x + 1` dá `"01"`, não `1`). Para vetor, use **`for of`** ([aula 57](../aula-57-for-of-vetor/)).

| Laço | Para | A variável recebe |
|---|---|---|
| `for of` | **vetor** | os valores |
| `for in` | **objeto** | as chaves (nomes dos atributos) |

## Passo a passo

1. Abra a pasta `aula-58-for-in-objeto` no VS Code e o `index.html` no navegador, com o console aberto (`F12`).
2. O objeto `aluno` já está no começo do `script.js`. Faça os passos 1 a 4.
3. **Teste:** acrescente `cidade: "Horizonte"` no objeto `aluno`: as caixas dos passos 1 a 3 ganham uma linha a mais, sem mudar nenhum laço.

## Resultado esperado na página

| Caixa (id) | Aparece (uma linha para cada atributo) |
|---|---|
| `chaves` | `nome`, `idade`, `curso`, `turma` |
| `chavesEValores` | `nome: Ana`, `idade: 16`, `curso: Informática`, `turma: 2º ano` |
| `tentativaComPonto` | `nome: undefined`, `idade: undefined`, `curso: undefined`, `turma: undefined` |
| `equipamentoDescrito` | `nome: Projetor`, `sala: Laboratório 2`, `funcionando: true` |

## Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Todos os valores aparecem `undefined` | Usou `aluno.chave` no lugar de `aluno[chave]`. |
| Aparece `nome: nome`, `idade: idade` | Mostrou `chave` duas vezes, em vez de `chave` e `aluno[chave]`. |
| Aparece `undefined` em todas as linhas e nenhuma chave | Usou `aluno["chave"]`, com aspas: isso procura o atributo chamado "chave". Sem aspas, `chave` é a variável. |
| Aparecem `0`, `1`, `2` | O `for in` foi usado num **vetor**. Para vetor, use `for of`. |
| Console: `Uncaught ReferenceError: chave is not defined` | Usou `chave` fora do laço: ela só existe dentro dele. |
