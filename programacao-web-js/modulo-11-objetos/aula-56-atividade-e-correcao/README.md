# Aula 56 – Atividade e correção: objetos

**Módulo 11 · Objetos**

Atividade curta (metade da aula) sobre as aulas [53](../aula-53-objetos-atributos-valores/), [54](../aula-54-objeto-nome-idade/) e [55](../aula-55-objeto-concatenar-alterar/). Na outra metade, a correção.

## Atividade

1. Abra a pasta `aula-56-atividade-e-correcao` no VS Code e o `index.html` no navegador, com o console aberto (`F12`).
2. Os objetos `produto` e `time` e a variável `quantidadeVendida` já estão no começo do `script.js`. Use o ponto para ler e para mudar os atributos.

### Enunciado

1. **Produto:** mostre os dados do objeto `produto` na caixa `dadosProduto`, no formato `Notebook: R$ 2400 | Estoque: 5`.
2. **Venda:** se houver estoque para a `quantidadeVendida`, diminua o estoque do objeto e mostre `Venda de 2: estoque agora é 3`. Senão, mostre `Estoque insuficiente: só há 5`. Caixa `resultadoVenda`.
3. **Promoção:** mude o atributo `preco` do objeto para o preço com 10% de desconto e mostre `Preço com 10% de desconto: R$ 2160`. Caixa `precoPromocional`.
4. **Interclasse:** com o objeto `time`, calcule os pontos (vitória vale 3, empate vale 1, derrota vale 0) e o total de jogos. Caixa `classificacao`, formato `Bits FC (2º ano de Informática): 10 pontos em 5 jogos`.

**Teste:** venda de 5 e de 6 unidades; um time com 0 vitórias.

## Correção

### Roteiro

1. Depois do tempo da atividade, abra o seu `script.js` e o `index.html` no navegador, com o console aberto.
2. Vamos resolver cada questão juntos, no projetor.
3. Compare com o seu código e corrija o que for preciso.
4. Troque os valores (venda de 5 e de 6, time sem vitórias) e confira cada caixa.

### Confira no seu código

- [ ] Todos os valores vêm dos atributos (`produto.preco`, `time.vitorias`), não de números escritos à mão.
- [ ] Na questão 2, o estoque do **objeto** muda (`produto.estoque = ...`), e a condição aceita vender exatamente o que há em estoque.
- [ ] Na questão 3, o atributo `preco` do objeto foi mudado, não só mostrado.
- [ ] Nenhuma caixa mostra `[object Object]` ou `undefined`.

### Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Aparece `[object Object]` | O objeto inteiro foi escrito na caixa. Escreva os atributos. |
| Aparece `undefined` | Nome de atributo diferente do objeto (`produto.preço`, `time.vitoria`). |
| A venda de 5 dá "Estoque insuficiente" | Condição `>` no lugar de `>=`: vender exatamente o que há é permitido. |
| O estoque mostrado não muda | Calculou o novo estoque numa variável, mas não guardou no objeto. |
| Os pontos dão um número enorme (`31...`) | Algum valor do objeto ficou entre aspas, e o `+` juntou textos. |
