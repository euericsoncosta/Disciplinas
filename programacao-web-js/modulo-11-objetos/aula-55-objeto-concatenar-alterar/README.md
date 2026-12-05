# Aula 55 – Objetos: concatenar, mudar atributo e tira-dúvidas

**Módulo 11 · Objetos**

## Objetivo

Mostrar os atributos de um objeto numa frase, mudar o valor de um atributo, passar objetos para uma função e tirar as dúvidas do módulo.

## Conceito

### Concatenar nome e idade

```js
let aluno = { nome: "Ana", idade: 16 };
`${aluno.nome} tem ${aluno.idade} anos`        // "Ana tem 16 anos"
aluno.nome + " tem " + aluno.idade + " anos"   // o mesmo, com +
```

### Mudar o valor de um atributo

```js
aluno.idade = 17;               // passa a valer 17
aluno.idade = aluno.idade + 1;  // soma 1 ao valor atual
```

É igual a mudar uma variável, só que com o nome do objeto e o ponto na frente. O objeto continua o mesmo; só aquele atributo muda.

### Função que recebe um objeto

```js
function apresentar(pessoa) {
  return `${pessoa.nome} tem ${pessoa.idade} anos`;
}

apresentar(aluno);    // "Ana tem 16 anos"
```

O parâmetro `pessoa` recebe o objeto inteiro, e dentro da função `pessoa.nome` e `pessoa.idade` funcionam. A mesma função serve para qualquer objeto com `nome` e `idade`.

## Tira-dúvidas

- **`aluno.nome` e `nome` são a mesma coisa?** Não. `aluno.nome` é o atributo `nome` **do objeto** `aluno`. Uma variável `nome`, solta, é outra coisa.
- **Por que aparece `[object Object]`?** Porque o objeto inteiro foi escrito na página. Escreva os atributos (aula 54).
- **Posso mudar um objeto declarado com `const`?** Pode mudar os **atributos** (`aluno.idade = 17;` funciona). O que não pode é trocar o objeto inteiro (`aluno = { ... };` dá `Uncaught TypeError: Assignment to constant variable.`).
- **E se eu fizer `aluno.curso = "Informática";` e o atributo `curso` não existir?** O atributo é **criado**. Cuidado com nomes errados: `aluno.idadee = 17;` cria um atributo novo e não muda a idade.
- **Maiúsculas importam?** Sim. `aluno.Nome` é `undefined` se o atributo se chama `nome`.
- **Quando usar vetor e quando usar objeto?** Vetor para uma **lista** de coisas do mesmo tipo; objeto para a **descrição** de uma coisa só (aula 53).
- **Dá para ter objeto dentro de vetor?** Dá, e é muito usado: uma lista de alunos em que cada aluno é um objeto. É a aula 59.

## Passo a passo

1. Abra a pasta `aula-55-objeto-concatenar-alterar` no VS Code e o `index.html` no navegador, com o console aberto (`F12`).
2. O objeto `aluno` já está no começo do `script.js`. Faça os passos 1 a 3, **na ordem**.
3. **Passo 4 (tira-dúvidas):** escolha uma pergunta acima, teste no código e depois apague o teste.
4. **Teste:** troque a idade inicial e os dados do colega.

## Resultado esperado na página

| Caixa (id) | Aparece |
|---|---|
| `apresentacao` | `Ana tem 16 anos` |
| `depoisAniversario` | `Depois do aniversário: Ana tem 17 anos` |
| `doisAlunos` | `Ana tem 17 anos` e, na linha de baixo, `Bruno tem 17 anos` |

No console, depois do passo 2: `{nome: 'Ana', idade: 17}`.

## Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| A idade não muda, sem erro | Nome do atributo errado na mudança (`aluno.idadee = ...`): foi criado um atributo novo. Confira no console. |
| `apresentacao` já mostra 17 | A mudança da idade foi escrita **antes** do passo 1. A ordem das linhas importa. |
| Aparece `Ana tem 161 anos` | A idade virou texto em algum momento (por exemplo, `idade: "16"` com aspas), e o `+ 1` juntou em vez de somar. |
| `doisAlunos` mostra a Ana duas vezes | Dentro da função foi usado `aluno.nome` em vez de `pessoa.nome`: a função ignora o objeto que recebeu. |
| Console: `Uncaught TypeError: Cannot read properties of undefined (reading 'nome')` | Faltou passar o objeto na chamada: `apresentar()` em vez de `apresentar(colega)`. |
| Console: `Uncaught TypeError: Assignment to constant variable.` | O objeto foi declarado com `const` e depois trocado inteiro (`aluno = {...}`). Mude só os atributos, ou use `let`. |
