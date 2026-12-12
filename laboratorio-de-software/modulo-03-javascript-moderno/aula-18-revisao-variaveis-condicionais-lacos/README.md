# Aula 18 – Revisão: variáveis, condicionais e laços

**Módulo 03 · JavaScript moderno** · Tipo: aula

## Objetivo

Rodar um arquivo JavaScript com o `node` e rever, do zero prático, as quatro ferramentas que todo programa usa: **variáveis**, **operadores**, **condicionais** (`if`) e **laços** (`for` e `while`).

## O que você vai editar nesta aula

| Arquivo | O que fazer |
|---|---|
| `diagnostico.md` | copie para `meu-laboratorio/diagnostico-18.md` e responda, sem rodar nada (10 minutos) |
| `reforco.md` e `reforco.js` | opcional: exercícios extras, por bloco do diagnóstico, para quem errou ou quer praticar mais (copie o `reforco.js` para `meu-laboratorio/reforco-18.js`) |
| `exercicio.js` | copie para `meu-laboratorio/aula-18.js` e escreva as respostas; as saídas esperadas estão no [`exercicio.md`](exercicio.md) |

## Diagnóstico (10 minutos)

Antes de começar a aula, copie o [`diagnostico.md`](diagnostico.md) para a sua pasta
`meu-laboratorio` e responda **sem rodar o código**. O professor usa as respostas só para saber
onde a turma está: não vale nota.

## 1. Como rodar um arquivo JavaScript

Um programa em JavaScript é um arquivo de texto com final `.js`. O `node` lê o arquivo e executa,
linha por linha, de cima para baixo. No VS Code, abra a pasta onde estão os arquivos
(**File → Open Folder**) e abra o terminal (**Terminal → New Terminal**): ele já começa nessa pasta.

```bash
node -v
```

Deve aparecer `v22` ou mais novo (você instalou na aula 01). Para mostrar algo no terminal, o
programa usa o `console.log`. O arquivo abaixo está na pasta desta aula:

**`exemplo-01-variaveis.js`**

```js
const titulo = 'JavaScript Passo a Passo';
const ano = 2022;
let quantidade = 3;

console.log(titulo);
console.log(ano);

quantidade = quantidade - 1;
console.log(quantidade);
console.log(`O livro ${titulo} tem ${quantidade} exemplares.`);
```

```bash
node exemplo-01-variaveis.js
```

```text
JavaScript Passo a Passo
2022
2
O livro JavaScript Passo a Passo tem 2 exemplares.
```

## 2. Variáveis: `const` e `let`

Uma **variável** é uma caixa com nome que guarda um valor.

| Palavra | Quando usar | O valor pode mudar depois? |
|---|---|:---:|
| `const` | o valor **não** muda (a regra: comece sempre com `const`) | não |
| `let` | o valor **muda** durante o programa | sim |

No exemplo, `titulo` e `ano` ficam como estão; `quantidade` diminui, então é `let`.

- O sinal `=` **guarda** um valor numa variável (`quantidade = quantidade - 1` lê "o novo valor de `quantidade` é o antigo menos 1").
- Os valores têm **tipos**: **número** (`2022`), **texto** entre aspas (`'JavaScript Passo a Passo'`) e **booleano** (`true` ou `false`).
- O texto com crases e `${...}` (a **template string**) mistura texto e variáveis. Dentro do `${ }` vale qualquer variável ou conta.
- Os nomes começam com letra, não têm espaço nem acento e usam maiúscula no meio: `dataDevolucao`.

## 3. Operadores

**`exemplo-02-operadores.js`**

```js
const quantidade = 4;
const emprestados = 3;

console.log(quantidade - emprestados);
console.log(quantidade * 2);
console.log(17 % 4);

console.log(quantidade > emprestados);
console.log(quantidade === 5);
console.log(quantidade !== 5);

const temExemplar = quantidade - emprestados > 0;
const ehInformatica = 'Informática' === 'Informática' && quantidade > 10;
console.log(temExemplar, ehInformatica);

let total = 0;
total += 5;
total++;
console.log(total);
```

```bash
node exemplo-02-operadores.js
```

```text
1
8
1
true
false
true
true false
6
```

| Tipo | Operadores | Para quê |
|---|---|---|
| contas | `+` `-` `*` `/` | somar, subtrair, multiplicar, dividir |
| resto | `%` | o que sobra da divisão: `17 % 4` é `1` (17 = 4 × 4 + 1) |
| comparação | `===` `!==` `<` `>` `<=` `>=` | resultado `true` ou `false` |
| lógicos | `&&` (e) `\|\|` (ou) `!` (não) | combinar `true` e `false` |
| atalhos | `+=` e `++` | `total += 5` é `total = total + 5`; `total++` é `total = total + 1` |

