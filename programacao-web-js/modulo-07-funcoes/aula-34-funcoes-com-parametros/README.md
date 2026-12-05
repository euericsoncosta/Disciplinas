# Aula 34 – Funções sem parâmetros e com parâmetros

**Módulo 07 · Funções**

## Objetivo

Criar funções sem parâmetros e com parâmetros, reaproveitar uma regra de aulas anteriores dentro de uma função e, como complemento, usar `return` para devolver um valor.

## Conceito

- **Função sem parâmetros:** faz sempre a mesma coisa. Parênteses vazios na declaração e na chamada.
- **Função com parâmetros:** recebe valores e o resultado muda conforme eles.
  - **Parâmetro** é o nome na declaração: `function mostrarDados(nome, idade)`.
  - **Argumento** é o valor na chamada: `mostrarDados("Bruno", 17)`.
  - Os valores entram **na ordem**: o primeiro argumento vai para o primeiro parâmetro, e assim por diante.

```js
function mostrarNome() {
  document.getElementById("seuNome").textContent = "Meu nome é Ana";
}

function mostrarDados(nome, idade) {
  document.getElementById("dados").textContent = `${nome} tem ${idade} anos`;
}

mostrarNome();
mostrarDados("Bruno", 17);
```

### Complemento: `return`

Até aqui, as funções **escreviam** direto na página. Com `return`, a função **devolve** um valor para quem chamou. Quem chamou decide o que fazer: mostrar, guardar numa variável ou usar em outra conta.

```js
function dobro(numero) {
  return numero * 2;
}

let resultado = dobro(21);   // resultado recebe 42
```

- O `return` encerra a função: o que vier depois dele, dentro da função, não é executado.
- Função **sem** `return` devolve `undefined`.

## Passo a passo

1. Abra a pasta `aula-34-funcoes-com-parametros` no VS Code e o `index.html` no navegador, com o console aberto (`F12`).
2. Faça os passos 1 e 2 com o seu nome e a sua idade.
3. **Passo 3:** a regra do voto da [aula 21](../../modulo-05-condicionais/aula-21-else-if-dias-semana/) agora dentro de uma função. **Teste com 15, 16, 18, 70 e 71**, trocando o valor na chamada.
4. **Passos 4 e 5:** funções que **devolvem** o valor com `return`; quem mostra na página é o código de fora.
5. **Teste:** no passo 5, troque para 150 com 10%.

## Resultado esperado na página

| Caixa (id) | Aparece |
|---|---|
| `seuNome` | `Meu nome é ...` (o seu nome) |
| `dados` | `... tem ... anos` (o seu nome e a sua idade) |
| `voto` | com `("Ana", 16)`: `Ana, 16 anos: voto facultativo`. Com 15: `não vota`; 18 e 70: `voto obrigatório`; 71: `voto facultativo` |
| `resultadoImc` | `IMC: 24` |
| `desconto` | `Valor final: R$ 184` (com 150 e 10%: `Valor final: R$ 135`) |

## Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Aparece `IMC: undefined` | Faltou o `return` na função: ela calcula, mas não devolve nada. |
| Aparece `NaN` | Faltou um argumento na chamada (ex.: `calcularValorFinal(230)`): o parâmetro que faltou fica `undefined`, e a conta dá `NaN`. |
| O nome e a idade aparecem trocados (`16 tem Ana anos`) | Argumentos na ordem errada na chamada. |
| Console: `Uncaught ReferenceError: idade is not defined` | Usou o parâmetro **fora** da função. Parâmetros só existem dentro dela. |
| Nada aparece e o console não mostra erro | Faltou chamar a função. |
