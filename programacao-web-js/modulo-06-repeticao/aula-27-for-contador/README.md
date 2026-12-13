# Aula 27 – for: criando um contador

**Módulo 06 · Repetição**

## Objetivo

Usar o `for` para repetir um número conhecido de vezes, comparar com o `while` da [aula 25](../aula-25-while-contador/), combinar o laço com um `if` e usar um limite digitado pela pessoa.

## Conceito

- **`for (início; condição; passo) { ... }`:** junta em uma linha as três partes de um contador.
  - **início:** `let i = 1` (roda uma vez, antes de tudo);
  - **condição:** `i <= 10` (testada antes de cada volta);
  - **passo:** `i = i + 1` (roda no fim de cada volta).
- **`i`:** nome curto e tradicional para o contador do `for` (de *índice*). Pode ser qualquer nome.
- **`while` x `for`:** fazem a mesma coisa. Use `for` quando **sabe quantas voltas** serão (de 1 a 10, a tabuada) e `while` quando **depende de algo** que você não sabe antes (juntar até chegar na meta).
- **Laço com `if` dentro:** a cada volta, o `if` decide se aquela volta faz algo.

```js
// while (aula 25)                     // for (aula 27)
let i = 1;                             for (let i = 1; i <= 10; i = i + 1) {
while (i <= 10) {                        texto = texto + i + "\n";
  texto = texto + i + "\n";            }
  i = i + 1;
}
```

### Limite digitado: pergunte e confira antes do laço

O limite do passo 1 vem do `prompt`, com a mesma validação da aula 25 e o mesmo **teto**:

```js
let respostaQuantidade = prompt("Digite até que número contar (de 0 a 100, exemplo 10):", "10");
let quantidade = Number(respostaQuantidade);
let quantidadeValida = respostaQuantidade !== null && respostaQuantidade !== "" && quantidade >= 0 && quantidade <= @TETO@;
```

A validação ganha um **teto**: `&& numero <= 100`. Sem ele, alguém digitando `1000000` faria o laço montar um texto gigante e a aba travar. Por isso, **nos laços a conferência vem antes do laço**: `if (valido) { laço } else { aviso }`. Nas aulas do Módulo 05 o aviso era escrito *por cima* do resultado; com laço isso não serve, porque o laço já teria rodado com o valor ruim.

Com `for`, o teto importa ainda mais: o `for` é o laço que as pessoas usam para "contar até N", e é fácil esquecer que N pode ser enorme. Com o limite `0`, o laço **não roda nenhuma vez** e a caixa fica vazia: não é erro.

| O que a pessoa faz | O que o programa vê | Passa na validação? |
|---|---|:---:|
| digita `10` | `"10"` → `10` | sim |
| digita `0` | `0` (o laço não roda nenhuma vez) | sim |
| digita `100` | `100` (o teto) | sim |
| digita `101` | `101` (`101 <= 100` é `false`) | não |
| digita `10,5` (vírgula) | `NaN` | não |
| digita `abc` | `NaN` | não |
| deixa vazio e aperta **OK** | `""` | não |
| aperta **Cancelar** | `null` | não |
| digita `-3` | `-3` | não |

## Passo a passo

1. Abra a pasta `aula-27-for-contador` no VS Code e o `index.html` no navegador. O console fica aberto (`F12`) só para você ver erros.
2. No `script.js`, faça os passos 1 a 3. Salve e clique em **Executar** a cada passo. O programa faz duas perguntas: o limite do passo 1 e o número da tabuada do passo 3.
3. **Teste:** clique em **Executar de novo** com os valores do roteiro abaixo.
4. No passo 4, pense: o passo do `for` pode ser `i = i + 2`.

## Resultado esperado na página

Aceitando os valores sugeridos (**OK** nas duas janelas):

| Caixa (id) | Aparece |
|---|---|
| `contagem` | os números de 1 a 10, um por linha |
| `numerosPares` | `2 4 6 8 10 12 14 16 18 20` |
| `tabuadaDoNumero` | `8 x 1 = 8` até `8 x 10 = 80`, uma por linha |

### Roteiro de ramos a testar

| Digite | Caixa | Aparece |
|:---:|---|---|
| passo 1: `0` | `contagem` | vazia (o laço **não roda**) |
| passo 1: `1` | `contagem` | só `1` |
| passo 1: `100` | `contagem` | 1 a 100: o teto |
| passo 1: `101` | `contagem` | Número inválido |
| passo 1: `10,5`, `abc`, vazio ou **Cancelar** | `contagem` | Número inválido |
| passo 3: `5` | `tabuadaDoNumero` | `5 x 1 = 5` até `5 x 10 = 50` |
| passo 3: `0` | `tabuadaDoNumero` | `0 x 1 = 0` até `0 x 10 = 0` |
| passo 3: `abc`, vazio ou **Cancelar** | `tabuadaDoNumero` | Número inválido |

## Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Console: `SyntaxError: redeclaration of let i` | Vírgula no lugar de ponto e vírgula no `for`: as três partes são separadas por **ponto e vírgula**. |
| Console: `SyntaxError: redeclaration of let texto` | `let texto = "";` escrito duas vezes. Cada variável é criada com `let` **uma vez**; depois, só `texto = ...`. |
| A página trava | Passo do `for` no sentido errado (ex.: `i = i - 1` com `i <= 10`): laço infinito. Feche a aba, conserte e salve. |
| Aparecem os números de 1 a 20, não só os pares | O `if` ficou fora do laço, ou a condição do par está errada. |
| A contagem vai de 1 a 9 | Condição `i < 10` no lugar de `i <= 10`. |
| Com `101` a página demora ou trava | Faltou o teto na validação, ou o laço ficou fora do `if (quantidadeValida)`. |
