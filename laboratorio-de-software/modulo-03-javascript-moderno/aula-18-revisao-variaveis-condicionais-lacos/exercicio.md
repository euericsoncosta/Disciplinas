# Aula 18 – Exercícios

- **Nome:** (seu nome)

Copie o arquivo `exercicio.js` desta pasta para a sua pasta `meu-laboratorio`, com o nome `aula-18.js`, e escreva a sua resposta de cada exercício **embaixo do comentário dele**. Rode com `node aula-18.js` e compare com a **saída esperada**. Dê um nome diferente a cada variável e a cada função: o JavaScript não deixa declarar o mesmo nome duas vezes.

## Exercício 1 – Nome e matrícula

Mostre o aluno no formato da saída, usando as duas variáveis dadas e uma template string.

Dado:

```js
const nome = 'Ana Souza';
const matricula = '2026001';
```

Saída esperada:

```text
Ana Souza (matrícula 2026001)
```

## Exercício 2 – Exemplares disponíveis

O livro tem 4 exemplares e 3 estão emprestados. Calcule e mostre quantos estão disponíveis.

Dado:

```js
const quantidade = 4;
const emprestados = 3;
```

Saída esperada:

```text
Disponíveis: 1
```

## Exercício 3 – Grupos de trabalho

São 17 alunos em grupos de 4. Mostre quantos grupos completos se formam e quantos alunos sobram. Dica: `%` dá as sobras; os grupos completos são `(total - sobras) / grupo`.

Dado:

```js
const total = 17;
const porGrupo = 4;
```

Saída esperada:

```text
Grupos completos: 4
Sobram: 1
```

## Exercício 4 – Atrasado ou não

Guarde em uma variável o resultado de "os dias de atraso são maiores que 0" e mostre.

Dado:

```js
const diasAtraso = 5;
```

Saída esperada:

```text
true
```

## Exercício 5 – Disponível ou não

Mostre `Disponível` se há exemplares, ou `Indisponível` se não há.

Dado:

```js
const disponiveis = 0;
```

Saída esperada:

```text
Indisponível
```

Dica: Troque o valor de `disponiveis` para 2 e rode de novo: a saída deve mudar.

## Exercício 6 – Faixa do livro

Mostre `Antigo` para livros antes de 2000, `Normal` de 2000 a 2019 e `Novo` de 2020 em diante.

Dado:

```js
const ano = 2012;
```

Saída esperada:

```text
Normal
```

Dica: Teste com 1990 e 2024.

## Exercício 7 – Turma de Informática

Mostre `true` se o aluno é de Informática **e** do 2º ano, senão `false`.

Dado:

```js
const curso = 'Informática';
const serie = '2º ano';
```

Saída esperada:

```text
true
```

## Exercício 8 – Contagem de exemplares

Mostre `Exemplar 1` até `Exemplar 5`, um por linha.

Saída esperada:

```text
Exemplar 1
Exemplar 2
Exemplar 3
Exemplar 4
Exemplar 5
```

## Exercício 9 – Soma de 1 a 10

Some os números de 1 a 10 com um `for` e mostre o total.

Saída esperada:

```text
Soma: 55
```

## Exercício 10 – Contagem regressiva

Com um `while`, mostre quantos dias faltam, de 3 até 1, e depois `Devolva hoje!`.

Dado:

```js
let faltam = 3;
```

Saída esperada:

```text
Faltam 3 dias
Faltam 2 dias
Faltam 1 dias
Devolva hoje!
```

## Exercício 11 – Só os pares

De 1 a 10, mostre `Par: N` apenas para os números pares. Dica: um número é par quando `n % 2 === 0`.

Saída esperada:

```text
Par: 2
Par: 4
Par: 6
Par: 8
Par: 10
```

## Exercício 12 – Cantina: total do pedido

Na cantina, 3 coxinhas custam R$ 6 cada e 2 sucos custam R$ 4 cada. Mostre o total do pedido.

Dado:

```js
const coxinhas = 3;
const precoCoxinha = 6;
const sucos = 2;
const precoSuco = 4;
```

Saída esperada:

```text
Total: R$ 26
```
