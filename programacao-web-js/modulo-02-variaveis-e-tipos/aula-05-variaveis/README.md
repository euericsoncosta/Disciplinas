# Aula 05 – Conceito de variáveis, variáveis dinâmicas, let e const

**Módulo 02 · Variáveis e tipos primitivos**

## Objetivo

Criar variáveis para guardar valores, usar o nome delas no `console.log`, mudar o valor de uma variável `let` e entender por que uma `const` não pode mudar.

## Conceito

- **Variável:** uma caixa com nome que guarda um valor. Cria-se uma vez e usa-se o nome quantas vezes quiser.
- **`let`:** cria uma variável cujo valor **pode mudar** depois.
- **`const`:** cria uma variável cujo valor **não muda**. Tentar mudar gera erro no console.
- **Mudar o valor:** depois de criada, escreve-se só o nome, sem `let`: `idade = 17;`.
- **Variável dinâmica:** no JavaScript a mesma variável `let` pode guardar um número e, depois, um texto.
- **Variável que guarda o que a pessoa digita:** `let nome = prompt("Digite seu nome:", "Maria");` abre uma janela com a pergunta, e o que a pessoa digitar fica guardado em `nome`. O segundo texto (`"Maria"`) é o valor sugerido, que já vem escrito na janela. A janela do Firefox tem os botões **OK** e **Cancelar** **(conferir na tela)**.
- **Regras para nomes:** sem espaço, sem acento, não começa com número. Quando o nome tem duas palavras, a segunda começa com maiúscula: `precoSalgado`, `notaFinal` (esse estilo se chama *camelCase*).
- **Maiúsculas importam:** `nome` e `Nome` são variáveis diferentes.

```js
let pontos = 10;
console.log("Pontos:", pontos);   // Pontos: 10
pontos = pontos + 5;
console.log("Pontos:", pontos);   // Pontos: 15

const escola = "EEEP";
console.log(escola);              // EEEP
```

## Passo a passo

1. Abra a pasta `aula-05-variaveis` no VS Code e o `index.html` no navegador, com o console aberto (`F12` → aba **Console**).
2. No `script.js`, faça os passos 1 a 7, salvando (`Ctrl + S`) e clicando em **Executar** a cada passo. Nos passos 1 e 4 uma janela de pergunta aparece: clique em **OK** para aceitar o valor sugerido ou apague e digite o seu.
3. No passo 5 o erro é **de propósito**: leia a mensagem e depois desative a linha com `//`.
4. A idade fica escrita no código (passos 2 e 3) porque vamos fazer uma conta com ela; o que vem do `prompt` é sempre texto, e a aula 06 mostra isso.

> **Novo a partir desta aula:** o programa não roda mais quando a página abre. Ele roda quando você clica em **Executar**, no alto da página; depois o botão passa a dizer **Executar de novo**, para você testar outro valor. Como esse botão funciona você vai entender no módulo de funções e no de eventos.

> **Atenção com o F5:** enquanto o endereço da página termina em `#executar`, atualizar a página (`F5`) **roda o programa de novo**. Para voltar ao estado inicial (nada executado), apague `#executar` do endereço, tecle `Enter` e aperte `F5`. *(conferir na tela)*

- O botão **Executar** recarrega a página e roda o programa; depois do clique, o endereço da página passa a terminar com `#executar` (conferir na tela).
- O console é limpo a cada execução, então você só vê as mensagens da última (conferir no laboratório).

## Resultado esperado no console

Depois do passo 5, enquanto a linha estiver ativa, aparece em vermelho:

```
TypeError: invalid assignment to const 'escola'
```

Esse erro faz o navegador **parar de ler** o `script.js` naquela linha. Por isso os passos 6 e 7 só aparecem depois que você desativa a linha com `//`.

Ao final, com a linha do passo 5 desativada e os valores sugeridos aceitos (se você digitar outros, aparecem os seus):

```
Maria Eduarda da Silva
Idade: 16
Nova idade: 17
EEEP Nome da Sua Escola
10
dez
Total do lanche: 9
```

## Erros comuns na entrada

| O que acontece | O que costuma ser |
|---|---|
| O console mostra `null` no lugar do nome | Você clicou em **Cancelar** (ou apertou `Esc`). Sem resposta, o `prompt` devolve `null`, que quer dizer "nada". |
| O console mostra uma linha em branco | Você clicou em **OK** com o campo vazio: a variável guarda um texto vazio. |
| `ReferenceError: Prompt is not defined` | `prompt` foi escrito com `P` maiúsculo. O JavaScript diferencia maiúsculas de minúsculas. |
| `SyntaxError: redeclaration of let nome` | A mesma variável foi criada duas vezes com `let`. Para mudar o valor, use só o nome. |

### O programa parou de perguntar

Na **segunda janela seguida**, o Firefox acrescenta uma caixa de seleção logo acima dos botões: **"Impedir que esta página crie caixas de diálogo adicionais"** (o texto em português pode ser outro) **(conferir na tela)**. **Não marque.** Se marcar, o que acontece (testado no Firefox):

| O que acontece | Detalhe |
|---|---|
| A janela atual funciona normalmente | A resposta dela é guardada. |
| As janelas seguintes **não aparecem** | Cada `prompt` devolve `null` na hora e o programa continua até o fim, **sem mensagem de erro**. No console aparecem `null` no lugar das respostas. |
| Continua assim ao clicar em **Executar de novo** | A página recarrega, mas a aba é a mesma. |
| Continua assim com `F5` e ao abrir outra página nessa mesma aba | O bloqueio vale para a **aba**, não para o arquivo. |
| Em outra aba, as janelas voltam | Vale também para a mesma página e para páginas de outras pastas. |
| Ao fechar o Firefox e abrir de novo, as janelas voltam | Nada fica guardado no computador. |

**Como desfazer:** feche a aba (`Ctrl + W`) e abra o `index.html` de novo numa aba nova (ou clique duas vezes no arquivo no gerenciador de arquivos). Não existe botão para desmarcar na própria aba.
