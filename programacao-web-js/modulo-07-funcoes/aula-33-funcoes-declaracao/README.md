# Aula 33 – Funções: o que são e por que usar

**Módulo 07 · Funções**

## Objetivo

Entender o que é uma função, por que usar, como declarar com `function` e como chamar, reescrevendo com uma função um código que se repete.

## Conceito

- **Função:** bloco de código com nome, que só é executado quando é **chamado**.
- **Por que usar:**
  - **evita repetir código:** escreve uma vez e usa quantas vezes quiser;
  - **organiza:** cada função faz uma tarefa, e o nome diz qual;
  - **facilita mudar:** a regra fica em um lugar só. Mudou a função, mudou em todo lugar que a chama.
- **Declaração:** `function nome(parametros) { ... }`. Declarar **não executa** a função.
- **Chamada:** `nome(valores);`. É a chamada que executa o código de dentro.
- **Parâmetros:** variáveis da função que recebem, na mesma ordem, os valores passados na chamada. Uma função pode não ter parâmetros: os parênteses ficam vazios.

```js
function mostrarSaudacao() {
  document.getElementById("saudacao").textContent = "Bem-vindos ao 2º ano de Informática!";
}

mostrarSaudacao();   // sem esta linha, nada aparece
```

Um parâmetro pode até guardar o **id da caixa**: `document.getElementById(idCaixa)`, sem aspas, usa o valor que veio na chamada.

## Passo a passo

1. Abra a pasta `aula-33-funcoes-declaracao` no VS Code e o `index.html` no navegador, com o console aberto (`F12`).
2. **Passo 1:** escreva a função do exemplo sem a chamada e veja que nada aparece. Depois, chame.
3. **Passo 2:** o `script.js` já vem com um código que calcula a média de três alunos repetindo a mesma coisa três vezes. Crie a função `mostrarMedia(nome, nota1, nota2, idCaixa)`, troque os blocos por três chamadas e apague os blocos. A página deve ficar igual.
4. **Passo 3:** mostre a média de um quarto aluno com **uma linha só**.
5. **Passo 4:** mude só a função para mostrar também a situação, e veja os quatro alunos mudarem juntos.
6. **Teste:** troque as notas em uma chamada (por exemplo, Bruno com 7 e 8) e confira.

## Resultado esperado na página

| Caixa (id) | Depois do passo 3 | Depois do passo 4 |
|---|---|---|
| `saudacao` | `Bem-vindos ao 2º ano de Informática!` | igual |
| `aluno1` | `Ana: média 7` | `Ana: média 7 (Aprovado)` |
| `aluno2` | `Bruno: média 6` | `Bruno: média 6 (Recuperação)` |
| `aluno3` | `Carla: média 9.5` | `Carla: média 9.5 (Aprovado)` |
| `aluno4` | `Diego: média 4.5` | `Diego: média 4.5 (Recuperação)` |

## Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Nada aparece e o console não mostra erro | A função foi declarada mas não foi **chamada**, ou a chamada ficou sem parênteses (`mostrarSaudacao;`). |
| Console: `Uncaught ReferenceError: mostrarMedias is not defined` | O nome na chamada é diferente do nome na declaração (aqui, um `s` a mais). Maiúsculas e minúsculas também contam. |
| Console: `Uncaught SyntaxError: Unexpected identifier 'mostrarSaudacao'` | `Function` com F maiúsculo. A palavra é `function`, toda em minúsculas. |
| Console: `Uncaught SyntaxError: Unexpected token '{'` | Faltaram os parênteses na declaração: `function mostrarSaudacao {`. Mesmo sem parâmetros, os `()` são obrigatórios. |
| Console: `Uncaught SyntaxError: Unexpected end of input` | Faltou fechar a chave `}` da função. |
| Console: `Uncaught TypeError: Cannot set properties of null (setting 'textContent')` | O id passado na chamada não existe na página (ex.: `"aluno 1"` com espaço), ou `idCaixa` foi escrito entre aspas dentro da função. |
| Aparece `média NaN` | Faltou um valor na chamada: com `mostrarMedia("Ana", 8, "aluno1")`, a nota2 recebe `"aluno1"` e a idCaixa fica vazia. Confira a **ordem** e a quantidade de valores. |
