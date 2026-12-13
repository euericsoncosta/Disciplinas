# Aula 35 – Atividade: funções

**Módulo 07 · Funções**

Atividade sobre as aulas [33](../aula-33-funcoes-declaracao/) e [34](../aula-34-funcoes-com-parametros/). A correção é feita na [aula 36](../aula-36-correcao/).

Problemas que você já resolveu nos módulos anteriores (média, IMC, desconto, tabuada), agora **dentro de funções**, com a conferência da resposta do `prompt` feita pela função `numeroValido`.

## Como fazer

1. Abra a pasta `aula-35-atividade` no VS Code e o `index.html` no navegador. O console fica aberto (`F12`) só para você ver erros.
2. Resolva cada questão logo abaixo do comentário com o mesmo número. Salve (`Ctrl + S`) e clique em **Executar**.
3. Use só funções declaradas com `function`. Nas questões 2, 3 e 4, a função **devolve** o valor com `return`, e quem escreve na página é o código de fora.
4. **Nenhuma função chama `prompt`.** As perguntas ficam fora das funções, e as respostas entram como argumentos.

## Enunciado

1. **Situação do aluno (função que escreve na página):** crie `mostrarSituacao(nome, nota1, nota2, nota3, idCaixa)`. Ela calcula a média das três notas e escreve na caixa `idCaixa` no formato `Carla: média 7 (Aprovado)`. Regra: média 7 ou mais, `Aprovado`; 4 ou mais, `Recuperação`; abaixo de 4, `Reprovado`. Chame para a Carla (8, 7 e 6) na caixa `aluno1`. Para o Diego, **pergunte as três notas fora da função** (de 0 a 10), confira as três com `numeroValido` (copie a função da aula 34) e só então chame a função, na caixa `aluno2`. Se alguma nota for inválida, escreva `Notas inválidas` na caixa `aluno2`.
2. **Classificação do IMC (return):** copie a função `calcularIMC` da aula 34. Crie `classificarIMC(imc)`, que **devolve** o texto: abaixo de 18.5, `Abaixo do peso`; abaixo de 25, `Peso normal`; abaixo de 30, `Sobrepeso`; 30 ou mais, `Obesidade`. Use as duas funções com peso 73.5 e altura 1.75 (valores no código) e mostre na caixa `resultadoImc`: `IMC 24: Peso normal`.
3. **Desconto por faixa (return):** crie `calcularPrecoFinal(valor)`, que devolve o preço com desconto: 200 ou mais, 20%; de 100 a 199.99, 10%; abaixo de 100, sem desconto. Na caixa `compras`, mostre duas compras (230 e 150, no código) e o total: `Compra 1: R$ 184 | Compra 2: R$ 135 | Total: R$ 319`.
4. **Tabuada (return com laço):** crie `montarTabuada(numero)`, que devolve o texto da tabuada de 1 a 10, uma linha por conta (`9 x 1 = 9`). Mostre a tabuada do 9 na caixa `tabuada`.

O programa faz **três perguntas**: as notas do Diego.

## Resultado esperado na página

Aceitando os valores sugeridos (**OK** nas três janelas):

| Caixa (id) | Aparece |
|---|---|
| `aluno1` | `Carla: média 7 (Aprovado)` |
| `aluno2` | `Diego: média 5 (Recuperação)` |
| `resultadoImc` | `IMC 24: Peso normal` |
| `compras` | `Compra 1: R$ 184 \| Compra 2: R$ 135 \| Total: R$ 319` |
| `tabuada` | `9 x 1 = 9` até `9 x 10 = 90`, uma por linha |

## Roteiro de testes

**Questão 1: digite as três notas do Diego e clique em Executar de novo.**

| Digite (as três notas) | `aluno2` | Ramo |
|:---:|---|---|
| **OK**, **OK**, **OK** (4, 5 e 6) | Diego: média 5 (Recuperação) | 4 ou mais, abaixo de 7 |
| `7`, `7`, `7` | Diego: média 7 (Aprovado) | fronteira: 7 aprova |
| `4`, `4`, `4` | Diego: média 4 (Recuperação) | fronteira: 4 é recuperação |
| `3`, `4`, `4` | Diego: média 3.6666666666666665 (Reprovado) | abaixo de 4 |
| `0`, `0`, `0` | Diego: média 0 (Reprovado) | menores valores aceitos |
| `10`, `10`, `10` | Diego: média 10 (Aprovado) | maiores valores aceitos |
| `11`, **OK**, **OK** | Notas inválidas | passou de 10 |
| `5,5` (vírgula), **OK**, **OK** | Notas inválidas | vírgula |
| `abc`, **OK**, **OK** | Notas inválidas | texto |
| **OK**, **OK**, vazio | Notas inválidas | vazio na terceira |
| **OK**, **Cancelar** | Notas inválidas | `null` na segunda (as três janelas ainda abrem) |

**Questões 2, 3 e 4: troque os valores escritos no código e clique em Executar de novo.**

| Troque por | Aparece |
|---|---|
| peso 50 e altura 1.8 | `IMC 15.432098765432098: Abaixo do peso` |
| peso 56.65625 e altura 1.75 (IMC exato 18.5) | `IMC 18.5: Peso normal` |
| peso 76.5625 e altura 1.75 (IMC exato 25) | `IMC 25: Sobrepeso` |
| peso 91.875 e altura 1.75 (IMC exato 30) | `IMC 30: Obesidade` |
| compras 80 e 100 | `Compra 1: R$ 80 \| Compra 2: R$ 90 \| Total: R$ 170` |
| compras 200 e 99 | `Compra 1: R$ 160 \| Compra 2: R$ 99 \| Total: R$ 259` |
| compras 199.99 e 100 | `Compra 1: R$ 179.991 \| Compra 2: R$ 90 \| Total: R$ 269.991` |
| tabuada do 4 | `4 x 1 = 4` até `4 x 10 = 40` |

## Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Console: `ReferenceError: numeroValido is not defined` | A função `numeroValido` não foi copiada da aula 34. |
| Console: `TypeError: can't access property "textContent", document.getElementById(...) is null` | `"idCaixa"` entre aspas dentro da função, ou id errado na chamada. |
| Aparece `undefined` no lugar do valor | A função não tem `return`, ou o `return` ficou dentro de um `if` que não foi executado. |
| A tabuada mostra só a primeira linha | O `return` ficou **dentro** do laço. |
