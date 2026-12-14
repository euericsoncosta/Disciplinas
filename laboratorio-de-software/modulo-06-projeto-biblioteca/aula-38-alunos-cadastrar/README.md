# Aula 38 – Alunos: cadastrar

**Módulo 06 · Projeto guiado Biblioteca** · Tipo: aula demonstrada

## Objetivo

Fazer a IA escrever o **formulário de cadastro** (campos controlados pelo React), enviar `POST /api/alunos`, mostrar **as mensagens da API** (campos inválidos, matrícula ou e-mail repetidos) e **atualizar a lista** sem recarregar a página.

## O que esta aula entrega do contrato de tela

Vale o [contrato de tela](../CONTRATO-DE-TELA.md). Itens que **passam a valer** hoje:

| Código | O que precisa existir |
|---|---|
| A6 | O botão «Novo aluno» abre o formulário, com o título «Novo aluno», os campos «Nome», «Matrícula», «E-mail», «Curso» e «Série» (todos começam vazios) e os botões «Salvar» e «Cancelar». |
| A7 | Com campos obrigatórios vazios (ou o e-mail inválido), «Salvar» mostra, **uma por linha**, as mensagens que a API devolveu em `detalhes` (por exemplo «O nome é obrigatório.»). O formulário continua aberto com o que foi digitado e **nenhum aluno** é incluído. |
| A8 | Com matrícula ou e-mail de outro aluno, mostra a mensagem da API (`erro`): «Já existe um aluno com esta matrícula.» ou «Já existe um aluno com este e-mail.». O formulário continua aberto. |
| A9 | Com dados certos, «Salvar» envia `POST /api/alunos`, mostra «Aluno cadastrado com sucesso.», **fecha o formulário** e a lista já mostra o novo aluno, **sem recarregar a página**. O e-mail é opcional: sem ele, a linha mostra «—». |
| A10 | Enquanto espera a API, o botão «Salvar» fica desabilitado e com o texto «Salvando...». |
| A11 | «Cancelar» fecha o formulário **sem enviar nada** à API e sem incluir aluno. Abrir «Novo aluno» de novo mostra os campos vazios. |
| A12 | Se a API não responder ao salvar, mostra «Não foi possível falar com a API. Ela está ligada?» e o formulário continua aberto, com o que foi digitado. |

## O que você vai editar nesta aula

| Arquivo | Quem escreve |
|---|---|
| `src/telas/Alunos.jsx` | a IA altera (botão «Novo aluno» e mensagem de sucesso) |
| `src/componentes/FormularioAluno.jsx` | novo: a IA cria (o nome é sugestão) |
| `src/servicos/api.js` | a IA altera (enviar o cadastro e entender as mensagens de erro) |

`package.json`, `vite.config.js`, `index.html`, `src/main.jsx`, `src/config.js` e `src/estilos.css`: **nunca**. Vieram prontos e a IA não pode mudá-los.

## 1. Pedidos sugeridos à IA

Cole **no início da conversa** as regras gerais (`REGRAS-DO-PROJETO.md`) **e** o contrato desta tela ([`contratos-de-tela/alunos.md`](../contratos-de-tela/alunos.md)) e, em cada pedido, o **arquivo atual** (quando existir). Pedidos **pequenos, um por vez**. Estes são sugestão: você pode pedir de outro jeito, desde que o resultado cumpra o contrato.

**1. O formulário, sem enviar**

> Tarefa: Crie `src/componentes/FormularioAluno.jsx`: o título «Novo aluno», os campos «Nome», «Matrícula», «E-mail», «Curso» e «Série» (cada um guardado em um estado do React, todos começando vazios) e os botões «Salvar» e «Cancelar». Ainda não envia nada.
> Formato: só esse arquivo, completo.

**2. Enviar o cadastro**

> Tarefa: Altere `src/servicos/api.js` para ter uma função que faz `POST /api/alunos` com os campos em JSON. Se a API responder erro, a função lança um erro que leva a mensagem `erro` e, quando houver, a lista `detalhes`. Altere o formulário para chamá-la ao clicar em «Salvar», com o botão desabilitado e o texto «Salvando...» enquanto espera.
> Formato: os dois arquivos, completos.

**3. Mostrar as mensagens da API**

> Tarefa: Altere o formulário: quando a API devolver `detalhes`, mostre **uma mensagem por linha**; quando devolver só `erro`, mostre-a; quando a API não responder, mostre «Não foi possível falar com a API. Ela está ligada?». O formulário continua aberto, com o que foi digitado.
> Formato: só o formulário, completo.

**4. Fechar e atualizar a lista**

> Tarefa: Altere `src/telas/Alunos.jsx`: o botão «Novo aluno» abre o formulário; «Cancelar» fecha sem enviar nada; quando o cadastro der certo, feche o formulário, mostre «Aluno cadastrado com sucesso.» e busque a lista de novo, sem recarregar a página.
> Formato: só esse arquivo, completo.

## 2. Ler (antes de colar no projeto)

Aplique a lista de leitura da aula 32 e, **nesta aula em especial**:

