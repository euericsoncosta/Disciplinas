# Aula 22 – Atividade e correção: else if

**Módulo 05 · Condicionais**

Atividade curta (metade da aula) sobre a [aula 21](../aula-21-else-if-dias-semana/). Na outra metade, a correção.

## Atividade

1. Abra a pasta `aula-22-atividade-e-correcao` no VS Code e o `index.html` no navegador.
2. Use `if`, `else if` e `else` em todas as questões. Mostre cada resultado na caixa indicada.
3. Valide as três entradas com a forma da aula 17 e escreva a mensagem de erro por cima do resultado.

### Enunciado

1. **Conceito do bimestre:** pergunte `"Digite a primeira nota (use ponto, exemplo 8):"` (sugerido `"8"`); a segunda nota é 9 e fica no código. Calcule a média. Média 9 ou mais é conceito A; 7 ou mais, B; 5 ou mais, C; abaixo de 5, D. Caixa `conceitoAluno`, formato `Média ...: conceito ...`. Entrada inválida: `"Nota inválida"`.
2. **Faixa de desconto:** pergunte `"Digite o valor da compra em reais (use ponto, exemplo 150):"` (sugerido `"150"`). Abaixo de 100: 0%; de 100 até menos de 200: 10%; 200 ou mais: 20%. Calcule o valor final. Caixa `descontoCompra`, formato `Desconto: ...% | Valor final: R$ ...`. Entrada inválida: `"Compra inválida"`.
3. **Classificação do IMC:** pergunte `"Digite o peso em kg (use ponto, exemplo 73.5):"` (sugerido `"73.5"`); a altura é 1.75 e fica no código. Calcule o IMC. Abaixo de 18.5: `"Abaixo do peso"`; abaixo de 25: `"Peso normal"`; abaixo de 30: `"Sobrepeso"`; 30 ou mais: `"Obesidade"`. Caixa `resultadoImc`, formato `IMC ...: ...`. Entrada inválida: `"Peso inválido"`.

**Teste** com **Executar de novo**: notas 10, 9, 5, 1 e 0; compras de 80, 99, 100, 200 e 250; pesos 56, 80 e 100; e vírgula, vazio e Cancelar.

## Correção

### Roteiro

1. Depois do tempo da atividade, abra o seu `script.js` e o `index.html` no navegador.
2. Vamos resolver cada questão juntos, no projetor.
3. Compare com o seu código e corrija o que for preciso.
4. Teste todos os casos: digite outros valores nas janelas de pergunta, troque os valores escritos no código e clique em **Executar de novo**. Cada caixa deve mudar de acordo.

### Valores a testar (e o que deve aparecer)

| Questão | Digite | Caixa | Aparece |
|:---:|---|---|---|
| 1 | **OK** (8) | `conceitoAluno` | Média 8.5: conceito B |
| 1 | 10 | `conceitoAluno` | Média 9.5: conceito A |
| 1 | 9 (fronteira: média 9) | `conceitoAluno` | Média 9: conceito A |
| 1 | 5 (fronteira: média 7) | `conceitoAluno` | Média 7: conceito B |
| 1 | 1 (fronteira: média 5) | `conceitoAluno` | Média 5: conceito C |
| 1 | 0 | `conceitoAluno` | Média 4.5: conceito D |
| 1 | `8,5` | `conceitoAluno` | Nota inválida |
| 2 | **OK** (150) | `descontoCompra` | Desconto: 10% \| Valor final: R$ 135 |
| 2 | 80 | `descontoCompra` | Desconto: 0% \| Valor final: R$ 80 |
| 2 | 99 (fronteira) | `descontoCompra` | Desconto: 0% \| Valor final: R$ 99 |
| 2 | 100 (fronteira) | `descontoCompra` | Desconto: 10% \| Valor final: R$ 90 |
| 2 | 200 (fronteira) | `descontoCompra` | Desconto: 20% \| Valor final: R$ 160 |
| 2 | 250 | `descontoCompra` | Desconto: 20% \| Valor final: R$ 200 |
| 2 | vazio | `descontoCompra` | Compra inválida |
| 3 | **OK** (73.5) | `resultadoImc` | IMC 24: Peso normal |
| 3 | 56 | `resultadoImc` | IMC 18.285714285714285: Abaixo do peso |
| 3 | 80 | `resultadoImc` | IMC 26.122448979591837: Sobrepeso |
| 3 | 100 | `resultadoImc` | IMC 32.6530612244898: Obesidade |
| 3 | 56.65625 (fronteira: IMC 18.5) | `resultadoImc` | IMC 18.5: Peso normal |
| 3 | 76.5625 (fronteira: IMC 25) | `resultadoImc` | IMC 25: Sobrepeso |
| 3 | 91.875 (fronteira: IMC 30) | `resultadoImc` | IMC 30: Obesidade |
| 3 | **Cancelar** | `resultadoImc` | Peso inválido |

Com outros pesos o IMC pode ter muitas casas decimais: é esperado.

### Confira no seu código

- [ ] As condições estão na ordem certa: o `else if` só é testado se as condições de cima foram falsas.
- [ ] Teste um valor de **cada faixa** e também os valores na fronteira (ex.: média exatamente 7, compra exatamente 100).
- [ ] O último caso ficou no `else`, sem condição.
- [ ] O IMC usa `peso / altura ** 2`, como na aula 10.
- [ ] A validação usa as três linhas da aula 17 e a mensagem de erro vem **depois** do resultado normal.

### Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Todo mundo tira conceito C | As condições estão em ordem invertida (a menor primeiro): `>= 5` é verdadeiro para 8, 9 e 10, e o resto é pulado. |
| Console: `SyntaxError: expected expression, got keyword 'else'` | Chave `}` faltando ou sobrando antes de um `else`. |
| Console: `SyntaxError: unexpected token: '{'` | `elseif` junto, no lugar de `else if`. |
| O IMC deu um número enorme | Parênteses errados, como `(peso / altura) ** 2`. |
| A nota 8 com a segunda nota 9 aparece como `Média 17` | Esqueceu os parênteses da média: `nota1 + nota2 / 2`. |

Próxima aula: `switch`.
