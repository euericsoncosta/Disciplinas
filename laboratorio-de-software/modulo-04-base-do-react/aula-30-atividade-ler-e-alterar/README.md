# Aula 30 – Atividade: ler, prever e alterar

**Módulo 04 · Base do React** · Tipo: atividade

## Objetivo

Juntar o que o módulo ensinou num **painel de livros** que busca dados da API: ler o código, prever, alterar e **explicar com as próprias palavras**.

## O que você vai editar nesta aula

| Arquivo | O que fazer |
|---|---|
| `meu-laboratorio/app-react/src/aulas/Aula30.jsx` | só este arquivo: faça as alterações da etapa 4 |
| `src/dados.js` | **não edite**: são os dados dos livros e dos alunos, no mesmo formato que a API devolve |
| `src/estilos.css` | **não edite**: o CSS já está pronto (tabela abaixo) |

Você **não escreve componente do zero** neste módulo: lê, prevê, altera e explica.

## Antes de começar

O `npm run dev` da aula 25 precisa estar rodando (se o terminal foi fechado, abra a pasta `meu-laboratorio/app-react` no VS Code e rode `npm run dev` de novo). Não rode `npm install` outra vez.

## Classes de CSS disponíveis nesta aula

| Classe | O que faz |
|---|---|
| `pagina` | área da página, com margem e largura máxima |
| `titulo` | título grande (`<h1>`) |
| `grade` | organiza os cartões em colunas |
| `cartao` | caixa branca com borda (um cartão de livro) |
| `esgotado` | deixa o cartão apagado (usada junto com `cartao`) |
| `botao` | botão azul |
| `botao-secundario` | botão cinza (usada junto com `botao`) |
| `campo-marcar` | caixa de seleção com o texto ao lado |
| `carregando` | texto cinza em itálico, para "Carregando..." |
| `aviso` | caixa de aviso (cinza) |
| `aviso-erro` | aviso vermelho (usada junto com `aviso`) |

## Como a atividade funciona

Abra o `Aula30.jsx` e leia o painel inteiro. Ele junta tudo do módulo: componente com props, `map` e `key`, estado, eventos, condição, filtro e busca na API com `useEffect`. **Você não escreve nada do zero**: faz as 5 tarefas da etapa 4 e responde às perguntas.

Entregue ao professor: o arquivo `Aula30.jsx` alterado, e as respostas das etapas 2 e 5 em `meu-laboratorio/aula-30-respostas.md`. A tabela de critérios e a correção ficam com o professor.

## 2. Prever

Responda **por escrito** (no caderno ou em `meu-laboratorio/aula-30-previsoes.md`) **antes de rodar**. Escreva o texto exato que você acha que vai aparecer.

1. Com a API ligada, o que aparece logo abaixo da caixa de seleção? Quantos cartões aparecem?
   Sua previsão: ______________________

2. Você marca a caixa **Mostrar só os livros com exemplares disponíveis**. O que muda?
   Sua previsão: ______________________

3. Quantos cartões aparecem apagados e com o aviso `Sem exemplares`, antes de marcar a caixa?
   Sua previsão: ______________________

4. Você clica 3 vezes em **Curtir o acervo**. O que aparece? E o `Mostrando ... de ...` muda?
   Sua previsão: ______________________

5. Com a API **desligada**, o que aparece na página?
   Sua previsão: ______________________

## 3. Rodar e comparar

Com o `npm run dev` ligado e a API ligada, escolha **Aula 30** no menu do Firefox, e **confira cada previsão**. Onde errou, volte ao código e descubra **por que**: é aí que você aprende.

Para a previsão da API **desligada**, pare a API (`Ctrl + C`), **atualize a página (F5)** e volte a ligá-la depois.

## 4. Alterar: as tarefas

Faça **uma alteração de cada vez**, salve (`Ctrl + S`), veja o resultado na página, e só então passe para a próxima. Se a página quebrar, desfaça a última alteração (`Ctrl + Z`) e leia a mensagem.

1. **T1. Ano no cartão.** Cada cartão deve mostrar `Ano: 2020` (o ano do livro).
   **Resultado esperado:** Os 15 cartões mostram o ano.

2. **T2. Último exemplar.** Os livros com **exatamente 1** exemplar disponível devem mostrar o aviso `Último exemplar` (sem ficar apagados).
   **Resultado esperado:** 3 cartões mostram `Último exemplar`: `Administração para Jovens`, `Atlas do Ceará Imaginário` e `Redes de Computadores Sem Mistério`.

3. **T3. Descurtir.** Acrescente um botão **Descurtir** que diminui `Curtidas` em 1, mas **nunca deixa passar de 0**.
   **Resultado esperado:** Depois de 2 cliques em **Curtir o acervo** e 3 em **Descurtir**, aparece `Curtidas: 0` (e não `-1`).

4. **T4. Editora.** Cada cartão deve mostrar `Editora: ` seguido do nome da editora (o campo `editora_nome` do livro).
   **Resultado esperado:** Os cartões mostram a editora; por exemplo, `Editora: Editora Vento Leste` aparece em 3 cartões.

5. **T5. Total de exemplares.** Acrescente, abaixo do `Mostrando ... de ...`, a linha `Exemplares no acervo: 33`. O número vem da **soma do campo `quantidade`** de todos os livros (use um `for` com um acumulador, como na aula 18).
   **Resultado esperado:** Aparece `Exemplares no acervo: 33`. O número não muda ao marcar a caixa de seleção.

## 5. Explicar

Escreva, **com as suas palavras** (sem copiar do README), a resposta de cada pergunta. Se não conseguir, é sinal de que falta ler esse trecho de novo. Na defesa oral do projeto, você vai fazer exatamente isto: explicar um trecho de código.

1. Explique, com as suas palavras, o que o `useEffect` deste arquivo faz e quando ele roda.

2. Explique a linha `const mostrados = soDisponiveis ? livros.filter(...) : livros;`: o que acontece quando a caixa está marcada e quando está desmarcada?

3. Explique por que o botão **Curtir o acervo** não faz a lista de livros ser buscada de novo.

## Erros comuns

Cada mensagem abaixo foi gerada **no Firefox**, com o código das aulas. A mensagem mostra **o nome que está no código**: se você usar outro nome, a mensagem mostra o seu.


> Dica de leitura: a sobreposição vermelha do Vite mostra o **arquivo, a linha e a coluna** do erro de escrita. Erros de execução aparecem no **Console** do Firefox (`Ctrl + Shift + K`) **(conferir na tela)**.

**Onde isso aparece no projeto (módulo 06):** Esta atividade é o ensaio das aulas 36 a 44: a tela de livros do projeto tem a mesma estrutura (buscar na API, mostrar carregando, erro ou dados, filtrar, reagir a cliques).
