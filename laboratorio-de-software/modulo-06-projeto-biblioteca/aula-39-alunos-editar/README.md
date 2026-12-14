# Aula 39 – Alunos: editar

**Módulo 06 · Projeto guiado Biblioteca** · Tipo: aula demonstrada

## Objetivo

Reaproveitar o **mesmo formulário** para **editar** um aluno: abrir com os dados dele, enviar `PUT /api/alunos/{id}` e poder **cancelar** sem salvar.

## O que esta aula entrega do contrato de tela

Vale o [contrato de tela](../CONTRATO-DE-TELA.md). Itens que **passam a valer** hoje:

| Código | O que precisa existir |
|---|---|
| A13 | Cada linha tem o botão «Editar». Ele abre o **mesmo formulário**, com o título «Editar aluno» e os campos já preenchidos com os dados daquele aluno (e-mail vazio fica em branco). |
| A14 | «Salvar» envia `PUT /api/alunos/{id}`, mostra «Aluno atualizado com sucesso.», fecha o formulário e a lista mostra os dados novos, sem recarregar a página. Salvar **sem mudar nada** também funciona (a matrícula do próprio aluno não conta como repetida). |
| A15 | «Cancelar» fecha o formulário **sem enviar nada**: a lista continua com os dados antigos. |
| A16 | Na edição valem as mesmas mensagens de erro do cadastro (campos vazios, matrícula ou e-mail de **outro** aluno, API desligada) e o formulário continua aberto. |

## O que você vai editar nesta aula

| Arquivo | Quem escreve |
|---|---|
| `src/componentes/FormularioAluno.jsx` | a IA altera (aceitar um aluno já existente) |
| `src/telas/Alunos.jsx` | a IA altera (botão «Editar» em cada linha) |
| `src/servicos/api.js` | a IA altera (enviar a edição) |

`package.json`, `vite.config.js`, `index.html`, `src/main.jsx`, `src/config.js` e `src/estilos.css`: **nunca**. Vieram prontos e a IA não pode mudá-los.

## 1. Pedidos sugeridos à IA

Cole **no início da conversa** as regras gerais (`REGRAS-DO-PROJETO.md`) **e** o contrato desta tela ([`contratos-de-tela/alunos.md`](../contratos-de-tela/alunos.md)) e, em cada pedido, o **arquivo atual** (quando existir). Pedidos **pequenos, um por vez**. Estes são sugestão: você pode pedir de outro jeito, desde que o resultado cumpra o contrato.

**1. Preencher o formulário**

> Tarefa: Altere `src/componentes/FormularioAluno.jsx` para receber, opcionalmente, um aluno. Com aluno, o título é «Editar aluno» e os campos começam com os dados dele (e-mail vazio fica em branco); sem aluno, continua como o cadastro.
> Formato: só o formulário, completo.

**2. Enviar a edição**

> Tarefa: Altere `src/servicos/api.js` para ter uma função que faz `PUT /api/alunos/{id}` e use-a no formulário quando houver aluno. As mensagens de erro são as mesmas do cadastro.
> Formato: os dois arquivos, completos.

**3. O botão Editar**

> Tarefa: Altere `src/telas/Alunos.jsx`: cada linha ganha o botão «Editar», que abre o formulário com aquele aluno. Ao salvar, mostre «Aluno atualizado com sucesso.», feche o formulário e busque a lista de novo. «Cancelar» fecha sem enviar nada.
> Formato: só esse arquivo, completo.

## 2. Ler (antes de colar no projeto)

Aplique a lista de leitura da aula 32 e, **nesta aula em especial**:

- O mesmo componente atende o cadastro **e** a edição (e não uma cópia do formulário)?
- Quando o aluno não tem e-mail (`null`), o campo aparece **em branco** (e não com a palavra `null`)?
- Ao abrir «Novo aluno» **depois** de editar, os campos aparecem **vazios** de novo? (defeito comum: o estado antigo sobra)
- «Cancelar» não envia nada? Confira a aba **Rede** do Firefox.
- O `PUT` usa o `id` do aluno **que foi aberto**, e não o do primeiro da lista?

