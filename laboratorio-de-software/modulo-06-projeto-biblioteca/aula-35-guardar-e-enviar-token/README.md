# Aula 35 – Guardar e enviar o token

**Módulo 06 · Projeto guiado Biblioteca** · Tipo: aula demonstrada

## Objetivo

Fazer a IA **guardar o token** depois do login (em `sessionStorage`, que acaba quando a aba fecha), **enviá-lo** em todas as requisições, apagá-lo em **Sair** e **voltar ao login** quando a API disser que a sessão acabou.

## O que esta aula entrega do contrato de tela

Vale o [contrato de tela](../CONTRATO-DE-TELA.md). Itens que **passam a valer** hoje:

| Código | O que precisa existir |
|---|---|
| L7 | Com e-mail e senha certos, a tela de login some e aparece «Olá, {nome}» (nome devolvido pela API) com o botão «Sair». |
| S1 | Depois do login, recarregar a página (F5) continua dentro do sistema, sem pedir o login de novo. |
| S2 | A sessão fica guardada só enquanto a aba existir (`sessionStorage`): uma aba nova abre no login, e nada fica em `localStorage`. |
| S3 | O botão «Sair» volta ao login, mostra «Você saiu do sistema.», apaga o que foi guardado, e recarregar a página continua no login. |
| S4 | Ao entrar e ao recarregar com sessão guardada, a tela confirma a sessão com `GET /api/perfil`. **Toda** requisição à API, menos o login, leva o cabeçalho `Authorization: Bearer <token>`. |
| S5 | Se a API responder 401 «Sessão expirada. Faça login novamente.», a sessão é apagada, volta o login e a mensagem aparece nele. |
| S6 | O mesmo vale para o 401 «Token inválido. Faça login novamente.». |
| S7 | O token não aparece na tela nem no endereço da página. |

## O que você vai editar nesta aula

| Arquivo | Quem escreve |
|---|---|
| `src/App.jsx` | a IA altera |
| `src/servicos/api.js` | a IA altera |
| `src/servicos/sessao.js` | novo: a IA cria |
| `src/telas/TelaLogin.jsx` | só se um defeito pedir |

`package.json`, `vite.config.js`, `index.html`, `src/main.jsx`, `src/config.js` e `src/estilos.css`: **nunca**. Vieram prontos e a IA não pode mudá-los.

## Por que o token **não** fica guardado para sempre

- `localStorage` **não acaba** quando a aba ou o navegador fecha. No laboratório, o próximo aluno a usar o computador abriria o sistema **já logado como você**.
- `sessionStorage` acaba quando a **aba** fecha, e uma aba nova começa sem sessão.
- Seja qual for, o token **pode ser lido por qualquer código que rode na página**: por isso nunca aparece na tela e nunca vai para o GitHub.
- Se o computador for compartilhado: **«Sair»** antes de fechar e **feche a aba**.

## 1. Pedidos sugeridos à IA

Cole **no início da conversa** as regras gerais (`REGRAS-DO-PROJETO.md`) **e** o contrato desta tela ([`contratos-de-tela/login-e-sessao.md`](../contratos-de-tela/login-e-sessao.md)) e, em cada pedido, o **arquivo atual** (quando existir). Pedidos **pequenos, um por vez**. Estes são sugestão: você pode pedir de outro jeito, desde que o resultado cumpra o contrato.

**1. Guardar a sessão**

> Tarefa: Crie `src/servicos/sessao.js` com três funções: guardar o token e o funcionário, ler o que está guardado (ou nada) e apagar. Use `sessionStorage`, **nunca** `localStorage`.
> Formato: só esse arquivo, completo.

**2. Enviar o token**

> Tarefa: Altere `src/servicos/api.js` para que **toda** requisição, menos o login, leve o cabeçalho `Authorization: Bearer <token>`. Se a API responder 401, apague a sessão e avise o `App.jsx` de que a sessão acabou, levando a mensagem que veio em `erro`.
> Formato: só esse arquivo, completo.

**3. Usar no App**

> Tarefa: Altere `src/App.jsx`: ao entrar, guardar a sessão; ao abrir a página, ler a sessão guardada e confirmar com `GET /api/perfil`; mostrar «Olá, {nome}» e um botão «Sair». «Sair» apaga a sessão e volta ao login com a mensagem «Você saiu do sistema.». Se a sessão acabar (401), volta ao login com a mensagem da API.
> Formato: só esse arquivo, completo.

## 2. Ler (antes de colar no projeto)

Aplique a lista de leitura da aula 32 e, **nesta aula em especial**:

