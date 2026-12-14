# Aula 40 – Alunos: excluir

**Módulo 06 · Projeto guiado Biblioteca** · Tipo: aula demonstrada

## Objetivo

Fazer a IA escrever a **exclusão com confirmação dentro da página** (nunca uma janela do navegador) e mostrar a recusa da API quando o aluno tem empréstimos.

## O que esta aula entrega do contrato de tela

Vale o [contrato de tela](../CONTRATO-DE-TELA.md). Itens que **passam a valer** hoje:

| Código | O que precisa existir |
|---|---|
| A17 | Cada linha tem o botão «Excluir». Ele mostra, **dentro da própria página** (nunca uma janela do navegador), a pergunta «Excluir o aluno {nome}?» com os botões «Confirmar exclusão» e «Cancelar». **Nada é enviado** antes de confirmar. |
| A18 | «Cancelar» fecha a pergunta: o aluno continua na lista e nenhuma requisição `DELETE` é feita. |
| A19 | «Confirmar exclusão» envia `DELETE /api/alunos/{id}`, mostra «Aluno excluído com sucesso.» e o aluno some da lista, sem recarregar a página. |
| A20 | Se a API recusar (aluno com empréstimos: 409), mostra a mensagem da API, «Este aluno tem empréstimos registrados e não pode ser excluído.», e o aluno continua na lista. |

## O que você vai editar nesta aula

| Arquivo | Quem escreve |
|---|---|
| `src/telas/Alunos.jsx` | a IA altera (botão «Excluir» e a pergunta de confirmação) |
| `src/servicos/api.js` | a IA altera (excluir; a resposta de sucesso **não tem corpo**) |

`package.json`, `vite.config.js`, `index.html`, `src/main.jsx`, `src/config.js` e `src/estilos.css`: **nunca**. Vieram prontos e a IA não pode mudá-los.

## 1. Pedidos sugeridos à IA

Cole **no início da conversa** as regras gerais (`REGRAS-DO-PROJETO.md`) **e** o contrato desta tela ([`contratos-de-tela/alunos.md`](../contratos-de-tela/alunos.md)) e, em cada pedido, o **arquivo atual** (quando existir). Pedidos **pequenos, um por vez**. Estes são sugestão: você pode pedir de outro jeito, desde que o resultado cumpra o contrato.

**1. A pergunta dentro da página**

> Tarefa: Altere `src/telas/Alunos.jsx`: cada linha ganha o botão «Excluir». Ele mostra, **dentro da própria página**, a pergunta «Excluir o aluno {nome}?» com os botões «Confirmar exclusão» e «Cancelar». **Não use `confirm` nem `alert`.** Nada é enviado antes de confirmar.
> Formato: só esse arquivo, completo.

**2. Excluir de verdade**

> Tarefa: Altere `src/servicos/api.js` para ter uma função que faz `DELETE /api/alunos/{id}`. Atenção: quando der certo, a API responde **sem corpo** (status 204), então não leia o corpo nesse caso. Use-a em «Confirmar exclusão», mostre «Aluno excluído com sucesso.» e busque a lista de novo.
> Formato: os dois arquivos, completos.

**3. Quando a API recusa**

> Tarefa: Altere `src/telas/Alunos.jsx`: se a API responder erro (por exemplo, aluno com empréstimos), mostre a mensagem que veio em `erro`, feche a pergunta e mantenha o aluno na lista.
> Formato: só esse arquivo, completo.

## 2. Ler (antes de colar no projeto)

Aplique a lista de leitura da aula 32 e, **nesta aula em especial**:

- Existe **alguma** chamada a `confirm`, `alert` ou `prompt`? Procure no código. Não pode.
- O `DELETE` só é enviado **depois** de «Confirmar exclusão»?
- O código trata a resposta **sem corpo** (204) sem chamar `.json()` nela?
- A mensagem da recusa é a que **veio da API** (e não uma frase escrita no código)?
- A pergunta mostra o **nome** do aluno e some depois de confirmar, cancelar ou ser recusada?

