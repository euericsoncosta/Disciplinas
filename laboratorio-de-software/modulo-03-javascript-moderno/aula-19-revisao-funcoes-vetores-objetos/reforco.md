# Aula 19 – Reforço (exercícios extras)

- **Nome:** (seu nome)

São exercícios **extras** e opcionais: servem para quem errou o diagnóstico (ou quer praticar mais). Só usam o que as aulas 18 e 19 ensinam.

Cada bloco tem o mesmo nome de um bloco do **diagnóstico**: refaça os blocos em que você errou. Os exercícios vão do mais fácil ao mais difícil. Copie o `reforco.js` para a `meu-laboratorio` (`reforco-19.js`), escreva cada resposta **embaixo do comentário** dele e rode com `node reforco-19.js`. Compare com a **saída esperada**. Os dados de cada exercício já estão no `reforco.js`; cada exercício usa nomes de variável só dele.

## Bloco A – funções

Para quem errou as questões 1 a 3: escrever e chamar uma função e a diferença entre `return` e `console.log`.

### Exercício A1 – Dobro (nível 1, fácil)

Escreva a função `dobro(n)`, que **devolve** o dobro de `n`. Mostre `dobro(4)`.

Saída esperada:

```text
8
```

### Exercício A2 – Saudação (nível 2)

Escreva `saudacao(nome)`, que devolve o texto `Olá, NOME!`. Chame com `Ana` e com `Bruno`.

Saída esperada:

```text
Olá, Ana!
Olá, Bruno!
```

### Exercício A3 – Exemplares disponíveis (nível 3)

Escreva `disponiveisA3(quantidade, emprestados)`, que devolve a diferença. Use a função para decidir: se sobrar exemplar, mostre `Pode agendar`; se não, `Sem exemplar`.

Saída esperada:

```text
Pode agendar
Sem exemplar
```

### Exercício A4 – Preço com desconto (nível 4, desafio)

Escreva `comDesconto(preco, percentual)`, que devolve o preço já com o desconto. Mostre o resultado para 40 com 25% e para 10 com 50%.

Saída esperada:

```text
30
5
```

## Bloco B – vetores

Para quem errou as questões 4 a 6: posições do vetor (a primeira é a 0), `length`, `push` e `includes`.

### Exercício B1 – Primeiro e último (nível 1, fácil)

Mostre o primeiro e o último item do vetor, sem contar na mão: use `length`.

Dado:

```js
const frutasB1 = ['maçã', 'banana', 'uva'];
```

Saída esperada:

```text
maçã
uva
```

### Exercício B2 – Entrar na fila (nível 2)

Acrescente `Carla` ao fim da fila e mostre quantas pessoas há.

Dado:

```js
const filaB2 = ['Ana', 'Bruno'];
```

Saída esperada:

```text
3
```

### Exercício B3 – Lista numerada (nível 3)

Mostre os preços no formato da saída, com um `for` (a numeração começa em 1).

Dado:

```js
const precosB3 = [6, 4, 8];
```

Saída esperada:

```text
Item 1: R$ 6
Item 2: R$ 4
Item 3: R$ 8
```

### Exercício B4 – Total do pedido (nível 4, desafio)

Some todos os preços com um `for` e mostre o total.

Dado:

```js
const precosB4 = [6, 4, 8];
let totalB4 = 0;
```

Saída esperada:

```text
Total: R$ 18
```

### Exercício B5 – Está na lista? (nível 4, desafio)

Mostre `Diego está matriculado` se ele estiver no vetor e `Diego não está matriculado` se não estiver. Teste também com `Ana`.

Dado:

```js
const matriculadosB5 = ['Ana', 'Bruno', 'Carla'];
```

Saída esperada:

```text
Diego não está matriculado
```

## Bloco C – objetos

Para quem errou as questões 7 e 8: ler e mudar propriedades com o ponto, e objeto dentro de objeto.

### Exercício C1 – Ler o produto (nível 1, fácil)

