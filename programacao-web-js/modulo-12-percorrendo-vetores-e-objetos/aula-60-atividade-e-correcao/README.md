# Aula 60 – Atividade e correção: inventário do laboratório

**Módulo 12 · Percorrendo vetores e objetos**

Atividade sobre o módulo 12, juntando **vetor de objetos**, **`for of`**, **`if`** e **funções**. É a mesma estrutura do projeto de cadastro do módulo 15. Depois da atividade, a correção.

## Atividade

1. Abra a pasta `aula-60-atividade-e-correcao` no VS Code e o `index.html` no navegador, com o console aberto (`F12`).
2. O vetor `equipamentos` já está no começo do `script.js`: cada equipamento é um objeto com `nome`, `quantidade` e `funcionando`.

### Enunciado

1. **Descrever um equipamento:** crie a função `descreverEquipamento(item)`, que recebe **um** objeto do vetor e **devolve** o texto `Computador: 18 de 20 funcionando`.
2. **Atualizar a tela:** crie a função `atualizarTela()`, que percorre o vetor `equipamentos` com `for of` e escreve as três caixas:
   - a) `inventario`: um equipamento por linha, usando a função da questão 1. Vetor vazio: `Nenhum equipamento cadastrado`.
   - b) `conserto`: com `if`, só os que têm algum com defeito (funcionando menor que a quantidade), no formato `Projetor: 1 com defeito`, um por linha. Se nenhum tiver defeito: `Nenhum equipamento com defeito`.
   - c) `totais`: `Total: 24 equipamentos, 20 funcionando`.

   Chame `atualizarTela()` no fim do `script.js`.
3. **Cadastrar (formulário):** crie a função `cadastrarEquipamento()`, do botão **Cadastrar equipamento**. Ela lê os campos `nomeEquipamento`, `quantidadeEquipamento` e `funcionandoEquipamento` e escreve na caixa `avisoCadastro`:
   - nome vazio ou algum número vazio: `Preencha todos os campos`;
   - quantidade ou funcionando que não seja um número de 0 a 1000 (use a função `numeroValido`, da aula 38): `Digite números de 0 a 1000`;
   - funcionando maior que a quantidade (converta com `Number()`): `Funcionando não pode ser maior que a quantidade`;
   - tudo certo: adiciona um objeto `{ nome: nome, quantidade: quantidade, funcionando: funcionando }` ao vetor com `push` (com os números convertidos), escreve `Cadastrado: Webcam` e chama `atualizarTela()`.

**Limite conhecido:** o `numeroValido` aceita números com casas decimais: `2.5` passa, e o equipamento é cadastrado com quantidade 2.5. Fica como está na atividade principal.

**Teste:** cadastrar com um campo vazio; cadastrar com um número negativo (`-1`); cadastrar com funcionando maior que a quantidade; cadastrar uma Webcam com 3 e 3; vetor com um equipamento só; vetor vazio.

### Desafio opcional

Faça o `cadastrarEquipamento` **recusar** quantidade ou funcionando com casas decimais (`2.5`), com o aviso `Use números inteiros`, usando só o que você já aprendeu. **Dica:** o resto da divisão por 1 (`%`, aula 09) de um número inteiro é sempre `0`. Teste com `2.5`, `3` e `0`. Em que ordem entra essa conferência, em relação às outras?

## Correção

### Roteiro

1. Depois do tempo da atividade, abra o seu `script.js` e o `index.html` no navegador, com o console aberto.
2. Vamos resolver cada questão juntos, no projetor.
3. Compare com o seu código e corrija o que for preciso.
4. Faça todos os testes do enunciado: troque o vetor do começo (um equipamento, vazio) e use o formulário.

### Confira no seu código

- [ ] `descreverEquipamento` **devolve** o texto (`return`) e não escreve na página.
- [ ] `atualizarTela` usa `for of` e é chamada no fim do arquivo **e** depois de cada cadastro.
- [ ] Os totais começam em 0 **dentro** de `atualizarTela`, para não somar de novo a cada atualização.
- [ ] O vetor `equipamentos` é declarado **fora** das funções.
- [ ] No cadastro, a ordem é: campo vazio, depois `numeroValido`, depois a comparação entre os números.
- [ ] Os números são convertidos com `Number()` antes de comparar e antes do `push`.
- [ ] Nenhum id da página tem o mesmo nome de uma variável ou função.

### Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Os totais aumentam toda vez que cadastra, mais do que deveriam | Os totais foram declarados **fora** de `atualizarTela`: a cada chamada, somam em cima do valor antigo. |
| O total de equipamentos vira um número estranho (`243` em vez de `27`) | O equipamento novo entrou com a quantidade como **texto** (sem `Number()`), e o `+` juntou. |
| Cadastra, mas as caixas não mudam | Faltou chamar `atualizarTela()` depois do `push`. |
| A lista de conserto mostra todos os equipamentos | O `if` ficou fora do laço, ou a condição está invertida. |
| Aparece `[object Object]` | Escreveu o objeto (`item`) em vez dos atributos (`item.nome`, …). |
| Digitar `-1` cadastra o equipamento | Faltou conferir com `numeroValido` antes de comparar e de cadastrar. O `min="0"` do campo não impede isso: o formulário só avisa quando o usuário clica no botão do próprio formulário, e o seu botão chama a sua função. |
| Letras ou vírgula no campo de número mostram `Preencha todos os campos` | No Firefox, o campo de número devolve `""` (vazio) para o que não é número válido, então cai na primeira conferência. É o esperado. |
| `Funcionando não pode ser maior...` aparece com 3 e 20 | Comparou textos (`"3" > "20"` é verdadeiro, porque compara letra por letra). Converta com `Number()` antes de comparar. |
| Ao clicar, o console mostra `ReferenceError: cadastrarEquipamento is not defined` | A função não existe ou tem nome diferente do `onclick`. |
