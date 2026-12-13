# Aula 33 – Funções: o que são e por que usar

**Módulo 07 · Funções**

## Objetivo

Entender o que é uma função, por que usar, como declarar com `function` e como chamar, reescrevendo com uma função um código que se repete e passando para ela valores digitados pela pessoa.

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

### Você já usa uma função

O botão **Executar** das páginas é um exemplo: por dentro, ele chama uma **função** que roda o seu `script.js` quando você clica. Ela já veio pronta, e você nunca precisou escrever nada para isso. Como um clique chama uma função vai ser assunto do módulo de eventos.

### Os valores do `prompt` ficam fora da função

A função **não** chama `prompt`. As perguntas ficam **fora**, antes da chamada, e as respostas entram na função como **argumentos**:

```js
let respostaPrimeira = prompt("Digite a primeira nota do Diego (de 0 a 10, use ponto, exemplo 4):", "4");
let primeiraNota = Number(respostaPrimeira);
// ... a conferência, como nas atividades do módulo 06 ...
mostrarMedia("Diego", primeiraNota, segundaNota, "aluno4");   // as respostas entram como argumentos
```

Assim a mesma função serve para qualquer valor, digitado ou não, e não abre janela nenhuma por conta própria.

## Passo a passo

1. Abra a pasta `aula-33-funcoes-declaracao` no VS Code e o `index.html` no navegador. O console fica aberto (`F12`) só para você ver erros.
2. **Passo 1:** escreva a função do exemplo sem a chamada e veja que nada aparece. Depois, chame.
3. **Passo 2:** o `script.js` já vem com um código que calcula a média de três alunos repetindo a mesma coisa três vezes. Crie a função `mostrarMedia(nome, nota1, nota2, idCaixa)`, troque os blocos por três chamadas e apague os blocos. A página deve ficar igual.
4. **Passo 3:** pergunte as duas notas do Diego **fora** da função, confira e chame `mostrarMedia`. O programa faz duas perguntas.
5. **Passo 4:** mude só a função para mostrar também a situação, e veja os quatro alunos mudarem juntos.
6. **Teste:** clique em **Executar de novo** e digite outras notas (roteiro abaixo).

## Resultado esperado na página

Aceitando os valores sugeridos (**OK** nas duas janelas):

| Caixa (id) | Depois do passo 3 | Depois do passo 4 |
|---|---|---|
| `saudacao` | `Bem-vindos ao 2º ano de Informática!` | igual |
| `aluno1` | `Ana: média 7` | `Ana: média 7 (Aprovado)` |
| `aluno2` | `Bruno: média 6` | `Bruno: média 6 (Recuperação)` |
| `aluno3` | `Carla: média 9.5` | `Carla: média 9.5 (Aprovado)` |
| `aluno4` | `Diego: média 4.5` | `Diego: média 4.5 (Recuperação)` |

### Roteiro de ramos a testar (passo 4: situação do Diego)

| Digite (primeira nota e segunda nota) | `aluno4` | Ramo |
|:---:|---|---|
| **OK** e **OK** (4 e 5) | Diego: média 4.5 (Recuperação) | abaixo de 7 |
| `7` e `7` | Diego: média 7 (Aprovado) | fronteira: 7 aprova |
| `6` e `7` | Diego: média 6.5 (Recuperação) | logo abaixo da fronteira |
| `0` e `0` | Diego: média 0 (Recuperação) | menor valor aceito |
| `10` e `10` | Diego: média 10 (Aprovado) | maior valor aceito |
| `11` e `5` | Notas inválidas | passou de 10 |
| `6,5` e `5` (vírgula) | Notas inválidas | vírgula |
| `abc` ou vazio ou **Cancelar** em uma das duas | Notas inválidas | texto, vazio e `null` |

## Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Nada aparece e o console não mostra erro | A função foi declarada mas não foi **chamada**, ou a chamada ficou sem parênteses (`mostrarSaudacao;`). |
| Console: `ReferenceError: mostrarMedias is not defined` | O nome na chamada é diferente do nome na declaração (aqui, um `s` a mais). Maiúsculas e minúsculas também contam. |
| Console: `SyntaxError: unexpected token: identifier` | `Function` com F maiúsculo. A palavra é `function`, toda em minúsculas. |
| Console: `SyntaxError: missing ( before formal parameters` | Faltaram os parênteses na declaração: `function mostrarSaudacao {`. Mesmo sem parâmetros, os `()` são obrigatórios. |
| Console: `SyntaxError: missing } after function body` | Faltou fechar a chave `}` da função. |
| Console: `TypeError: can't access property "textContent", document.getElementById(...) is null` | O id passado na chamada não existe na página (ex.: `"aluno 1"` com espaço), faltou o último valor da chamada (`idCaixa` fica sem valor), ou `idCaixa` foi escrito entre aspas dentro da função. |
| Uma janela de pergunta abre sozinha, a cada chamada | O `prompt` foi escrito **dentro** da função. As perguntas ficam fora. |