- O token vai para **`sessionStorage`**? Procure `localStorage` e `cookie`: não pode aparecer.
- A linha com `Authorization` e `Bearer` está **dentro** da função que todas as requisições usam?
- O código trata o **401** num lugar só (e não em cada tela)? Ele apaga a sessão antes de avisar o `App`?
- «Sair» apaga a sessão **e** troca de tela?
- O token aparece em algum `console.log`, na tela ou no endereço? Não pode.
- Dá para você explicar cada função de `sessao.js` com as suas palavras?

## 3. Testar

Escreva o **resultado obtido** na sua tabela de testes (modelo da aula 32). Os casos abaixo são o mínimo, com os **casos de borda**:

| # | Ação | Resultado esperado | Item |
|---|---|---|---|
| 1 | Entrar com os dados certos | aparece «Olá, {nome}» e o botão «Sair» | L7 |
| 2 | Apertar `F5` | continua dentro do sistema, sem pedir o login | S1 |
| 3 | Abrir `http://localhost:5173/` em **outra aba** | abre no login (a sessão não passou para a aba nova) | S2 |
| 4 | Abrir **Armazenamento** (ferramentas do Firefox, `Ctrl + Shift + I`) **(conferir na tela)** e olhar `Local Storage` e `Session Storage` | o `Local Storage` está vazio; a sessão está em `Session Storage` | S2 |
| 5 | Clicar em «Sair» | volta ao login com «Você saiu do sistema.» | S3 |
| 6 | Apertar `F5` depois de «Sair» | continua no login e o `Session Storage` está vazio | S3 |
| 7 | Entrar, abrir a aba **Rede** e apertar `F5` | há um `GET perfil`; a requisição leva o cabeçalho `Authorization: Bearer ...` (clique nela e olhe os cabeçalhos) | S4 |
| 8 | Entrar, estragar o token no `Session Storage` (troque umas letras) e apertar `F5` | volta ao login com «Token inválido. Faça login novamente.» e o `Session Storage` esvazia | S6 |
| 9 | Procurar o token na tela e no endereço | não aparece em lugar nenhum | S7 |
| 10 | Conferir o Console (`Ctrl + Shift + K`) | nenhum erro em vermelho | G1 |

## 4. Corrigir

Os defeitos mais prováveis **nesta** etapa e como pedir a correção (uma coisa só por pedido):

| O que você vê | Pedido de correção |
|---|---|
| Depois de «Sair» o `F5` volta para dentro do sistema | «O botão Sair não apaga a sessão guardada. Apague o que foi guardado antes de voltar ao login. Mude só isso.» |
| O token está em `Local Storage` | «A sessão está em `localStorage`, que não acaba ao fechar a aba. Troque por `sessionStorage`, como está no REGRAS-DO-PROJETO.» |
| A aba **Rede** mostra uma requisição sem `Authorization` | «A requisição para /api/perfil não leva o cabeçalho `Authorization: Bearer <token>`. Toda requisição, menos o login, deve levar. Mude só a função que faz as requisições.» |
| O token estragado deixa a tela em branco ou mostra `undefined` | «Quando a API responde 401, a tela fica em branco. Apague a sessão, volte ao login e mostre a mensagem que veio em `erro`. Mude só isso.» |
| O token aparece na tela (ou em `console.log`) | «Não mostre o token na tela nem no Console. Tire esse trecho.» |
| O `F5` pede o login de novo mesmo sem ter saído | «Ao abrir a página, leia a sessão guardada e use-a: se existir, não mostre o login.» |

## 5. Registrar

- Registre o pedido de cada passo e **quantas tentativas** foram necessárias.
- Anote o **teste do token estragado**: o que você alterou no `Session Storage` e o que apareceu.
- Se o código usou `localStorage` na primeira resposta, anote: é um defeito comum e valioso para a defesa oral.

## 6. Explicar

Responda **com as suas palavras**, olhando o código que **você** entregou (é o treino da defesa oral):

1. Por que o token fica em `sessionStorage` e não em `localStorage`? O que acontece com cada um ao fechar a aba?
2. Mostre no código **onde** o token é colocado em toda requisição. O que muda se essa linha sumir?
3. O que o código faz, **em ordem**, quando a API responde 401?

## 7. Guardar

Commit local, dentro da pasta do projeto:

```bash
git add .
git commit -m "Aula 35: sessão e token"
git log --oneline
```

Enviar para o GitHub é **recomendado**, mas não obrigatório hoje: se for enviar, siga a [folha de consulta do token](../../../programacao-web-js/modulo-09-git-e-github/folha-de-consulta-token.md) e **sempre** faça a limpeza do fim da aula (sair do GitHub, fechar a janela privativa, encerrar o cache de credenciais).

## Se você se perdeu

Use o ponto de controle da aula 34 ([`fim-da-aula-34`](../pontos-de-controle/fim-da-aula-34/src)), como explica o [README dos pontos de controle](../pontos-de-controle/README.md).