## 3. Testar

Escreva o **resultado obtido** na sua tabela de testes (modelo da aula 32). Os casos abaixo são o mínimo, com os **casos de borda**:

| # | Ação | Resultado esperado | Item |
|---|---|---|---|
| 1 | Clicar em «Editar» numa linha | formulário «Editar aluno» com os campos **preenchidos** com os dados daquela linha | A13 |
| 2 | Editar um aluno **sem e-mail** | o campo «E-mail» está em branco (não aparece «null») | A13 |
| 3 | Mudar o curso e clicar em «Salvar» | «Aluno atualizado com sucesso.», formulário fechado, a linha mostra o curso novo, **sem recarregar a página** | A14 |
| 4 | Clicar em «Salvar» sem mudar nada (fronteira) | funciona (a matrícula do próprio aluno não conta como repetida) | A14 |
| 5 | Mudar o nome e clicar em «Cancelar» | nada foi enviado e a lista continua com o nome antigo | A15 |
| 6 | Apagar o nome e salvar | a mensagem «O nome é obrigatório.» e o formulário aberto | A16 |
| 7 | Trocar a matrícula pela de **outro** aluno | «Já existe um aluno com esta matrícula.» | A16 |
| 8 | Editar, cancelar e abrir «Novo aluno» | o formulário abre **vazio** e com o título «Novo aluno» | A6 |
| 9 | Conferir o Console | nenhum erro em vermelho | G1 |

## 4. Corrigir

Os defeitos mais prováveis **nesta** etapa e como pedir a correção (uma coisa só por pedido):

| O que você vê | Pedido de correção |
|---|---|
| O formulário de edição abre vazio | «Ao editar, os campos devem começar com os dados do aluno. Inicialize o estado de cada campo a partir do aluno recebido. Mude só isso.» |
| O e-mail aparece como «null» | «Quando o e-mail for `null`, o campo deve começar vazio. Mude só isso.» |
| Depois de editar, «Novo aluno» abre com os dados do aluno anterior | «Ao abrir o formulário de cadastro, os campos devem começar vazios. Use `key` no formulário (ou limpe o estado) quando mudar o aluno. Mude só isso.» |
| Salvar mudou **outro** aluno | «O `PUT` deve usar o `id` do aluno aberto no formulário, e não o do primeiro da lista. Mude só isso.» |
| Salvar sem mudar nada dá erro de matrícula repetida | Não é defeito do código: a API ignora o próprio aluno. Confira se o `PUT` (e não `POST`) foi usado: «A edição deve usar `PUT /api/alunos/{id}`, não `POST`.» |

## 5. Registrar

- Anote **o que você reaproveitou** do formulário da aula 38 e se a IA quis criar um formulário novo.
- Anote o teste «editar, cancelar e abrir Novo aluno»: o que apareceu.

## 6. Explicar

Responda **com as suas palavras**, olhando o código que **você** entregou (é o treino da defesa oral):

1. O que muda no formulário quando ele recebe um aluno? Como o componente sabe se é cadastro ou edição?
2. Qual é a diferença entre `POST` e `PUT` nesta tela? Qual deles usa o `id`, e de onde ele vem?
3. Por que «Salvar» sem mudar nada **não** dá erro de matrícula repetida?

## 7. Guardar

Commit local, dentro da pasta do projeto:

```bash
git add .
git commit -m "Aula 39: edição de alunos"
git log --oneline
```

Enviar para o GitHub é **recomendado**, mas não obrigatório hoje: se for enviar, siga a [folha de consulta do token](../../../programacao-web-js/modulo-09-git-e-github/folha-de-consulta-token.md) e **sempre** faça a limpeza do fim da aula (sair do GitHub, fechar a janela privativa, encerrar o cache de credenciais).

## Se você se perdeu

Use o ponto de controle da aula 38 ([`fim-da-aula-38`](../pontos-de-controle/fim-da-aula-38/src)), como explica o [README dos pontos de controle](../pontos-de-controle/README.md).
