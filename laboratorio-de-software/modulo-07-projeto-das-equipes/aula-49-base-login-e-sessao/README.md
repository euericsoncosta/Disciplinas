# Aula 49: Base, login e sessão

**Módulo 07 · Projeto das equipes** · Tipo: guia de trabalho

## Objetivo

Ligar a **base do projeto** à API da equipe e fazer a IA escrever o **login e a sessão**, do jeito que a equipe viu na biblioteca (aulas 34 e 35). É a primeira aula em que a equipe trabalha **sozinha**: o professor circula, não conduz.

## O que esta aula cobre do contrato-base

| API | Itens do contrato-base desta aula | Quantos |
|---|---|---|
| Reserva de Laboratórios | L1 a L5, L8, L9, S1 a S7 | 14 |
| Estágios | L1 a L5, L8, L9, S1 a S7 | 14 |
| Chamados de Suporte | L1 a L5, L8, L9, S1 a S7 | 14 |
| Eventos Escolares | L1 a L5, L8, L9, S1 a S7 | 14 |
| Diário de Notas | L1 a L5, L8, L9, S1 a S7 | 14 |

O texto de cada item está em `docs/contratos-de-tela/login-e-sessao.md` (copiado do contrato da sua API). Os itens são os **mesmos** nas cinco APIs; muda o nome do sistema na tela.

## 1. Antes de começar

```bash
cd projeto-da-equipe
git pull --no-rebase --no-edit
```

- A **API da sua equipe** ligada (`npm start` na pasta dela, na porta indicada no README da API) e o **banco recriado** se precisar partir do zero (`npm run banco`).
- O projeto no ar: `npm run dev` (porta 5173). **Uma API de cada vez**: a de Livros da biblioteca (porta 3000) pode ficar desligada.
- Regras do projeto e contratos de tela **abertos**: `docs/REGRAS-DO-PROJETO.md` e `docs/contratos-de-tela/`.

## 2. Papéis nesta aula

Rodada 2 dos papéis (o rodízio gira depois da entrega parcial 1: veja `docs/papeis-e-rodizio.md`). **Todos** fazem pedidos à IA, commits e respondem na defesa.

| Papel | Hoje |
|---|---|
| Coordenação | abre o painel com os cartões «login» e «sessão», **dá a ordem dos pedidos** e confere que cada pessoa tem um commit |
| Requisitos e testes | prepara, na `docs/tabela-de-testes.md`, as **ações** dos itens L e S com valores e roda cada uma depois que o código existe |
| Código com a IA | conduz a conversa com o Gemini (**um pedido por vez**) e cola o código nos arquivos |
| Revisão e defesa | aplica a lista de leitura a cada código novo e **pergunta** «onde isso é guardado?» antes de aceitar |

## 3. Passo a passo

1. **Escolha a API** no `src/config.js` (a **única** linha que a equipe muda: `API_ESCOLHIDA`). Confira que o nome bate com o da sua API.
2. **Abra a conversa nova** no Gemini (janela privativa, conta institucional) e cole as **regras gerais** (`docs/REGRAS-DO-PROJETO.md`) e o contrato **`login-e-sessao`**. Nada mais.
3. Siga os pedidos abaixo, **um por vez**, rodando e testando entre eles.
4. Teste na tela os itens L (login) e S (sessão) **e escreva o resultado** na tabela de testes.

## 4. Pedidos sugeridos (passos pequenos)

| # | Peça à IA | Parecido com |
|---|---|---|
| 1 | «Liste os arquivos que preciso criar para o login e a sessão e o que cada um faz. **Não escreva código ainda.**» | [aula 34](../../modulo-06-projeto-biblioteca/aula-34-projeto-e-login/README.md) |
| 2 | «Escreva a tela de login (`src/telas/Login.jsx`) com os textos do contrato.» | aula 34 |
| 3 | «Escreva `src/servicos/api.js` com a função que chama `POST /api/login`.» | aula 34 |
| 4 | «Mostre «Olá, nome» e o botão «Sair» depois do login.» | [aula 35](../../modulo-06-projeto-biblioteca/aula-35-guardar-e-enviar-token/README.md) |
| 5 | «Guarde o token em `sessionStorage` (`src/servicos/sessao.js`) e envie `Authorization: Bearer` em **toda** requisição, menos o login.» | aula 35 |
| 6 | «Trate o 401: apague a sessão, volte ao login e mostre a mensagem da API.» | aula 35 |

