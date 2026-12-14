# Aula 33 – O ciclo completo e o registro de pedidos

**Módulo 05 · Trabalhando com IA** · Tipo: atividade

## Objetivo

Fazer **uma tarefa pequena** do começo ao fim, com o ciclo completo, registrar o que aconteceu e treinar a **defesa oral** com um colega.

## O ciclo

| Passo | O que fazer |
|---|---|
| 1. Pedir | as quatro partes: contexto, arquivo atual, tarefa pequena, formato |
| 2. Ler | a lista de leitura, antes de colar |
| 3. Testar | a tabela de testes, com a fronteira |
| 4. Corrigir | um pedido de correção por vez, e só se houver defeito |
| 5. Registrar | uma linha no registro de pedidos, na hora |
| 6. Explicar | dizer com as suas palavras o que o código faz |

O ciclo se repete a cada pedido. Os passos **ler** e **testar** não podem ser pulados, mesmo quando a resposta "parece certa".

## O registro de pedidos

Copie `modelos/modelo-registro-de-pedidos.md` para a pasta `meu-laboratorio` e preencha **uma linha por pedido**, na hora. O modelo traz um exemplo de linha bem preenchida. O registro conta na parte de **processo** da avaliação (pesos e datas: definidos pelo professor).

## O que você vai editar nesta aula

| Arquivo | O que fazer |
|---|---|
| `meu-laboratorio/app-react/src/treino/Treino.jsx` | só este arquivo |
| `meu-laboratorio/registro-de-pedidos.md` | uma linha por pedido |

## Tarefa

> Na tela de livros (dados de `src/dados.js`), o cartão de um livro sem exemplares disponíveis deve ficar apagado e mostrar a palavra «Esgotado». Os outros cartões ficam como estão. Altere só o arquivo `src/treino/Treino.jsx`.

O enunciado é o mesmo com ou sem o Gemini:

- **Com o Gemini:** faça o pedido com as quatro partes e siga o ciclo.
- **Sem o Gemini:** o professor entrega uma das respostas 15, 16 ou 17 como "resposta da IA". Siga o ciclo a partir do passo **ler**. Se você achar um defeito, escreva o pedido de correção; o professor entrega a resposta seguinte como "resposta da IA".

Você só termina quando o resultado **bate com o pedido** e a tabela de testes está toda marcada.

## Treino da defesa oral

Na defesa oral do projeto, o professor vai sortear um trecho do código entregue e pedir **duas coisas**: explicar o que ele faz e **fazer uma pequena alteração na hora**. Treine em duplas, 5 minutos para cada um:

1. Você abre o `Treino.jsx` que **entregou** e o colega escolhe um trecho de 3 a 8 linhas.
2. Você **explica com as suas palavras**, sem ler o código em voz alta.
3. O colega pede uma **pequena alteração** (trocar um texto, mudar uma condição, acrescentar uma classe da lista) e você faz **na hora**, sem a IA.
4. Troquem os papéis.

Quem explica não pode dizer "a IA que escreveu". Se não conseguiu explicar ou alterar, volte ao passo **ler** e peça ajuda à IA **como tutora**.

## Erros comuns

| O que acontece | Por quê |
|---|---|
| Registro preenchido só no fim da aula | você esquece o que corrigiu; preencha a cada pedido |
| "Testei e funcionou" sem dizer o que testou | escreva os valores digitados, principalmente o de fronteira |
| Pedir três correções de uma vez | a IA mexe em tudo; peça uma coisa por vez |

## O que vem depois

No **módulo 06** você usa este ciclo no projeto da Biblioteca: o professor mostra no cadastro de **Alunos** e você repete no de **Livros**, com a API.

**Onde isso aparece no projeto (módulo 06):** o registro de pedidos e a defesa oral continuam até o fim da disciplina, no projeto da Biblioteca e no projeto da equipe.
