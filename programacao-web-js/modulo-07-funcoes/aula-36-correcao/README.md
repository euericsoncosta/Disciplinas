# Aula 36 – Correção da atividade de funções

**Módulo 07 · Funções**

Esta aula é a correção da **[Aula 35 – Atividade: funções](../aula-35-atividade/)**. Não há arquivos novos: use a pasta da aula 35.

### Roteiro

1. Depois do tempo da atividade, abra o seu `script.js` e o `index.html` no navegador, com o console aberto.
2. Vamos resolver cada questão juntos, no projetor.
3. Compare com o seu código e corrija o que for preciso.
4. Troque os valores nas chamadas das funções e atualize a página para testar todos os casos: cada caixa deve mudar de acordo.

## Confira no seu código

- [ ] Toda função foi declarada com `function` e **chamada** com o mesmo nome.
- [ ] Na questão 1, `idCaixa` é usado **sem aspas** dentro de `getElementById`.
- [ ] Nas questões 2, 3 e 4, a função **devolve** com `return` e não escreve na página; quem escreve é o código de fora.
- [ ] Na questão 3, as faixas são testadas da maior para a menor.
- [ ] Na questão 4, o `return` está **depois** do laço, não dentro dele.

## Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Aparece `undefined` no lugar do valor | A função não tem `return`, ou o `return` ficou dentro de um `if` que não foi executado. |
| A tabuada mostra só a primeira linha | O `return` ficou **dentro** do laço: ele encerra a função na primeira volta. |
| Console: `Uncaught TypeError: Cannot set properties of null (setting 'textContent')` | `"idCaixa"` entre aspas dentro da função, ou id errado na chamada. |
| Console: `Uncaught ReferenceError: ... is not defined` | Nome diferente na declaração e na chamada, ou parâmetro usado fora da função. |
| A compra de 230 sai com 10% de desconto | A faixa de 100 foi testada antes da de 200. |