Mostre o nome e o preço do produto, no formato da saída.

Dado:

```js
const produtoC1 = { nome: 'Coxinha', preco: 6 };
```

Saída esperada:

```text
Coxinha: R$ 6
```

### Exercício C2 – Mudar o preço (nível 2)

O preço subiu para 7. Mude a propriedade e mostre o produto de novo.

Dado:

```js
const produtoC2 = { nome: 'Suco', preco: 4 };
```

Saída esperada:

```text
Suco: R$ 7
```

### Exercício C3 – Objeto dentro de objeto (nível 3)

Mostre `NOME pediu R$ TOTAL`, lendo o nome dentro de `cliente`.

Dado:

```js
const pedidoC3 = { cliente: { nome: 'Ana', curso: 'Informática' }, total: 14 };
```

Saída esperada:

```text
Ana pediu R$ 14
```

### Exercício C4 – Função que recebe um objeto (nível 4, desafio)

Escreva `resumoAlunoC4(aluno)`, que devolve `NOME - CURSO`. Chame com os dois alunos.

Dado:

```js
const anaC4 = { nome: 'Ana Souza', curso: 'Informática' };
const carlaC4 = { nome: 'Carla Dias', curso: 'Enfermagem' };
```

Saída esperada:

```text
Ana Souza - Informática
Carla Dias - Enfermagem
```

## Bloco D – vetor de objetos

Para quem errou as questões 9 e 10: o formato dos dados da API (um vetor com um objeto por item). Aqui, a cantina.

### Exercício D1 – Um item pelo índice (nível 1, fácil)

Mostre o nome do **segundo** produto.

Dado:

```js
const produtosD1 = [
  { nome: 'Coxinha', preco: 6, quantidade: 30 },
  { nome: 'Suco', preco: 4, quantidade: 0 },
  { nome: 'Pastel', preco: 8, quantidade: 12 },
];
```

Saída esperada:

```text
Suco
```

### Exercício D2 – Percorrer a lista (nível 2)

Mostre todos os produtos no formato `NOME: R$ PREÇO`.

Dado:

```js
const produtosD2 = [
  { nome: 'Coxinha', preco: 6, quantidade: 30 },
  { nome: 'Suco', preco: 4, quantidade: 0 },
  { nome: 'Pastel', preco: 8, quantidade: 12 },
];
```

Saída esperada:

```text
Coxinha: R$ 6
Suco: R$ 4
Pastel: R$ 8
```

### Exercício D3 – Contar os sem estoque (nível 3)

Conte quantos produtos têm `quantidade` igual a 0 e mostre `Sem estoque: N`.

Dado:

```js
const produtosD3 = [
  { nome: 'Coxinha', preco: 6, quantidade: 30 },
  { nome: 'Suco', preco: 4, quantidade: 0 },
  { nome: 'Pastel', preco: 8, quantidade: 12 },
];
let semEstoqueD3 = 0;
```

Saída esperada:

```text
Sem estoque: 1
```

### Exercício D4 – Valor do estoque (nível 4, desafio)

Some `preco * quantidade` de cada produto e mostre o valor total do estoque.

Dado:

```js
const produtosD4 = [
  { nome: 'Coxinha', preco: 6, quantidade: 30 },
  { nome: 'Suco', preco: 4, quantidade: 0 },
  { nome: 'Pastel', preco: 8, quantidade: 12 },
];
let valorD4 = 0;
```

Saída esperada:

```text
Estoque: R$ 276
```

### Exercício D5 – O mais caro (nível 4, desafio)

Escreva `maisCaro(lista)`, que devolve o **nome** do produto de maior preço. Mostre o resultado.

Dado:

```js
const produtosD5 = [
  { nome: 'Coxinha', preco: 6, quantidade: 30 },
  { nome: 'Suco', preco: 4, quantidade: 0 },
  { nome: 'Pastel', preco: 8, quantidade: 12 },
];
```

Saída esperada:

```text
Pastel
```
