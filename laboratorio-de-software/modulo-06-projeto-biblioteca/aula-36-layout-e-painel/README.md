# Aula 36 – Layout e painel inicial

**Módulo 06 · Projeto guiado Biblioteca** · Tipo: aula demonstrada

## Objetivo

Fazer a IA escrever o **cabeçalho**, o **menu** (troca de telas por estado, sem recarregar a página) e o **painel inicial**, com os totais de `GET /api/resumo`.

## O que esta aula entrega do contrato de tela

Vale o [contrato de tela](../CONTRATO-DE-TELA.md). Itens que **passam a valer** hoje:

| Código | O que precisa existir |
|---|---|
| Y1 | Depois do login há um cabeçalho com o texto «Biblioteca», «Olá, {nome}» e o botão «Sair». |
| Y2 | Há um menu com os botões «Painel», «Alunos» e «Livros». |
| Y3 | Cada botão do menu troca a tela **sem recarregar a página** e mostra o título da tela («Painel», «Alunos» ou «Livros»). |
| Y5 | Enquanto a tela não existe, «Alunos» (até a aula 36) e «Livros» (até a aula 40) mostram só o título e o texto «Em construção.». |
| Y4 | A primeira tela depois do login é o «Painel». |
| P1 | A tela tem o título «Painel» e, enquanto a API não responde, mostra «Carregando painel...». |
| P2 | Há um cartão para cada total: «Alunos», «Livros», «Exemplares», «Disponíveis», «Agendados», «Emprestados», «Atrasados», «Devolvidos». Cada cartão mostra o rótulo e o número. |
| P3 | Os números são os de `GET /api/resumo` (alunos, livros, exemplares, disponiveis, agendados, emprestados, atrasados, devolvidos). |
| P4 | Se a API não responder, o painel mostra «Não foi possível falar com a API. Ela está ligada?». |
| P5 | Se a API responder um erro (por exemplo 500 com `{"erro": "..."}`), o painel mostra a mensagem que veio na resposta. |

## O que você vai editar nesta aula

| Arquivo | Quem escreve |
|---|---|
| `src/App.jsx` | a IA altera |
| `src/telas/Painel.jsx` | novo: a IA cria |
| `src/componentes/Cabecalho.jsx`, `src/componentes/Menu.jsx` | novos: a IA cria (os nomes são sugestão) |
| `src/telas/EmConstrucao.jsx` | novo: a IA cria (ou um texto dentro do `App.jsx`) |

`package.json`, `vite.config.js`, `index.html`, `src/main.jsx`, `src/config.js` e `src/estilos.css`: **nunca**. Vieram prontos e a IA não pode mudá-los.

## Para conferir os números do painel

Pegue um token e peça o resumo (os números dependem do banco, por isso a saída abaixo é só uma **forma**). Use o login de exemplo do README da API **digitado por você**, no terminal:

```bash
TOKEN=$(curl -s -X POST http://localhost:3000/api/login -H "Content-Type: application/json" -d '{"email": "SEU_EMAIL_DE_EXEMPLO", "senha": "SUA_SENHA_DE_EXEMPLO"}' | node -e "process.stdin.on('data', d => console.log(JSON.parse(d).token))")
curl -s http://localhost:3000/api/resumo -H "Authorization: Bearer $TOKEN"
```

Substitua `SEU_EMAIL_DE_EXEMPLO` e `SUA_SENHA_DE_EXEMPLO` pelo login do README da API. O resultado é um objeto com `alunos`, `livros`, `exemplares`, `disponiveis` e os outros totais: os **números** são os do banco e precisam ser iguais aos dos cartões.

## 1. Pedidos sugeridos à IA

Cole **no início da conversa** as regras gerais (`REGRAS-DO-PROJETO.md`) **e** o contrato desta tela ([`contratos-de-tela/layout-e-painel.md`](../contratos-de-tela/layout-e-painel.md)) e, em cada pedido, o **arquivo atual** (quando existir). Pedidos **pequenos, um por vez**. Estes são sugestão: você pode pedir de outro jeito, desde que o resultado cumpra o contrato.

**1. Cabeçalho e menu**

> Tarefa: Crie `src/componentes/Cabecalho.jsx` (texto «Biblioteca», «Olá, {nome}» e o botão «Sair») e `src/componentes/Menu.jsx` (botões «Painel», «Alunos» e «Livros», com o da tela aberta destacado). Use só as classes do CSS que existem.
> Formato: os dois arquivos, completos.

**2. O painel**

> Tarefa: Crie `src/telas/Painel.jsx`: título «Painel», o texto «Carregando painel...» enquanto espera `GET /api/resumo`, e um cartão para cada total (Alunos, Livros, Exemplares, Disponíveis, Agendados, Emprestados, Atrasados, Devolvidos), com o rótulo e o número. Se a API falhar, mostre a mensagem do erro.
> Formato: só esse arquivo, completo.

**3. Juntar tudo no App**

> Tarefa: Altere `src/App.jsx`: depois do login, mostrar o cabeçalho, o menu e a tela escolhida, sem roteador (a tela aberta fica num estado). A primeira tela é o «Painel». «Alunos» e «Livros» mostram o título e o texto «Em construção.».
> Formato: só esse arquivo, completo.

