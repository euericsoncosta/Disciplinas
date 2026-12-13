# Aula 39 – Formulário: radio, data e hora, file e textarea

**Módulo 08 · Formulários**

## Objetivo

Ler opções de rádio, data, hora, arquivo e texto de várias linhas, mostrando o resultado na página ao clicar nos botões.

## Conceito

Os campos já estão prontos no `index.html`. Os trechos abaixo são só para leitura.

### `input type="radio"`: escolher uma opção

```html
<input type="radio" id="manha" name="turno" value="manha">
<label for="manha">Manhã</label>
<input type="radio" id="tarde" name="turno" value="tarde">
<label for="tarde">Tarde</label>
```

Só uma opção do grupo pode ficar marcada. O que forma o grupo é o **mesmo `name`**. Cada opção tem o seu `id`.

Para saber qual está marcada, use `.checked` (é `true` ou `false`), com um `if` para cada opção:

```js
let turno = "";
if (document.getElementById("manha").checked) {
  turno = "manhã";
} else if (document.getElementById("tarde").checked) {
  turno = "tarde";
}
```

### `input type="date"` e `input type="time"`

```html
<input type="date" id="dataAula">
<input type="time" id="horaAula">
```

O navegador mostra um calendário e um relógio. O `.value` vem em um formato fixo: data como `"2026-03-10"` (**ano-mês-dia**, mesmo que a tela mostre 10/03/2026) e hora como `"14:30"`. Sem nada escolhido, vem `""`.

### `input type="file"`: escolher um arquivo

```html
<input type="file" id="arquivoPlano">
```

Nesta aula, só vamos mostrar o **nome** do arquivo escolhido, sem abrir o conteúdo. O `.value` vem assim:

```
C:\fakepath\plano-de-aula.pdf
```

O caminho `C:\fakepath\` é **falso de propósito**: por segurança, o navegador não conta para a página em que pasta do seu computador o arquivo está (isso revelaria, por exemplo, o seu nome de usuário). Só o nome do arquivo é verdadeiro. O `C:\fakepath\` **aparece também no Linux**: é um texto fixo que todos os navegadores usam, e não tem relação com o sistema do computador.

### `textarea`: texto com várias linhas

```html
<label for="observacoes">Observações</label>
<textarea id="observacoes"></textarea>
```

Diferente do `input`, a `textarea` tem tag de abertura e de fechamento e aceita Enter para pular linha. Lê-se do mesmo jeito: `.value`. As quebras de linha digitadas vêm no texto como `"\n"`, e as caixas da página já mostram essas quebras.

## Passo a passo

1. Abra a pasta `aula-39-radio-data-file-textarea` no VS Code e o `index.html` no navegador, com o console aberto (`F12`).
2. No `script.js`, faça os passos 1 a 4.
3. **Teste:** cada turno e nenhum turno; sem data; sem arquivo; observações com duas linhas.

## Resultado esperado na página

| Caixa (id) | Aparece |
|---|---|
| `turnoEscolhido` | `Turno: manhã` (ou `tarde`, ou `noite`); sem escolha: `Escolha um turno` |
| `agendamento` | `Agendado para 2026-03-10 às 14:30`; faltando data ou hora: `Escolha a data e a hora` |
| `arquivoEscolhido` | `Arquivo escolhido: C:\fakepath\plano-de-aula.pdf`; sem arquivo: `Nenhum arquivo escolhido` |
| `observacoesDigitadas` | `Observações (N caracteres):` e, na linha de baixo, o texto digitado; vazio: `Sem observações` |

## Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Ao clicar, o console mostra `ReferenceError: mostrarTurno is not defined` | A função ainda não foi escrita, ou o nome no `script.js` é diferente do que está no `onclick` do botão. Maiúsculas e minúsculas contam. Abrir a página sem clicar não dá erro. |
| Console: `TypeError: can't access property "value", document.getElementById(...) is null` | O id dentro de `getElementById` não existe na página. Confira no `index.html`. |
| Aparece sempre vazio, mesmo depois de digitar | O `.value` foi lido **fora** da função, no começo do `script.js`: isso acontece quando a página abre, com os campos ainda vazios. Leia dentro da função. |
| Ao apertar Enter num campo, nada acontece | Correto: o formulário foi feito para não enviar nem recarregar a página. Use os botões. |
| O turno nunca aparece | Usou `.value` no lugar de `.checked`: o `.value` de uma opção é sempre o mesmo, marcada ou não. |
| A data aparece como `2026-03-10`, não como `10/03/2026` | Correto: é o formato do `.value` do campo de data. |
| O arquivo aparece com `C:\fakepath\` | Correto: é a proteção do navegador explicada acima. |