## 3. Testar

Escreva o **resultado obtido** na sua tabela de testes (modelo da aula 32). Os casos abaixo são o mínimo, com os **casos de borda**:

| # | Ação | Resultado esperado | Item |
|---|---|---|---|
| 1 | Clicar em «Excluir» numa linha | a pergunta «Excluir o aluno {nome}?» aparece **na página**, com «Confirmar exclusão» e «Cancelar»; nenhuma janela do navegador | A17 |
| 2 | Olhar a aba **Rede** logo depois de clicar em «Excluir» | nenhum `DELETE` foi enviado | A17 |
| 3 | Clicar em «Cancelar» | a pergunta some, o aluno continua na lista e **não** houve `DELETE` | A18 |
| 4 | Cadastrar um aluno de teste (aula 38) e excluí-lo com «Confirmar exclusão» | «Aluno excluído com sucesso.» e o aluno some da lista, sem recarregar a página | A19 |
| 5 | Excluir um aluno que **tem empréstimos** (por exemplo o primeiro da lista) | «Este aluno tem empréstimos registrados e não pode ser excluído.» e o aluno **continua** na lista | A20 |
| 6 | Desligar a API e confirmar uma exclusão | a mensagem de API desligada, e o aluno continua na lista | A20 |
| 7 | Procurar `confirm(`, `alert(` e `prompt(` no código (`Ctrl + Shift + F` no VS Code) | nenhum resultado | G2 |
| 8 | Conferir o Console | nenhum erro em vermelho (a resposta 204 não pode gerar erro de JSON) | G1 |

## 4. Corrigir

Os defeitos mais prováveis **nesta** etapa e como pedir a correção (uma coisa só por pedido):

| O que você vê | Pedido de correção |
|---|---|
| Aparece uma janela do navegador perguntando | «Não use `confirm`. Mostre a pergunta «Excluir o aluno {nome}?» dentro da página, com os botões «Confirmar exclusão» e «Cancelar».» |
| O aluno é excluído assim que clico em «Excluir» | «O `DELETE` só pode ser enviado depois de clicar em «Confirmar exclusão». Mude só isso.» |
| O Console mostra «JSON.parse: unexpected end of data» | «A resposta do `DELETE` não tem corpo (status 204). Só leia o corpo quando houver erro. Mude só isso.» |
| Excluir um aluno com empréstimos não mostra nada | «Quando a API recusar, mostre a mensagem que veio em `erro`. Mude só isso.» |
| A pergunta fica na tela depois de cancelar ou de a API recusar | «Feche a pergunta ao cancelar, ao confirmar e quando a API recusar. Mude só isso.» |

## 5. Registrar

- Anote se a IA usou `confirm` na primeira resposta (é o defeito mais comum desta aula) e **o pedido** que você fez para corrigir.
- Anote como você testou a exclusão **recusada** (qual aluno você escolheu e por quê).

## 6. Explicar

Responda **com as suas palavras**, olhando o código que **você** entregou (é o treino da defesa oral):

1. Por que a confirmação aparece **dentro da página** e não numa janela do navegador? Dê o motivo do Firefox.
2. O que o código faz **em ordem** quando a API recusa a exclusão?
3. Por que não se pode chamar `.json()` na resposta de um `DELETE` que deu certo?

## 7. Guardar

Commit local, dentro da pasta do projeto:

```bash
git add .
git commit -m "Aula 40: exclusão de alunos"
git log --oneline
```

Enviar para o GitHub é **recomendado**, mas não obrigatório hoje: se for enviar, siga a [folha de consulta do token](../../../programacao-web-js/modulo-09-git-e-github/folha-de-consulta-token.md) e **sempre** faça a limpeza do fim da aula (sair do GitHub, fechar a janela privativa, encerrar o cache de credenciais).

## Se você se perdeu

Use o ponto de controle da aula 39 ([`fim-da-aula-39`](../pontos-de-controle/fim-da-aula-39/src)), como explica o [README dos pontos de controle](../pontos-de-controle/README.md).
