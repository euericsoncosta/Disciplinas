# Aula 64 – Atividade e correção: eventos e alert

**Módulo 13 · Eventos**

Atividade sobre o módulo 13: **eventos** no HTML e pelo JavaScript, **`alert`** com concatenação ou interpolação, e **`if`**. Depois da atividade, a correção.

## Atividade

1. Abra a pasta `aula-64-atividade-e-correcao` no VS Code e o `index.html` no navegador, com o console aberto (`F12`).
2. As variáveis `timeA`, `timeB`, `golsA` e `golsB` já estão no começo do `script.js`.

### Enunciado

1. **Regras (onclick do HTML e alert):** o botão **Regras do jogo** já vem com `onclick="mostrarRegras()"` no HTML. Crie `mostrarRegras()`, que mostra um alert com duas linhas, usando as variáveis `timeA` e `timeB`:
   ```text
   Jogo de hoje: Bits FC x Byte United
   Dois tempos de 10 minutos
   ```
2. **Placar (ligar pelo JavaScript):** crie `atualizarPlacar()`, que escreve `Bits FC 0 x 0 Byte United` na caixa `placar`, e chame-a no fim do arquivo (a página abre com 0 x 0). Crie `golTimeA()` e `golTimeB()`, que somam 1 gol no time e chamam `atualizarPlacar()`. Ligue as duas aos botões `botaoGolA` e `botaoGolB` **pelo JavaScript**.
3. **Encerrar (alert com interpolação e if):** crie `encerrarJogo()`, ligada pelo JavaScript ao botão `botaoEncerrar`. O alert mostra, com o placar sempre na ordem Bits FC x Byte United:
   - `Fim de jogo! Bits FC venceu: 2 x 1`
   - `Fim de jogo! Byte United venceu: 0 x 1`
   - `Fim de jogo! Empate: 1 x 1`
4. **Artilheiro (evento input):** crie `mostrarArtilheiro()`, ligada pelo JavaScript ao evento `input` do campo `campoArtilheiro`. Caixa `artilheiro`: `Artilheiro: Ana`; campo vazio: `Artilheiro: não informado`.

**Teste:** abrir a página (nenhum alert, placar 0 x 0); Regras; gols dos dois times; encerrar com vitória de cada time e com empate; digitar e apagar o artilheiro.

## Correção

### Roteiro

1. Depois do tempo da atividade, abra o seu `script.js` e o `index.html` no navegador, com o console aberto.
2. Vamos resolver cada questão juntos, no projetor.
3. Compare com o seu código e corrija o que for preciso.
4. Faça todos os testes do enunciado, clicando nos botões e usando o campo.

### Confira no seu código

- [ ] Ao abrir a página, **nenhum** alert aparece.
- [ ] As ligações pelo JavaScript estão **sem parênteses**: `.onclick = nomeDaFuncao;`.
- [ ] `golsA` e `golsB` continuam **fora** das funções.
- [ ] `atualizarPlacar()` é chamada no fim do arquivo **e** depois de cada gol.
- [ ] O `if` de `encerrarJogo` trata os três casos: vitória de cada time e empate.
- [ ] Nenhum id da página tem o mesmo nome de uma variável ou função.

### Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Ao abrir a página aparece o alert de fim de jogo | Parênteses na ligação: `.onclick = encerrarJogo();`. |
| O placar já abre com `1 x 0` e o botão de gol não faz nada | Parênteses na ligação (`= golTimeA();`): a função rodou uma vez ao abrir a página. |
| O botão não faz nada, sem erro | `.onClick` com C maiúsculo, ou o nome da função entre aspas. |
| Console ao abrir: `TypeError: can't access property "onclick", document.getElementById(...) is null` | O id do botão está errado no `getElementById`. |
| O placar só aparece depois do primeiro gol | Faltou chamar `atualizarPlacar()` no fim do arquivo. |
| O placar não muda com o gol, mas o gol conta no fim de jogo | Faltou chamar `atualizarPlacar()` dentro de `golTimeA` e `golTimeB`. |
| O alert de regras mostra tudo numa linha só | Faltou o `\n` entre as duas linhas. |
| Ao clicar em Regras: `ReferenceError: mostrarRegras is not defined` | A função não existe ou tem nome diferente do `onclick` do HTML. |
