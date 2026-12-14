# Aula 37 – Alunos: listar

**Módulo 06 · Projeto guiado Biblioteca** · Tipo: aula demonstrada

## Objetivo

Fazer a IA escrever a **tela «Alunos»**: uma tabela com os alunos de `GET /api/alunos`, a **busca** por nome ou matrícula e os três estados que toda lista tem: **carregando**, **vazia** e **com erro**.

## O que esta aula entrega do contrato de tela

Vale o [contrato de tela](../CONTRATO-DE-TELA.md). Itens que **passam a valer** hoje:

| Código | O que precisa existir |
|---|---|
| G2 | O sistema **nunca** abre janelas do navegador (`alert`, `confirm`, `prompt`): todos os avisos e perguntas aparecem dentro da página. |
| A1 | A tela «Alunos» tem o título «Alunos». Enquanto a API não responde, mostra «Carregando alunos...». |
| A2 | Mostra uma tabela (`<table>`) com as colunas «Nome», «Matrícula», «E-mail», «Curso» e «Série» e **uma linha por aluno** de `GET /api/alunos`, na ordem que a API devolveu. Aluno sem e-mail mostra «—» na coluna «E-mail». |
| A3 | Há o campo «Buscar por nome ou matrícula» e o botão «Buscar». Clicar em «Buscar» pede `GET /api/alunos?busca={texto}` e mostra só os alunos devolvidos. Com o campo vazio, mostra todos. |
| A4 | Se a lista vier vazia (por exemplo, uma busca sem resultado), mostra «Nenhum aluno encontrado.» no lugar das linhas. |
| A5 | Se a API não responder, mostra «Não foi possível falar com a API. Ela está ligada?». Se responder um erro, mostra a mensagem que veio em `erro`. Em nenhum dos dois casos a tela fica em «Carregando alunos...». |

## O que você vai editar nesta aula

| Arquivo | Quem escreve |
|---|---|
| `src/telas/Alunos.jsx` | novo: a IA cria |
| `src/servicos/api.js` | a IA altera (uma função para listar alunos) |
| `src/App.jsx` | a IA altera (mostrar a tela «Alunos» no lugar de «Em construção.») |

`package.json`, `vite.config.js`, `index.html`, `src/main.jsx`, `src/config.js` e `src/estilos.css`: **nunca**. Vieram prontos e a IA não pode mudá-los.

## 1. Pedidos sugeridos à IA

Cole **no início da conversa** as regras gerais (`REGRAS-DO-PROJETO.md`) **e** o contrato desta tela ([`contratos-de-tela/alunos.md`](../contratos-de-tela/alunos.md)) e, em cada pedido, o **arquivo atual** (quando existir). Pedidos **pequenos, um por vez**. Estes são sugestão: você pode pedir de outro jeito, desde que o resultado cumpra o contrato.

**1. A tabela, ainda com dados de mentira**

> Tarefa: Crie `src/telas/Alunos.jsx`: o título «Alunos» e uma tabela com as colunas «Nome», «Matrícula», «E-mail», «Curso» e «Série». Use, por enquanto, uma lista fixa de 3 alunos escrita no próprio arquivo, e mostre «—» no e-mail de quem não tem.
> Formato: só esse arquivo, completo.

**2. Buscar os alunos na API**

> Tarefa: Altere `src/servicos/api.js` para ter uma função que faz `GET /api/alunos` (com `?busca=` quando houver texto) usando a função de requisição que já existe, e altere `src/telas/Alunos.jsx` para usá-la, no lugar da lista fixa. Mostre «Carregando alunos...» enquanto espera.
> Formato: os dois arquivos, completos.

**3. Busca, lista vazia e erro**

> Tarefa: Altere `src/telas/Alunos.jsx`: o campo «Buscar por nome ou matrícula» e o botão «Buscar» (a busca só acontece ao clicar), «Nenhum aluno encontrado.» quando a lista vier vazia, e a mensagem do erro quando a API falhar. Nos dois casos de erro a tela não pode ficar em «Carregando alunos...».
> Formato: só esse arquivo, completo.

**4. Ligar ao menu**

> Tarefa: Altere `src/App.jsx` para que o botão «Alunos» do menu mostre essa tela no lugar de «Em construção.». «Livros» continua como está.
> Formato: só esse arquivo, completo.

## 2. Ler (antes de colar no projeto)

Aplique a lista de leitura da aula 32 e, **nesta aula em especial**:

- A lista usa `.map` com **`key`** (e não o índice) em cada linha?
- Os três estados (carregando, vazia, erro) estão tratados, e nos dois casos de erro o «Carregando alunos...» **some**?
- A busca só acontece **ao clicar** em «Buscar»? O endereço leva `?busca=` e o texto passa por `encodeURIComponent`?
- O «—» aparece para o aluno sem e-mail (e não a palavra `null` ou uma célula vazia)?
- A IA usou apenas `fetch`, `useState` e `useEffect`? Procure `axios`, `reduce`, `localStorage` e classes que não existem no `estilos.css`.
- O token continua sendo enviado pela **função de requisição** de `api.js`, e não escrito de novo na tela?

