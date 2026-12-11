# Aula 20 – Arrow function

**Módulo 03 · JavaScript moderno** · Tipo: aula

## Objetivo

Escrever funções com a **arrow function** (`=>`), compará-las com a `function` que você já conhece e usar uma função como **valor**: guardar em uma variável e passar para outra função.

## O que você vai editar nesta aula

| Arquivo | O que fazer |
|---|---|
| `aquecimento.js` | só leitura e execução: veja o aquecimento abaixo |
| `exercicio.js` | copie para `meu-laboratorio/aula-20.js` e escreva as respostas; as saídas esperadas estão no [`exercicio.md`](exercicio.md) |

## Aquecimento (5 minutos)

Abra o `aquecimento.js` desta pasta. **Antes de rodar**, escreva no caderno o que cada
`console.log` mostra. Depois rode `node aquecimento.js` e compare. Se errou, volte à
[ficha de revisão](../aula-19-revisao-funcoes-vetores-objetos/ficha-de-revisao.md).

## 1. A mesma função, de dois jeitos

Você já sabe escrever uma função com `function`. A **arrow function** faz o mesmo com uma escrita
mais curta: o nome vai numa variável (`const`), a **seta** `=>` separa os parâmetros do corpo.

**`exemplo-01-arrow.js`**

```js
// do jeito que você já conhece
function disponiveis(quantidade, emprestados) {
  return quantidade - emprestados;
}

// arrow function, com chaves e return
const disponiveisArrow = (quantidade, emprestados) => {
  return quantidade - emprestados;
};

// arrow function curta: sem chaves, o resultado já é devolvido
const disponiveisCurta = (quantidade, emprestados) => quantidade - emprestados;

console.log(disponiveis(4, 3));
console.log(disponiveisArrow(4, 3));
console.log(disponiveisCurta(4, 3));
```

```bash
node exemplo-01-arrow.js
```

```text
1
1
1
```

Do `function` para a arrow, passo a passo:

| Passo | `function` | arrow function |
|---|---|---|
| 1. o nome | `function disponiveis(...)` | `const disponiveis = (...)` |
| 2. os parâmetros | `(quantidade, emprestados)` | `(quantidade, emprestados)` |
| 3. a seta | (não tem) | `=>` |
| 4. o corpo | `{ return a - b; }` | `{ return a - b; }` ou, curto, só `a - b` |

**Regra da forma curta:** sem chaves, o valor depois da seta é devolvido **sozinho** (não escreva
`return`). Com chaves, volta a precisar do `return`.

## 2. As formas da arrow function

**`exemplo-02-formas.js`**

```js
const aluno = { id: 1, nome: 'Ana Souza', matricula: '2026001', curso: 'Informática' };

const bomDia = () => 'Bom dia, biblioteca!';
const ehAtrasado = (dias) => dias > 0;
const resumoAluno = (aluno) => `${aluno.nome} - ${aluno.curso}`;
const cartao = (aluno) => ({ nome: aluno.nome, matricula: aluno.matricula });

console.log(bomDia());
console.log(ehAtrasado(5));
console.log(resumoAluno(aluno));
console.log(cartao(aluno));
```

```bash
node exemplo-02-formas.js
```

```text
Bom dia, biblioteca!
true
Ana Souza - Informática
{ nome: 'Ana Souza', matricula: '2026001' }
```

| Situação | Escreva |
|---|---|
| nenhum parâmetro | `() => 'texto'` |
| um parâmetro | `(dias) => dias > 0` (na disciplina, **sempre com parênteses**) |
| vários parâmetros | `(a, b) => a + b` |
| devolver um **objeto** na forma curta | `(aluno) => ({ nome: aluno.nome })`: os **parênteses** em volta das chaves dizem "isto é um objeto, não um bloco" |

## 3. Função é um valor

Uma função pode ser guardada em uma variável (como acima) e também **passada para outra função**,
do mesmo jeito que se passa um número ou um texto. A função que **recebe** a outra a chama quando
precisar. Veja uma função `percorrer`, escrita por nós, que repete uma ação para cada item de um vetor:

**`exemplo-03-funcao-como-valor.js`**

```js
const livros = [
  { id: 5, titulo: 'Contos do Litoral', ano: 2015 },
  { id: 6, titulo: 'O Farol e a Tempestade', ano: 2017 },
  { id: 7, titulo: 'Poemas do Sertão', ano: 2012 },
];

function percorrer(lista, acao) {
  for (let i = 0; i < lista.length; i++) {
    acao(lista[i]);
  }
}

// a ação escrita com function
percorrer(livros, function (livro) {
  console.log(livro.titulo);
});

// a mesma ação, com arrow function curta
percorrer(livros, (livro) => console.log(`${livro.titulo} (${livro.ano})`));

// uma ação com mais de uma linha
percorrer(livros, (livro) => {
  if (livro.ano < 2016) {
    console.log(`Antigo: ${livro.titulo}`);
  }
});
```

```bash
node exemplo-03-funcao-como-valor.js
```

```text
Contos do Litoral
O Farol e a Tempestade
Poemas do Sertão
Contos do Litoral (2015)
O Farol e a Tempestade (2017)
Poemas do Sertão (2012)
Antigo: Contos do Litoral
Antigo: Poemas do Sertão
```

A `percorrer` não sabe **o que** fazer com cada livro: quem chama diz, passando a função
(`acao`). Na aula 21, você vai conhecer o `map` e o `filter`, que já vêm prontos no JavaScript e
funcionam exatamente assim: percorrem um vetor e chamam a **sua** função para cada item.

## Exercícios

Siga o [`exercicio.md`](exercicio.md). Copie o `exercicio.js` para a `meu-laboratorio` com o nome `aula-20.js`.

## Erros comuns

| O que aparece | Causa | O que fazer |
|---|---|---|
| a função mostra `undefined` | arrow function com chaves, mas sem `return`: `(n) => { n * 2 }` | escreva `return n * 2;` ou tire as chaves |
| `undefined` ao devolver um objeto | `(a) => { nome: a.nome }`: o JavaScript entende as chaves como um bloco | coloque parênteses: `(a) => ({ nome: a.nome })` |
| `SyntaxError: Unexpected token '>'` | escreveu `->` em vez de `=>` | a seta é o sinal de igual seguido de maior |
| `ReferenceError: Cannot access 'dobro' before initialization` | chamou a arrow function **antes** da linha que a cria | escreva a arrow function antes de usá-la (a `function` tradicional pode ser usada antes; a arrow, não) |

## Confira

- [ ] Você escreveu a mesma função com `function` e com `=>`.
- [ ] Você sabe quando a arrow function precisa de `return` e quando não.
- [ ] Você passou uma função como argumento de outra função.
- [ ] Você leu a mensagem `Cannot access ... before initialization`.

**Onde isso aparece no React:** os componentes e quase todos os trechos de código do React usam arrow function; o `onClick={() => ...}` de um botão (aula 28) e a função do `map` (aula 29) são arrow functions.

Próxima aula: aula 21, `map` e `filter`.
