# Aula 18 – Reforço (exercícios extras)

- **Nome:** (seu nome)

São exercícios **extras** e opcionais: servem para quem errou o diagnóstico (ou quer praticar mais). Só usam o que a aula 18 ensina.

Cada bloco tem o mesmo nome de um bloco do **diagnóstico**: refaça os blocos em que você errou. Os exercícios vão do mais fácil ao mais difícil. Copie o `reforco.js` para a `meu-laboratorio` (`reforco-18.js`), escreva cada resposta **embaixo do comentário** dele e rode com `node reforco-18.js`. Compare com a **saída esperada**. Os dados de cada exercício já estão no `reforco.js`; cada exercício usa nomes de variável só dele.

## Bloco A – variáveis e textos

Para quem errou as questões 1 e 2: guardar valores, mudar um `let` e montar frases com template string.

### Exercício A1 – Preço na cantina (nível 1, fácil)

Mostre o produto e o preço no formato da saída, com uma template string.

Dado:

```js
const produtoA1 = 'Coxinha';
const precoA1 = 6;
```

Saída esperada:

```text
Coxinha custa R$ 6
```

### Exercício A2 – Pagando a compra (nível 2)

O saldo é `let`. Desconte a compra do saldo e mostre o saldo novo.

Dado:

```js
let saldoA2 = 20;
const compraA2 = 8;
```

Saída esperada:

```text
Saldo: R$ 12
```

### Exercício A3 – Trocando dois valores (nível 3)

Troque o conteúdo das duas variáveis (use uma terceira, `auxiliar`) e mostre as duas.

Dado:

```js
let esquerdaA3 = 'Ana';
let direitaA3 = 'Bruno';
```

Saída esperada:

```text
esquerda: Bruno, direita: Ana
```

### Exercício A4 – Contador de visitas (nível 4, desafio)

Some 1 à variável três vezes (use `++`) e mostre o total. Depois, some 10 de uma vez (use `+=`) e mostre de novo.

Dado:

```js
let visitasA4 = 0;
```

Saída esperada:

```text
Visitas: 3
Visitas: 13
```

## Bloco B – operadores e comparações

Para quem errou as questões 3 a 5: contas, o resto da divisão (`%`) e comparações com `&&`.

### Exercício B1 – Resto da divisão (nível 1, fácil)

São 17 biscoitos em caixas de 5. Mostre quantas caixas completas e quantos biscoitos sobram. Dica: `%` dá as sobras.

Dado:

```js
const biscoitosB1 = 17;
const porCaixaB1 = 5;
```

Saída esperada:

```text
Caixas: 3
Sobram: 2
```

### Exercício B2 – Pode entrar? (nível 2)

Mostre `true` ou `false` para a pergunta "a idade é 18 ou mais?".

Dado:

```js
const idadeB2 = 16;
```

Saída esperada:

```text
Pode entrar? false
```

### Exercício B3 – Duas condições (nível 3)

O aluno só retira livro se a matrícula está ativa **e** a mensalidade está em dia. Mostre o resultado com `&&`.

Dado:

```js
const matriculaAtivaB3 = true;
const emDiaB3 = false;
```

Saída esperada:

```text
Pode retirar? false
```

### Exercício B4 – Desconto em porcentagem (nível 4, desafio)

Calcule quanto o aluno paga: o preço menos o desconto em porcentagem (preço * desconto / 100).

Dado:

```js
const precoB4 = 40;
const descontoB4 = 25;
```

Saída esperada:

```text
Paga: R$ 30
```

## Bloco C – condicionais

Para quem errou as questões 6 e 7. Depois de acertar a saída pedida, **troque o valor** da variável e rode de novo: cada ramo do `if` tem de aparecer.

### Exercício C1 – Tem estoque? (nível 1, fácil)

Mostre `Disponível` se há exemplar e `Sem estoque` se não há. Teste também com `3`.

Dado:

```js
const exemplaresC1 = 0;
```

Saída esperada:

```text
Sem estoque
```

### Exercício C2 – Faixa de idade (nível 2)

Mostre `Criança` (menos de 12), `Jovem` (de 12 a 17) ou `Adulto` (18 ou mais). Teste também com `8` e `30`.

Dado:

```js
const idadeC2 = 15;
```

Saída esperada:

```text
Jovem
```

### Exercício C3 – Nota e frequência (nível 3)

Aprovado: nota 7 ou mais **e** frequência 75 ou mais. Se só a nota basta, mostre `Reprovado por falta`; senão, `Reprovado por nota`. Teste também com nota 8 e frequência 90; e com nota 5 e frequência 90.

Dado:

```js
const notaC3 = 8;
const frequenciaC3 = 70;
```

Saída esperada:

```text
Reprovado por falta
```

### Exercício C4 – Ano bissexto (nível 4, desafio)

Um ano é bissexto se é divisível por 4 e não por 100, **ou** se é divisível por 400. Mostre `Bissexto` ou `Comum`. Teste também com `1900`, `2000` e `2025`.

Dado:

```js
const anoC4 = 2024;
```

Saída esperada:

```text
Bissexto
```

## Bloco D – laços

Para quem errou as questões 8 a 10. Em cada exercício, simule no caderno as primeiras voltas antes de rodar.

### Exercício D1 – Contar até 5 (nível 1, fácil)

Mostre `Linha 1` até `Linha 5` com um `for`.

Saída esperada:

```text
Linha 1
Linha 2
Linha 3
Linha 4
Linha 5
```

### Exercício D2 – Contagem regressiva (nível 2)

Com um `while`, mostre de 5 até 1 e, no fim, `Decolar!`.

Dado:

```js
let faltamD2 = 5;
```

Saída esperada:

```text
5
4
3
2
1
Decolar!
```

### Exercício D3 – Soma de 1 a 10 (nível 3)

Some os números de 1 a 10 com um `for` e mostre o total no fim (uma vez só).

Dado:

```js
let somaD3 = 0;
```

Saída esperada:

```text
Soma: 55
```

### Exercício D4 – Tabuada do 3 (nível 4, desafio)

Mostre a tabuada do 3, de 1 a 5, no formato da saída.

Saída esperada:

```text
3 x 1 = 3
3 x 2 = 6
3 x 3 = 9
3 x 4 = 12
3 x 5 = 15
```

### Exercício D5 – Contar os pares (nível 4, desafio)

De 1 a 20, conte quantos números são pares (`n % 2 === 0`) e mostre só o total, no fim.

Dado:

```js
let paresD5 = 0;
```

Saída esperada:

```text
Pares: 10
```