Se a IA escrever algo que a regra proíbe (`localStorage`, `axios`, `style={{...}}`), **recuse** e peça de novo citando a regra.

## O ciclo de cada pedido (o mesmo dos Módulos 05 e 06)

1. **Peça pouco:** um arquivo ou uma tela por vez, com as regras gerais e **só o contrato da tela em que você está**.
2. **Leia** o que a IA escreveu com a [lista de leitura](../../modulo-05-trabalhando-com-ia/modelos/modelo-lista-de-leitura.md) (a pessoa de **Revisão e defesa** puxa).
3. **Rode e teste** na tela, com valores de verdade.
4. **Corrija** com [pedido de correção](../../modulo-05-trabalhando-com-ia/modelos/modelo-pedido-de-correcao.md) (diga o que esperava e o que aconteceu).
5. **Registre** no seu registro de pedidos e faça **commit**.

**Se a equipe pedir o projeto inteiro de uma vez**, vai receber código que ninguém consegue ler nem testar. Peça em passos pequenos, como abaixo.

## 5. O que muda em relação à biblioteca

| API | O que muda em relação à biblioteca |
|---|---|
| Reserva de Laboratórios | porta **3001**; título «Entrar em Reservas de Laboratórios»; banco `escola_reservas`. |
| Estágios | porta **3002**; título «Entrar em Estágios»; banco `escola_estagios`. |
| Chamados de Suporte | porta **3003**; título «Entrar em Chamados de Suporte»; banco `escola_chamados`. |
| Eventos Escolares | porta **3004**; título «Entrar em Eventos Escolares»; banco `escola_eventos`. |
| Diário de Notas | porta **3005**; título «Entrar em Diário de Notas»; banco `escola_diario`. |

O restante do login é **igual** ao da biblioteca. O usuário e a senha de exemplo de cada API estão no README dela («Usuário de exemplo»): digite **à mão**, não cole na conversa com a IA.

## 6. Ponto de conferência (mostre antes de sair)

- Login com e-mail e senha **certos**: aparece «Olá, nome» e «Sair».
- Senha errada: a **mensagem da API** aparece no login. Campo vazio: «Informe o e-mail e a senha.»
- F5 depois do login: **continua** dentro. Aba nova: **abre no login**. «Sair» volta ao login e F5 não entra.
- Token **não aparece** na tela nem no endereço; nada em `localStorage`.

## O que commitar e registrar

- Um **commit por assunto**, com mensagem clara (`Aula 49: login e sessão`). **Cada integrante** faz pelo menos um commit hoje, com o próprio trabalho.
- **Registro de pedidos** em dia: uma linha por pedido, na hora (o que pediu, o que recebeu, o que testou, o que corrigiu).
- A Coordenação **atualiza o painel** (`docs/painel.md`) antes de sair.
- Antes de enviar: `git status`, `git pull --no-rebase --no-edit`, `git push`. Conflito: veja a [Convivência](../CONVIVENCIA-NO-REPOSITORIO.md).
- Token fino de **1 dia**, com a organização como dono, cache em memória e limpeza no fim da aula: [folha de consulta do token](../../../programacao-web-js/modulo-09-git-e-github/folha-de-consulta-token.md).

## Erros comuns

| O que aparece | Quase sempre |
|---|---|
| «Não foi possível falar com a API» | a API não está ligada, ou está na porta de outra API: confira `config.js` e a porta |
| o login entra mas F5 volta ao login | a sessão não foi guardada (`sessionStorage`) ou a confirmação com `GET /api/perfil` falha |
| a IA instalou um pacote | recuse: a regra proíbe; apague e peça de novo |
| token colado na conversa | **pare**, apague o token no GitHub/na API e avise o professor |

## Onde isso aparece no projeto

Login e sessão valem para **todas** as telas: a partir daqui, toda tela chama a API com o token.