**Cuidado:** `=` **guarda** um valor; `===` **compara**. Escrever `=` onde queria `===` é um dos
erros mais comuns.

## 4. Condicionais: `if`, `else if` e `else`

O `if` executa um bloco só **se** a condição for `true`. O `else` é o "senão"; o `else if` testa
outra condição. O programa entra em **no máximo um** bloco.

**`exemplo-03-condicionais.js`**

```js
const ano = 2017;
const disponiveis = 0;

if (disponiveis > 0) {
  console.log('Pode agendar.');
} else {
  console.log('Sem exemplar agora.');
}

if (ano < 2000) {
  console.log('Acervo antigo');
} else if (ano < 2020) {
  console.log('Acervo intermediário');
} else {
  console.log('Acervo novo');
}
```

```bash
node exemplo-03-condicionais.js
```

```text
Sem exemplar agora.
Acervo intermediário
```

Repare nas **chaves** `{ }` (o bloco do `if`) e no recuo (dois espaços) do que está dentro delas:
o recuo não muda o resultado, mas deixa o código legível.

## 5. Laços: `for` e `while`

Um **laço** repete um bloco. O `for` é o laço de quando você sabe quantas vezes repetir. Tem três
partes entre parênteses: onde começa, até quando continua, e o que muda a cada volta.

O `while` repete **enquanto** a condição for `true`: serve quando não se sabe quantas voltas.

**`exemplo-04-lacos.js`**

```js
for (let numero = 1; numero <= 3; numero++) {
  console.log(`Exemplar ${numero}`);
}

let dias = 3;
while (dias > 0) {
  console.log(`Faltam ${dias} dias para devolver`);
  dias = dias - 1;
}
console.log('Devolva hoje!');
```

```bash
node exemplo-04-lacos.js
```

```text
Exemplar 1
Exemplar 2
Exemplar 3
Faltam 3 dias para devolver
Faltam 2 dias para devolver
Faltam 1 dias para devolver
Devolva hoje!
```

No `for`: `let numero = 1` é o começo, `numero <= 3` é "continue enquanto for verdade" e
`numero++` soma 1 a cada volta. No `while`, **você** precisa mudar a variável dentro do bloco
(`dias = dias - 1`); se esquecer, o laço nunca para (aperte `Ctrl + C` para interromper).

## Exercícios

Siga o [`exercicio.md`](exercicio.md). Copie o `exercicio.js` para a `meu-laboratorio` com o nome
`aula-18.js`; as saídas esperadas estão no `exercicio.md`.

## Reforço (opcional)

Errou algum bloco do diagnóstico, ou quer praticar mais? O [`reforco.md`](reforco.md) tem exercícios extras, um grupo para cada bloco do diagnóstico, do mais fácil ao mais difícil, com a saída esperada. O [`reforco.js`](reforco.js) é o arquivo de partida. As respostas ficam com o professor.

## Erros comuns

| O que aparece | Causa | O que fazer |
|---|---|---|
| `ReferenceError: quantidade is not defined` | usou uma variável que não foi criada (ou escreveu o nome diferente) | confira o nome, letra por letra |
| `TypeError: Assignment to constant variable.` | tentou mudar um `const` | troque o `const` por `let` |
| `SyntaxError: Identifier 'total' has already been declared` | declarou duas vezes o mesmo nome | use um nome diferente em cada exercício |
| o terminal não volta e nada para de aparecer | um `while` que nunca fica falso | aperte `Ctrl + C` e confira se a variável muda dentro do laço |

## Confira

- [ ] Você rodou um arquivo com `node arquivo.js` e leu a saída.
- [ ] Você sabe quando usar `const` e quando usar `let`.
- [ ] Você sabe a diferença entre `=` e `===`.
- [ ] Você escreveu um `if`, um `else if` e um `else`.
- [ ] Você escreveu um `for` e um `while` e sabe quando cada um para.

**Onde isso aparece no React:** o `const` e o `let` guardam os dados de tudo o que a tela mostra; o `if` decide o que aparece na tela (aula 30); e o laço vira a lista de itens, que no React é feita com `map` (aula 29).

Próxima aula: aula 19, revisão de funções, vetores e objetos.
