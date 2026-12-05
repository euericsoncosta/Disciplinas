# Aula 22 – Atividade e correção: else if

**Módulo 05 · Condicionais**

Atividade curta (metade da aula) sobre a [aula 21](../aula-21-else-if-dias-semana/). Na outra metade, a correção.

## Atividade

1. Abra a pasta `aula-22-atividade-e-correcao` no VS Code e o `index.html` no navegador, com o console aberto (`F12`).
2. Use `if`, `else if` e `else` em todas as questões. Mostre cada resultado na caixa indicada.

### Enunciado

1. **Conceito do bimestre:** notas 8 e 9. Calcule a média. Média 9 ou mais é conceito A; 7 ou mais, B; 5 ou mais, C; abaixo de 5, D. Caixa `conceitoAluno`, formato `Média ...: conceito ...`
2. **Faixa de desconto:** compra de 150 reais. Abaixo de 100: 0%; de 100 até menos de 200: 10%; 200 ou mais: 20%. Calcule o valor final. Caixa `descontoCompra`, formato `Desconto: ...% | Valor final: R$ ...`
3. **Classificação do IMC:** peso 73.5 e altura 1.75. Calcule o IMC. Abaixo de 18.5: `"Abaixo do peso"`; abaixo de 25: `"Peso normal"`; abaixo de 30: `"Sobrepeso"`; 30 ou mais: `"Obesidade"`. Caixa `resultadoImc`, formato `IMC ...: ...`

**Teste** trocando os valores, salvando e atualizando: notas 10 e 9, 5 e 6, 3 e 4; compras de 80 e 250; peso 40.5, 63 e 72 com altura 1.5.

## Correção

### Roteiro

1. Depois do tempo da atividade, abra o seu `script.js` e o `index.html` no navegador, com o console aberto.
2. Vamos resolver cada questão juntos, no projetor.
3. Compare com o seu código e corrija o que for preciso.
4. Troque os valores das variáveis e atualize a página para testar todos os casos: cada caixa deve mudar de acordo.

### Confira no seu código

- [ ] As condições estão na ordem certa: o `else if` só é testado se as condições de cima foram falsas.
- [ ] Teste um valor de **cada faixa** e também os valores na fronteira (ex.: média exatamente 7, compra exatamente 100).
- [ ] O último caso ficou no `else`, sem condição.
- [ ] O IMC usa `peso / altura ** 2`, como na aula 10.

### Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Todo mundo tira conceito C | As condições estão em ordem invertida (a menor primeiro): `>= 5` é verdadeiro para 8, 9 e 10, e o resto é pulado. |
| Console: `Uncaught SyntaxError: Unexpected token 'else'` | Chave `}` faltando ou sobrando antes de um `else`. |
| Console: `Uncaught SyntaxError: Unexpected token '{'` | `elseif` ou `else If`: são duas palavras, em minúsculas: `else if`. |
| O IMC deu um número enorme | Parênteses errados, como `(peso / altura) ** 2`. |

Próxima aula: `switch`.
