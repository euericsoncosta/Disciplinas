# Aula 19 – Diagnóstico (10 minutos)

- **Nome:** (seu nome)

Quatro blocos curtos sobre o que a aula revisa.

Sem rodar o código e sem consultar nada: para cada questão, escreva **o que aparece no terminal**. Se não souber, escreva "não sei": o objetivo é o professor saber **onde a turma está**, não dar nota.

## Bloco A – funções

### Questão 1

```js
function dobrar(n) {
  return n * 2;
}
console.log(dobrar(4));
```

**O que aparece no terminal?**

(resposta)

### Questão 2

```js
function saudar(nome) {
  console.log('Oi ' + nome);
}
console.log(saudar('Ana'));
```

**O que aparece no terminal?**

(resposta)

## Bloco B – vetores

### Questão 3

```js
const letras = ['a', 'b', 'c'];
console.log(letras[1]);
```

**O que aparece no terminal?**

(resposta)

### Questão 4

```js
const numeros = [1, 2];
numeros.push(3);
console.log(numeros.length);
```

**O que aparece no terminal?**

(resposta)

### Questão 5

```js
const valores = [2, 4, 6];
let soma = 0;
for (let i = 0; i < valores.length; i++) {
  soma += valores[i];
}
console.log(soma);
```

**O que aparece no terminal?**

(resposta)

## Bloco C – objetos

### Questão 6

```js
const livro = { titulo: 'Contos do Litoral', ano: 2015 };
console.log(livro.ano);
```

**O que aparece no terminal?**

(resposta)

### Questão 7

```js
const aluno = { nome: 'Ana', serie: '1º ano' };
aluno.serie = '2º ano';
console.log(aluno.serie);
```

**O que aparece no terminal?**

(resposta)

### Questão 8

```js
const login = { token: 'x1', funcionario: { nome: 'Marta' } };
console.log(login.funcionario.nome);
```

**O que aparece no terminal?**

(resposta)

## Bloco D – vetor de objetos

### Questão 9

```js
const livros = [{ titulo: 'A' }, { titulo: 'B' }];
console.log(livros[1].titulo);
```

**O que aparece no terminal?**

(resposta)

### Questão 10

```js
const anos = [{ ano: 2015 }, { ano: 2020 }, { ano: 2023 }];
let novos = 0;
for (let i = 0; i < anos.length; i++) {
  if (anos[i].ano > 2018) {
    novos++;
  }
}
console.log(novos);
```

**O que aparece no terminal?**

(resposta)