## 3. Testar

Escreva o **resultado obtido** na sua tabela de testes (modelo da aula 32). Os casos abaixo são o mínimo, com os **casos de borda**:

| # | Ação | Resultado esperado | Item |
|---|---|---|---|
| 1 | Entrar e clicar em «Alunos» | título «Alunos», o campo «Buscar por nome ou matrícula» e o botão «Buscar» | A1 |
| 2 | Pausar a API (`Ctrl + Z` no terminal dela), clicar em «Alunos» | «Carregando alunos...» até digitar `fg` no terminal da API | A1 |
| 3 | Olhar a tabela | colunas «Nome», «Matrícula», «E-mail», «Curso» e «Série»; uma linha por aluno, na mesma ordem de `GET /api/alunos` | A2 |
| 4 | Procurar um aluno que não tem e-mail (por exemplo Carla Dias) | a coluna «E-mail» mostra «—» | A2 |
| 5 | Buscar «ana» (parte do nome) | só os alunos que têm «ana» no nome ou na matrícula | A3 |
| 6 | Buscar com o campo vazio (fronteira) | todos os alunos de novo | A3 |
| 7 | Buscar «zzzz» (nenhum aluno) | «Nenhum aluno encontrado.» e nenhuma linha | A4 |
| 8 | Desligar a API (`Ctrl + C`) e clicar em «Alunos» | «Não foi possível falar com a API. Ela está ligada?» e **sem** «Carregando alunos...» | A5 |
| 9 | Estragar o token no `Session Storage` e clicar em «Buscar» | volta ao login com «Token inválido. Faça login novamente.» | S6 |
| 10 | Conferir o Console (`Ctrl + Shift + K`) | nenhum erro em vermelho (inclusive o aviso de `key` do React) | G1 |

## 4. Corrigir

Os defeitos mais prováveis **nesta** etapa e como pedir a correção (uma coisa só por pedido):

| O que você vê | Pedido de correção |
|---|---|
| A tabela aparece, mas o Console mostra «Each child in a list should have a unique "key" prop.» | «A lista de alunos não tem `key` nas linhas. Use o `id` do aluno como `key` em cada `<tr>`. Mude só isso.» |
| O e-mail vazio aparece como «null» ou em branco | «Quando o aluno não tem e-mail, a coluna deve mostrar «—». Mude só isso.» |
| A tela fica em «Carregando alunos...» com a API desligada | «Se a API falhar, a tela deve mostrar a mensagem do erro e parar de carregar. Use `try`, `catch` e `finally`. Mude só isso.» |
| A busca acontece a cada letra digitada | «A busca deve acontecer só ao clicar em «Buscar». Guarde o texto digitado em um estado e só chame a API no clique.» |
| Uma busca com `&` ou acento quebra a requisição | «Ao montar o endereço da busca, passe o texto por `encodeURIComponent`. Mude só isso.» |
| A IA instalou `axios` ou usou `localStorage` | «Não use axios nem localStorage. Use só `fetch` pela função de `api.js`, como está no REGRAS-DO-PROJETO.» |

## 5. Registrar

- Uma linha por pedido, no modelo da aula 33.
- Anote se a IA acertou **os três estados** (carregando, vazia, erro) na primeira vez ou só depois de um pedido de correção.
- Anote se você usou o ponto de controle da aula 36 para começar.

## 6. Explicar

Responda **com as suas palavras**, olhando o código que **você** entregou (é o treino da defesa oral):

1. Descreva o caminho dos dados: do clique em «Alunos» até a linha aparecer na tabela. **Onde** a API é chamada e **onde** a lista fica guardada?
2. O que a `key` faz e o que acontece (no Console) se ela faltar?
3. Por que a tela tem três situações (carregando, vazia, erro)? Quais variáveis mudam em cada uma?

## 7. Guardar

Commit local, dentro da pasta do projeto:

```bash
git add .
git commit -m "Aula 37: lista de alunos"
git log --oneline
```

Enviar para o GitHub é **recomendado**, mas não obrigatório hoje: se for enviar, siga a [folha de consulta do token](../../../programacao-web-js/modulo-09-git-e-github/folha-de-consulta-token.md) e **sempre** faça a limpeza do fim da aula (sair do GitHub, fechar a janela privativa, encerrar o cache de credenciais).

## Se você se perdeu

Use o ponto de controle da aula 36 ([`fim-da-aula-36`](../pontos-de-controle/fim-da-aula-36/src)), como explica o [README dos pontos de controle](../pontos-de-controle/README.md).