## 2. Ler (antes de colar no projeto)

Aplique a lista de leitura da aula 32 e, **nesta aula em especial**:

- A troca de tela é feita por **estado** (um valor guardado) e não por roteador nem por `<a href>`?
- Os rótulos dos oito cartões estão escritos como no contrato (acentos incluídos)?
- Os números vêm de `GET /api/resumo` e não estão escritos no código?
- Só aparecem classes que existem no `estilos.css`? (compare com a lista do `REGRAS-DO-PROJETO.md`)
- O painel trata os três casos: carregando, erro e sucesso?
- Alterou `main.jsx`, `config.js` ou `estilos.css`? Não pode.

## 3. Testar

Escreva o **resultado obtido** na sua tabela de testes (modelo da aula 32). Os casos abaixo são o mínimo, com os **casos de borda**:

| # | Ação | Resultado esperado | Item |
|---|---|---|---|
| 1 | Entrar com os dados certos | cabeçalho com «Biblioteca», «Olá, {nome}» e «Sair» | Y1 |
| 2 | Olhar o menu | botões «Painel», «Alunos» e «Livros» | Y2 |
| 3 | Olhar a primeira tela depois do login | é o «Painel» | Y4 |
| 4 | Entrar, pausar a API (`Ctrl + Z` no terminal dela), clicar em «Alunos» e depois em «Painel» | «Carregando painel...» fica na tela até você digitar `fg` no terminal da API; aí aparecem os cartões | P1 |
| 5 | Contar os cartões e ler os rótulos | oito: Alunos, Livros, Exemplares, Disponíveis, Agendados, Emprestados, Atrasados, Devolvidos | P2 |
| 6 | Comparar os números com `GET /api/resumo` (comando abaixo) | os mesmos números | P3 |
| 7 | Clicar em «Alunos», depois em «Livros», depois em «Painel» | a tela troca sem a página piscar (sem recarregar); «Alunos» e «Livros» mostram o título e «Em construção.» | Y3 |
| 8 | Desligar a API e clicar em «Alunos» e depois em «Painel» | «Não foi possível falar com a API. Ela está ligada?» no painel | P4 |
| 9 | Apertar `F5` no painel | continua logado e o painel aparece de novo | S1 |
| 10 | Conferir o Console (`Ctrl + Shift + K`) | nenhum erro em vermelho | G1 |

## 4. Corrigir

Os defeitos mais prováveis **nesta** etapa e como pedir a correção (uma coisa só por pedido):

| O que você vê | Pedido de correção |
|---|---|
| O painel mostra números iguais em todos os cartões ou `undefined` | «Todos os cartões mostram o mesmo número. Cada cartão deve mostrar o campo do seu total em `resumo` (alunos, livros, exemplares, disponiveis, agendados, emprestados, atrasados, devolvidos). Mude só o Painel.» |
| Falta um rótulo, ou está sem acento (`Disponiveis`) | «O rótulo do quarto cartão deve ser «Disponíveis», com acento. Confira os oito rótulos do contrato. Mude só isso.» |
| A página pisca ao trocar de tela | «Ao trocar de tela a página recarrega. Troque a tela por estado, sem `<a href>` e sem recarregar a página.» |
| A IA instalou ou importou um roteador | «Não use roteador. A troca de telas é um estado do `App.jsx`, como está no REGRAS-DO-PROJETO.» |
| Aparece uma classe sem estilo (cartão sem caixa, botão sem cor) | «A classe `x` não existe no CSS. Use só as classes da lista do REGRAS-DO-PROJETO. Mude só isso.» |
| O painel fica em «Carregando painel...» para sempre com a API desligada | «Se a API falhar, o painel deve mostrar a mensagem do erro e parar de carregar. Use `try` e `catch`. Mude só o Painel.» |

## 5. Registrar

- Registre o pedido de cada peça (cabeçalho e menu, painel, App).
- Anote qual **parte do código você consegue explicar sem olhar** (a sua preparação para a defesa).
- Se usou o ponto de controle da aula 35 para começar, **escreva isso** na primeira linha do registro.

## 6. Explicar

Responda **com as suas palavras**, olhando o código que **você** entregou (é o treino da defesa oral):

1. Como o sistema decide qual tela mostrar? **Onde** essa informação fica guardada?
2. O painel passa por três situações (carregando, erro, sucesso). Quais variáveis do componente mudam em cada uma?
3. Se o professor pedir um nono total no painel, que partes do código você mudaria?

## 7. Guardar

Commit local, dentro da pasta do projeto:

```bash
git add .
git commit -m "Aula 36: cabeçalho, menu e painel"
git log --oneline
```

Enviar para o GitHub é **recomendado**, mas não obrigatório hoje: se for enviar, siga a [folha de consulta do token](../../../programacao-web-js/modulo-09-git-e-github/folha-de-consulta-token.md) e **sempre** faça a limpeza do fim da aula (sair do GitHub, fechar a janela privativa, encerrar o cache de credenciais).

## Se você se perdeu

Use o ponto de controle da aula 35 ([`fim-da-aula-35`](../pontos-de-controle/fim-da-aula-35/src)), como explica o [README dos pontos de controle](../pontos-de-controle/README.md).
