# Aula 37 – Formulário: form, fieldset, legend, label e input text

**Módulo 08 · Formulários**

## Objetivo

Conhecer as partes de um formulário e ler, com JavaScript, o que a pessoa digitou, mostrando o resultado na página quando ela clica em um botão.

## Conceito

O formulário já vem **pronto** no `index.html`: você **não escreve HTML** nesta disciplina. Os trechos abaixo são só para leitura, para entender o que cada parte faz.

### `form`: o formulário

```html
<form onsubmit="return false">
  ...campos e botões...
</form>
```

Agrupa todos os campos. O `onsubmit="return false"` impede a página de **recarregar** se alguém apertar Enter num campo (sem ele, o navegador tentaria "enviar" o formulário e os resultados sumiriam).

### `fieldset` e `legend`: moldura com título

```html
<fieldset>
  <legend>Dados do aluno</legend>
  ...campos...
</fieldset>
```

O `fieldset` desenha uma moldura em volta de campos do mesmo assunto; o `legend` é o título dela.

### `label` e `input type="text"`: um campo de texto

```html
<label for="nomeAluno">Nome</label>
<input type="text" id="nomeAluno">
```

- `input type="text"`: caixa para digitar **uma linha** de texto.
- `id="nomeAluno"`: o nome do campo para o JavaScript achar.
- `label`: o texto que explica o campo. O `for="nomeAluno"` liga o texto ao campo de `id="nomeAluno"`: clicar no texto põe o cursor no campo.

### O botão (receita)

```html
<button type="button" onclick="mostrarInscricao()">Mostrar inscrição</button>
```

**Este botão chama a função `mostrarInscricao` quando é clicado.** Você escreve essa função no `script.js`. O `type="button"` diz que o botão não envia o formulário. Eventos como o `onclick` são explicados no **módulo 13**; por enquanto, use como receita.

### Receitas de JavaScript

| Para | Receita |
|---|---|
| **Ler** o que foi digitado | `document.getElementById("id").value` |
| **Mostrar** na página | `document.getElementById("id").textContent = valor;` |

```js
function mostrarInscricao() {
  let nome = document.getElementById("nomeAluno").value;   // lê na hora do clique
  // ...
}
```

- Leia os campos **dentro** da função: assim o valor é lido na hora do clique, depois que a pessoa digitou.
- Campo vazio devolve **texto vazio**: `""`.
- `.value` **sempre devolve texto**, mesmo que a pessoa digite um número. Isso vai importar na [aula 38](../aula-38-email-password-number/).

## Passo a passo

1. Abra a pasta `aula-37-form-e-input-text` no VS Code e o `index.html` no navegador, com o console aberto (`F12`).
2. Clique em **Mostrar inscrição** antes de escrever qualquer código e veja o erro no console. É esperado: a função ainda não existe.
3. No `script.js`, faça os passos 1 a 4.
4. **Teste:** preencha e clique; depois atualize e clique com os campos vazios; depois digite um número no campo Turma.

## Resultado esperado na página

| Caixa (id) | Campos preenchidos (Ana, 2º ano de Informática, Horta automática) | Campos vazios |
|---|---|---|
| `inscricao` | `Inscrição: Ana \| Turma: 2º ano de Informática \| Projeto: Horta automática` | `Inscrição:  \| Turma:  \| Projeto: ` |
| `mensagem` | `Olá, Ana! Sua inscrição foi recebida.` | `Preencha o nome` |

## Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Ao clicar, o console mostra `Uncaught ReferenceError: mostrarInscricao is not defined` | A função ainda não foi escrita, ou o nome no `script.js` é diferente do que está no `onclick` do botão. Maiúsculas e minúsculas contam. Abrir a página sem clicar não dá erro. |
| Console: `Uncaught TypeError: Cannot read properties of null (reading 'value')` | O id dentro de `getElementById` não existe na página. Confira no `index.html`. |
| Aparece sempre vazio, mesmo depois de digitar | O `.value` foi lido **fora** da função, no começo do `script.js`: isso acontece quando a página abre, com os campos ainda vazios. Leia dentro da função. |
| Ao apertar Enter num campo, nada acontece | Correto: o formulário foi feito para não enviar nem recarregar a página. Use os botões. |
| Aparece `[object HTMLInputElement]` | Faltou o `.value`: `getElementById("nomeAluno")` sozinho é o **campo**, não o texto digitado. |
