# Aula 17 – Condição if: algoritmo de votos

**Módulo 05 · Condicionais**

## Objetivo

Usar o `if` para executar um trecho de código só quando uma condição for verdadeira, montando um algoritmo que diz se uma pessoa pode votar, qual é o tipo de voto dela e quem venceu a eleição do grêmio. A partir desta aula, o programa também **confere o que a pessoa digitou**.

## Conceito

- **`if`:** executa o bloco entre `{ }` **somente** se a condição for `true`. Se for `false`, o bloco é pulado.
- **Valor padrão + if:** um jeito comum de decidir é começar a variável com um valor e trocá-lo dentro do `if`:

```js
let situacao = "Reprovado";
if (nota >= 6) {
  situacao = "Aprovado";
}
```

- **Vários ifs:** quando há várias faixas, cada uma ganha o seu `if`. Cuidado para as faixas **não se sobreporem**.
- **Regra do voto no Brasil (Constituição):** menos de 16 anos não vota; 16 e 17 anos, facultativo; de 18 a 70 anos, obrigatório; mais de 70 anos, facultativo.

### Validar o que foi digitado (a forma que vamos usar sempre)

Na aula 15 você viu que o programa não percebe uma vírgula, um campo vazio ou o **Cancelar**: ele só mostra um resultado estranho. Agora que existe o `if`, o programa pode conferir. **Esta é a única forma que usaremos, em todas as aulas daqui em diante:**

```js
let respostaIdade = prompt("Digite sua idade em anos (exemplo 16):", "16");
let idade = Number(respostaIdade);
let idadeValida = respostaIdade !== null && respostaIdade !== "" && idade >= 0;
```

`idadeValida` é um Boolean (aula 14) que junta três perguntas com `&&`:

| Parte | Pega o quê |
|---|---|
| `respostaIdade !== null` | **Cancelar** (o `prompt` devolve `null`) |
| `respostaIdade !== ""` | campo vazio |
| `idade >= 0` | texto no lugar de número e vírgula decimal (viram `NaN`, e `NaN >= 0` é `false`), e também números negativos |

| O que a pessoa faz | O que o programa vê | Passa na validação? |
|---|---|:---:|
| digita `16` | `"16"` → `16` | sim |
| digita `16,5` (vírgula) | `"16,5"` → `NaN` (`NaN >= 0` é `false`) | não |
| digita `abc` | `"abc"` → `NaN` | não |
| deixa vazio e aperta **OK** | `""` | não (`resposta !== ""`) |
| aperta **Cancelar** | `null` | não (`resposta !== null`) |
| digita `-3` | `-3` (`-3 >= 0` é `false`) | não |

Depois de mostrar o resultado normal, um `if` escreve a mensagem de erro **por cima**, na mesma caixa:

```js
if (!idadeValida) {
  document.getElementById("situacaoEleitor").textContent = "Idade inválida";
}
```

O `!` (aula 14) inverte: `!idadeValida` é `true` quando a idade **não** é válida.

**Limite conhecido:** uma resposta só com espaços (`" "`) vira `0` e passa na validação. Não vamos tratar isso.

**Uma forma simplificada:** o programa ainda **calcula com o dado inválido** (por exemplo, compara `NaN` com 16) e só depois avisa por cima. Funciona para estas aulas, mas não é a forma definitiva: no módulo de funções (aula 34) você verá como **conferir antes de usar** o dado.

## Passo a passo

1. Abra a pasta `aula-17-if-algoritmo-de-votos` no VS Code e o `index.html` no navegador. O console fica aberto (`F12`) só para você ver erros; os resultados aparecem nas caixas.
2. No `script.js`, faça os passos 1 a 5. Salve e clique em **Executar** a cada passo. O programa faz três perguntas: a idade e os votos de cada chapa.
3. No passo 6, **clique em Executar de novo** para cada valor do roteiro abaixo.

## Resultado esperado na página

Aceitando os valores sugeridos (**OK** nas três janelas):

| Caixa (id) | Aparece |
|---|---|
| `situacaoEleitor` | Pode votar |
| `tipoEleitor` | Voto facultativo |
| `resultadoGremio` | Chapa A venceu |

### Roteiro de ramos a testar

Cada linha atinge um caminho diferente do programa. Teste todas:

| Idade digitada | `situacaoEleitor` | `tipoEleitor` | Ramo |
|:---:|---|---|---|
| 15 | Ainda não pode votar | Não vota | menos de 16 |
| 16 | Pode votar | Voto facultativo | fronteira: começa a votar |
| 17 | Pode votar | Voto facultativo | fim da faixa facultativa |
| 18 | Pode votar | Voto obrigatório | fronteira: começa a obrigatoriedade |
| 70 | Pode votar | Voto obrigatório | fronteira: último dia obrigatório |
| 71 | Pode votar | Voto facultativo | mais de 70 |
| `16,5` | Idade inválida | Idade inválida | vírgula |
| `abc` | Idade inválida | Idade inválida | texto |
| vazio + **OK** | Idade inválida | Idade inválida | vazio |
| **Cancelar** | Idade inválida | Idade inválida | `null` |

| Votos A e B digitados | `resultadoGremio` | Ramo |
|:---:|---|---|
| 14 e 11 | Chapa A venceu | A maior |
| 9 e 11 | Chapa B venceu | B maior |
| 12 e 12 | Empate | iguais |
| `11,5` e 11 | Votos inválidos | vírgula |
| **Cancelar** em um deles | Votos inválidos | `null` |

## Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Console: `SyntaxError: missing ( before condition` | Faltaram os parênteses da condição: o certo é `if (idade >= 16) {`. |
| Console: `SyntaxError: missing ) after condition` | Faltou fechar o parêntese: `if (idade >= 16 {`. |
| Console: `SyntaxError: missing } in compound statement` | Faltou fechar uma chave `}`. Cada `{` precisa do seu `}`. |
| A caixa mostra sempre o mesmo texto, para qualquer idade | A condição usa `=` (guardar) no lugar de `===` ou `>=`. |
| Com 17 anos aparece "Voto obrigatório" | As faixas se sobrepõem ou o limite está errado (`>` no lugar de `>=`). Confira os limites de cada `if`. |
| A caixa `tipoEleitor` fica vazia | Nenhum `if` foi verdadeiro para aquela idade: falta uma faixa. |
| A mensagem "Idade inválida" nunca aparece | O `if (!idadeValida)` ficou **antes** de mostrar o resultado normal: o resultado normal escreve por cima. A mensagem de erro vem **depois**. |
| Console: `ReferenceError: idadeValida is not defined` | Falta a linha que cria `idadeValida`, ou o nome foi escrito diferente. |
