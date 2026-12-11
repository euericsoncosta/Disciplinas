# Ficha de revisão: aulas 18 e 19

Guarde esta folha. Ela resume o que o módulo 03 supõe que você já sabe.

## Variáveis e valores

| Para | Escreva | Exemplo |
|---|---|---|
| valor que não muda | `const` | `const ano = 2022;` |
| valor que muda | `let` | `let quantidade = 3;` |
| texto com variáveis | crases e `${}` | `` `Livro: ${titulo}` `` |
| mostrar no terminal | `console.log` | `console.log(quantidade);` |

Tipos: número (`2022`), texto (`'Ana'`), booleano (`true`, `false`).

## Operadores

| | |
|---|---|
| contas | `+` `-` `*` `/` e `%` (resto) |
| comparar | `===` `!==` `<` `>` `<=` `>=` |
| combinar | `&&` (e), `\|\|` (ou), `!` (não) |
| atalhos | `total += 5`, `total++` |

## Decisões e repetições

```js
if (disponiveis > 0) {
  console.log('Pode agendar.');
} else if (disponiveis === 0) {
  console.log('Sem exemplar.');
} else {
  console.log('Confira os dados.');
}

for (let i = 0; i < 3; i++) {
  console.log(i);
}

while (dias > 0) {
  dias = dias - 1;
}
```

## Funções

```js
function disponiveis(quantidade, emprestados) {
  return quantidade - emprestados;
}
const livres = disponiveis(4, 3);
```

`return` devolve o valor; `console.log` só mostra.

## Vetores

```js
const titulos = ['A', 'B', 'C'];
titulos[0];                 // 'A' (o primeiro é a posição 0)
titulos.length;             // 3
titulos[titulos.length - 1]; // 'C' (o último)
titulos.push('D');          // acrescenta no fim
titulos.includes('B');      // true
```

## Objetos

```js
const aluno = { nome: 'Ana Souza', curso: 'Informática' };
aluno.nome;               // 'Ana Souza'
aluno.serie = '2º ano';   // muda ou cria uma propriedade
```

## Vetor de objetos (o formato da API)

```js
const livros = [
  { id: 5, titulo: 'Contos do Litoral', ano: 2015 },
  { id: 6, titulo: 'O Farol e a Tempestade', ano: 2017 },
];
livros[1].titulo;  // 'O Farol e a Tempestade'
for (let i = 0; i < livros.length; i++) {
  console.log(livros[i].titulo);
}
```

## Erros que você já sabe ler

| Mensagem | Quase sempre é |
|---|---|
| `ReferenceError: x is not defined` | nome escrito diferente, ou variável não criada |
| `TypeError: Assignment to constant variable.` | mudou um `const` |
| `SyntaxError: Identifier 'x' has already been declared` | o mesmo nome declarado duas vezes |
| `TypeError: Cannot read properties of undefined (reading 'x')` | posição que não existe no vetor, ou propriedade de algo que é `undefined` |
