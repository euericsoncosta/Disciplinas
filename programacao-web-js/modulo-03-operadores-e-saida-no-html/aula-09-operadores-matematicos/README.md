# Aula 09 – Operadores matemáticos

**Módulo 03 · Operadores matemáticos e saída no HTML**

## Objetivo

Entender o que é um operador e usar os seis operadores matemáticos do JavaScript em contas do dia a dia, guardando os resultados em variáveis.

## Conceito

- **Operador:** um símbolo que faz uma operação com valores. Os operadores matemáticos fazem contas e devolvem um número.
- **Para que servem:** calcular troco, média, desconto, divisão de conta, área… Quase todo programa faz contas.

| Operador | Nome | Exemplo | Resultado |
|:---:|---|---|---|
| `+` | soma | `10 + 3` | `13` |
| `-` | subtração | `10 - 3` | `7` |
| `*` | multiplicação | `10 * 3` | `30` |
| `/` | divisão | `10 / 4` | `2.5` |
| `%` | resto da divisão | `10 % 3` | `1` |
| `**` | potência | `10 ** 2` | `100` |

- **Resto (`%`):** é o que sobra numa divisão inteira. `10 % 3` dá `1` porque 10 dividido por 3 dá 3 e sobra 1. O resto de um número dividido por 2 é sempre `0` ou `1`.
- **Decimais:** o resultado usa **ponto**: `2.5`, não `2,5`.
- **Guardar o resultado:** é comum guardar a conta em uma variável e depois mostrar a variável.

```js
let conta = 120;
let amigos = 4;
let porPessoa = conta / amigos;
console.log(`Cada um paga R$ ${porPessoa}`);   // Cada um paga R$ 30
```

### Contas com o que a pessoa digita: `Number()`

O `prompt` devolve **texto**. Com texto, o `+` **junta** em vez de somar: `"2" + "3"` dá `"23"`. Para fazer a conta, converta o texto em número com `Number(...)`.

```js
let a = prompt("Digite o primeiro número (exemplo 2):", "2");
let b = prompt("Digite o segundo número (exemplo 3):", "3");
console.log("Sem Number:", a + b);                    // Sem Number: 23
console.log("Com Number:", Number(a) + Number(b));    // Com Number: 5
```

- **Number("2.5"):** vira o número `2.5`. Digite o decimal com **ponto**.
- **Number("2,5"):** com vírgula, o resultado é `NaN` (*Not a Number*, "não é um número"). O mesmo acontece com letras, como `Number("abc")`.
- **Campo vazio ou Cancelar:** `Number("")` e `Number(null)` dão `0`, sem nenhum aviso. Cuidado: o programa continua e calcula com zero.
- Dá para converter na hora de perguntar: `Number(prompt("Quanto pagou?", "50"))`.
- Nos passos 1 e 3 a 7 os valores ficam no código, para você olhar só o operador. Nos passos 2 e 8 eles vêm do `prompt`.

## Passo a passo

1. Abra a pasta `aula-09-operadores-matematicos` no VS Code e o `index.html` no navegador, com o console aberto (`F12` → aba **Console**).
2. No `script.js`, faça os passos 1 a 8, salvando (`Ctrl + S`) e clicando em **Executar** a cada passo. Nos passos 2 e 8 janelas de pergunta aparecem: clique em **OK** para aceitar o valor sugerido ou digite o seu.
3. Monte as frases com interpolação, usando as variáveis, e não os números escritos à mão.

## Resultado esperado no console

```
17 + 5 = 22
17 - 5 = 12
17 * 5 = 85
17 / 5 = 3.4
17 % 5 = 2
17 ** 5 = 1419857
Troco: R$ 32
Cada um paga: R$ 30
Desconto: R$ 8
Resto de 7 por 2: 1
Alunos sem grupo: 1
Área do laboratório: 36 m²
Sem Number: 45
Com Number: 9
```

Isso vale com os valores sugeridos aceitos. No passo 8, a resposta sem `Number` junta os textos (`45`), e com `Number` soma (`9`).

No passo 5, ao trocar o número no código: 8 e 20 dão resto `0`, e 7 e 15 dão resto `1`. Os números com resto `0` na divisão por 2 são os **pares**.

## Erros comuns na entrada

Testados no passo 2 (valor pago, com 18 de lanche) e no passo 8 (números 4 e 5):

| O que você digita | O que aparece | Por quê |
|---|---|---|
| `50` | `Troco: R$ 32` | Tudo certo. |
| `50,5` (vírgula) | `Troco: R$ NaN` | `Number("50,5")` não entende vírgula. Use ponto: `50.5`. |
| `abc` (texto) | `Troco: R$ NaN` | Texto que não é número vira `NaN`. |
| campo vazio | `Troco: R$ -18` | O vazio vira `0`: o programa calcula com zero e não avisa. |
| **Cancelar** | `Troco: R$ -18` | `null` vira `0`, e acontece o mesmo. |
| passo 8 sem `Number`, digitando `4` e `5` | `Sem Number: 45` | O `+` junta textos. |
| `number(...)` em minúsculo | `ReferenceError: number is not defined` | O nome certo é `Number`, com `N` maiúsculo. |

> **O programa parou de perguntar?** Foi a caixa de impedir novas janelas do Firefox (veja a [aula 05](../../modulo-02-variaveis-e-tipos/aula-05-variaveis/README.md#o-programa-parou-de-perguntar)). Feche a aba e abra a página de novo.