- Cada campo é **controlado** (o valor vem do estado e o `onChange` o atualiza)?
- O botão «Salvar» fica **desabilitado** e com «Salvando...» durante o envio, e volta ao normal depois (inclusive se der erro)?
- O código lê `detalhes` (lista) **e** `erro` (texto)? Procure um `.map` sobre `detalhes` com `key`.
- Os valores digitados **não são apagados** quando a API recusa?
- Depois do sucesso a lista é **buscada de novo** (e não só acrescentada na tela com dados que a API ainda não confirmou)?
- Alguma janela do navegador (`alert`)? Não pode: a mensagem aparece na página.

## 3. Testar

Escreva o **resultado obtido** na sua tabela de testes (modelo da aula 32). Os casos abaixo são o mínimo, com os **casos de borda**:

| # | Ação | Resultado esperado | Item |
|---|---|---|---|
| 1 | Clicar em «Novo aluno» | formulário «Novo aluno» com os cinco campos **vazios** e os botões «Salvar» e «Cancelar» | A6 |
| 2 | Clicar em «Salvar» com tudo vazio | uma mensagem **por linha** (por exemplo «O nome é obrigatório.»); formulário aberto; nenhum aluno novo | A7 |
| 3 | Nome e matrícula certos, e-mail `sem-arroba` (fronteira) | a mensagem de e-mail inválido da API; o que foi digitado continua nos campos | A7 |
| 4 | Usar a matrícula de um aluno que já existe | «Já existe um aluno com esta matrícula.» | A8 |
| 5 | Usar o e-mail de um aluno que já existe | «Já existe um aluno com este e-mail.» | A8 |
| 6 | Cadastrar com nome, matrícula, curso e série, **sem e-mail** | «Aluno cadastrado com sucesso.», formulário fechado, aluno na lista com «—» no e-mail, **a página não piscou** | A9 |
| 7 | Pausar a API (`Ctrl + Z`) e clicar em «Salvar» | botão desabilitado com «Salvando...» até digitar `fg` | A10 |
| 8 | Preencher, clicar em «Cancelar» e abrir «Novo aluno» de novo | nada foi enviado (aba **Rede**) e os campos estão vazios | A11 |
| 9 | Desligar a API e clicar em «Salvar» | «Não foi possível falar com a API. Ela está ligada?» e o formulário aberto | A12 |
| 10 | Conferir o Console | nenhum erro em vermelho | G1 |

## 4. Corrigir

Os defeitos mais prováveis **nesta** etapa e como pedir a correção (uma coisa só por pedido):

| O que você vê | Pedido de correção |
|---|---|
| O campo não deixa digitar, ou só uma letra de cada vez | «Os campos do formulário não estão controlados. Cada um precisa de `value` vindo do estado e de `onChange` que atualiza esse estado. Mude só isso.» |
| Só uma mensagem aparece quando há várias | «A API devolve uma lista em `detalhes`. Mostre uma mensagem por linha, usando todas. Mude só isso.» |
| Os campos esvaziam quando a API recusa | «Quando a API recusar, o formulário não pode apagar o que foi digitado. Limpe os campos só quando o cadastro der certo.» |
| A lista não mostra o aluno novo | «Depois do cadastro, busque a lista de novo na API para mostrar o aluno novo. Mude só isso.» |
| O botão fica preso em «Salvando...» depois de um erro | «Use `finally` para voltar o botão ao normal, com sucesso ou erro. Mude só isso.» |
| Aparece uma janela do navegador com o aviso | «Não use `alert`. Mostre a mensagem dentro da página, como o REGRAS-DO-PROJETO manda.» |

## 5. Registrar

- Registre quantas tentativas o formulário precisou até mostrar **uma mensagem por linha**.
- Anote o **defeito mais estranho** que a IA cometeu e como você o percebeu (lendo ou testando).
- Se a IA usou `alert`, registre: é item da lista de leitura.

## 6. Explicar

Responda **com as suas palavras**, olhando o código que **você** entregou (é o treino da defesa oral):

1. O que significa um campo ser «controlado»? Mostre no código onde o valor vem do estado e onde ele é atualizado.
2. De onde vem cada mensagem de erro que o usuário vê? Quais vêm da **API** e quais foram escritas no código?
3. Por que, depois do cadastro, a lista é buscada de novo na API?

## 7. Guardar

Commit local, dentro da pasta do projeto:

```bash
git add .
git commit -m "Aula 38: cadastro de alunos"
git log --oneline
```

Enviar para o GitHub é **recomendado**, mas não obrigatório hoje: se for enviar, siga a [folha de consulta do token](../../../programacao-web-js/modulo-09-git-e-github/folha-de-consulta-token.md) e **sempre** faça a limpeza do fim da aula (sair do GitHub, fechar a janela privativa, encerrar o cache de credenciais).

## Se você se perdeu

Use o ponto de controle da aula 37 ([`fim-da-aula-37`](../pontos-de-controle/fim-da-aula-37/src)), como explica o [README dos pontos de controle](../pontos-de-controle/README.md).
