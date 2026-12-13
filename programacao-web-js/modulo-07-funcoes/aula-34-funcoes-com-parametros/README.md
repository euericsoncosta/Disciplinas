# Aula 34 – Funções sem parâmetros e com parâmetros

**Módulo 07 · Funções**

## Objetivo

Criar funções sem parâmetros e com parâmetros, usar `return` para devolver um valor e **conferir a resposta do `prompt` antes de usá-la**, com uma função que devolve `true` ou `false`.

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

### `return`: a função devolve um valor

Até aqui, as funções **escreviam** direto na página. Com `return`, a função **devolve** um valor para quem chamou. Quem chamou decide o que fazer: mostrar, guardar numa variável ou usar em outra conta.

```js
function dobro(numero) {
  return numero * 2;
}

let resultado = dobro(21);   // resultado recebe 42
```

- O `return` encerra a função: o que vier depois dele, dentro da função, não é executado.
- Função **sem** `return` devolve `undefined`.

### Conferir antes de usar: a função `numeroValido`

Nos módulos 05 e 06, a resposta do `prompt` era conferida com três linhas soltas. No módulo 05, o programa **calculava primeiro e avisava depois**, por cima. Agora, com `return`, uma função pequena faz a conferência e o programa **só calcula se ela devolver `true`**:

Veja as duas formas **lado a lado**:

**Antes (módulos 05 e 06): três linhas soltas, e o programa calcula mesmo com o dado inválido.**

```js
let respostaIdade = prompt("Digite a idade da Ana em anos (de 0 a 120, exemplo 16):", "16");
let idade = Number(respostaIdade);
let idadeValida = respostaIdade !== null && respostaIdade !== "" && idade >= 0;
// ... calcula e mostra o resultado ...
if (!idadeValida) {
  // ... escreve "Idade inválida" por cima ...
}
```

**Agora (a partir desta aula): uma função confere antes, e o cálculo só acontece se a resposta for válida.**

```js
function numeroValido(resposta, minimo, maximo) {
  return resposta !== null && resposta !== "" && Number(resposta) >= minimo && Number(resposta) <= maximo;
}

let respostaIdade = prompt("Digite a idade da Ana em anos (de 0 a 120, exemplo 16):", "16");
if (numeroValido(respostaIdade, 0, 120)) {
  verificarVoto("Ana", Number(respostaIdade));
} else {
  document.getElementById("voto").textContent = "Idade inválida";
}
```

**Esta é a forma a usar daqui em diante.** Duas observações:

- A função `numeroValido` **não chama `prompt`**. A pergunta fica fora, e a resposta entra na função como argumento.
- **Limites conhecidos** (os mesmos dos módulos anteriores): uma resposta só com espaços (`" "`) vira `0` e passa; e `16.5` passa como número, mesmo onde o programa esperava um número inteiro.

## Passo a passo

1. Abra a pasta `aula-34-funcoes-com-parametros` no VS Code e o `index.html` no navegador. O console fica aberto (`F12`) só para você ver erros; os resultados aparecem nas caixas.
2. Faça os passos 1 e 2 com o seu nome e a sua idade.
3. **Passo 3:** função que **devolve** o valor com `return`; quem mostra na página é o código de fora.
4. **Passo 4:** a regra do voto da [aula 21](../../modulo-05-condicionais/aula-21-else-if-dias-semana/) dentro de uma função, com a idade perguntada e conferida por `numeroValido`.
5. **Passo 5:** o IMC devolvido por uma função, com peso e altura perguntados e conferidos. O programa faz **três perguntas**: a idade, o peso e a altura.
6. **Teste:** clique em **Executar de novo** e digite os valores do roteiro abaixo.

## Resultado esperado na página

Aceitando os valores sugeridos (**OK** nas três janelas):

| Caixa (id) | Aparece |
|---|---|
| `seuNome` | `Meu nome é ...` (o seu nome) |
| `dados` | `... tem ... anos` (o seu nome e a sua idade) |
| `desconto` | `Valor final: R$ 184` (com 150 e 10%: `Valor final: R$ 135`) |
| `voto` | `Ana, 16 anos: voto facultativo` |
| `resultadoImc` | `IMC: 24` |

### Roteiro de ramos a testar

**Idade (primeira pergunta):**

| Digite | `voto` | Ramo |
|:---:|---|---|
| **OK** (16) | Ana, 16 anos: voto facultativo | 16 e 17 |
| `15` | Ana, 15 anos: não vota | menos de 16 (fronteira) |
| `17` | Ana, 17 anos: voto facultativo | 16 e 17 (fronteira) |
| `18` | Ana, 18 anos: voto obrigatório | 18 a 70 (fronteira) |
| `70` | Ana, 70 anos: voto obrigatório | 18 a 70 (fronteira) |
| `71` | Ana, 71 anos: voto facultativo | mais de 70 (fronteira) |
| `0` | Ana, 0 anos: não vota | menor valor aceito |
| `120` | Ana, 120 anos: voto facultativo | maior valor aceito |
| `121` ou `-1` | Idade inválida | fora do intervalo |
| `16,5` (vírgula) | Idade inválida | `Number("16,5")` dá `NaN` |
| `abc` | Idade inválida | texto no lugar de número |
| vazio | Idade inválida | `""` |
| **Cancelar** | Idade inválida | `null` |

**Peso e altura (segunda e terceira perguntas):**

| Digite (peso e altura) | `resultadoImc` | Ramo |
|:---:|---|---|
| **OK** e **OK** (73.5 e 1.75) | IMC: 24 | os dois válidos |
| `50` e `1.8` | IMC: 15.432098765432098 | muitas casas decimais |
| `20` e `1` | IMC: 20 | menores valores aceitos |
| `300` e `2.5` | IMC: 48 | maiores valores aceitos |
| `19` e **OK** | Dados inválidos | peso abaixo de 20 |
| `301` e **OK** | Dados inválidos | peso acima de 300 |
| **OK** e `0.9` ou `2.6` | Dados inválidos | altura fora de 1 a 2.5 |
| `73,5` (vírgula) e **OK** | Dados inválidos | vírgula |
| **OK** e **Cancelar** | Dados inválidos | `null` na altura |

## Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Aparece `IMC: undefined` | Faltou o `return` na função: ela calcula, mas não devolve nada. |
| Aparece `NaN` | Faltou um argumento na chamada (ex.: `calcularValorFinal(230)`): o parâmetro que faltou fica `undefined`, e a conta dá `NaN`. |
| O nome e a idade aparecem trocados (`16 tem Ana anos`) | Argumentos na ordem errada na chamada. |
| Console: `ReferenceError: idade is not defined` | Usou o parâmetro **fora** da função. Parâmetros só existem dentro dela. |
| Console: `ReferenceError: numeroValido is not defined` | A função `numeroValido` não foi copiada, ou o nome foi escrito diferente na chamada. |
| Mostra o resultado e depois "Idade inválida" por cima | O aviso foi escrito **fora** do `else`. Com `numeroValido`, o programa calcula **ou** avisa, nunca os dois. |
| Uma janela de pergunta abre a cada chamada da função | O `prompt` foi escrito **dentro** de uma função. As perguntas ficam fora. |
| Nada aparece e o console não mostra erro | Faltou chamar a função. |
