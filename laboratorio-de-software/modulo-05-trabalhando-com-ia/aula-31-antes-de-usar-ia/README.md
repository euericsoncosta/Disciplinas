# Aula 31 – Antes de usar a IA: regras, limites e o primeiro pedido

**Módulo 05 · Trabalhando com IA** · Tipo: aula

## Objetivo

Saber **o que a IA faz bem e onde erra**, **o que nunca colar** nela, como **entrar e sair** do Gemini no computador compartilhado, como montar **um bom pedido** e fazer o **primeiro uso**, ainda como tutora.

## O que você vai usar nesta aula

| O quê | Para quê |
|---|---|
| `REGRAS-DO-PROJETO.md` (nesta pasta do módulo) | é o "contexto" de todo pedido; você só lê e cola |
| `meu-laboratorio/app-react` e a Aula 26 | o trecho que a IA vai explicar |
| Gemini no Firefox **ou** as explicações A e B da etapa 6 | o primeiro uso |

Nesta aula **nenhum código novo** vai para o projeto: a IA só explica.

## 1. O que a IA faz bem e onde erra

| Faz bem | Erra assim |
|---|---|
| Explicar um trecho em outras palavras | **Inventa nomes** que não existem: uma classe de CSS, um endereço da API, um campo |
| Dar um exemplo parecido com o que você já viu | **Usa o que você não pediu**: uma biblioteca, uma tela a mais |
| Escrever um primeiro rascunho rápido | **Responde com segurança mesmo errada**: o tom não diz se está certa |

Por isso o trabalho **não termina** quando a IA responde: ele começa. Quem entrega o código responde por ele.

## 2. O que nunca colar na IA

Tudo o que você escreve numa conversa sai do computador da escola. Não dá para pegar de volta.

| Nunca cole | Por quê |
|---|---|
| **Token** (o texto longo que a API devolve no login) | quem tem o token age como você até ele vencer |
| **Senha** de qualquer conta, ou a senha do banco | a senha pode ser a mesma que você usa em outros lugares |
| O conteúdo do arquivo **`.env`** | ele guarda a senha do banco e o segredo que assina os tokens |
| **Dados pessoais**, seus ou de colegas (nome completo com e-mail, matrícula, telefone, foto) | a pessoa não autorizou, e o dado fica guardado fora da escola |
| O **trabalho de outra equipe** | não é seu para compartilhar, e a avaliação é individual |

No lugar, use **dados de exemplo**, como `ana.souza@exemplo.com`, e deixe a IA saber só a **estrutura** (os campos), não os valores reais.

### Atividade 1: posso colar?

Escreva **Sim**, **Não** ou **Sim, depois de trocar**, e o motivo de uma linha.

| # | Situação | Sua resposta |
|---|---|---|
| 1 | O arquivo `Treino.jsx` com o código da sua atividade. | |
| 2 | A mensagem de erro que apareceu no Console do Firefox. | |
| 3 | O arquivo `.env` da API, para a IA explicar por que o banco não conecta. | |
| 4 | O token que a API devolveu no login, para a IA "ver se está certo". | |
| 5 | A lista de alunos reais da turma (nome e e-mail), para montar a tela. | |
| 6 | O código de outra equipe, que um colega mandou, para a IA resumir. | |
| 7 | O arquivo `REGRAS-DO-PROJETO.md`. | |
| 8 | Um aluno de exemplo com o e-mail `ana.souza@exemplo.com`. | |

## 3. Honestidade

- O uso da IA é **declarado**: no registro de pedidos e na entrega, você diz o que pediu e o que usou.
- **Quem entrega responde pelo código.** Na defesa oral, "a IA que escreveu" não é resposta: você explica o que entregou e faz uma pequena alteração na hora.

## 4. Entrar no Gemini e sair no fim (computador compartilhado)

1. No Firefox, abra uma **janela privativa**: `Ctrl + Shift + P` **(conferir na tela)**.
2. Acesse o endereço do Gemini que o professor indicar e entre com a **conta Google institucional** **(conferir na tela)**. Nunca use a conta pessoal.
3. **No fim da aula**: saia da conta (menu da conta, no canto da página) e **feche a janela privativa**. Feche a janela mesmo que a aula tenha acabado de repente.

Se o Gemini não abrir (rede da escola, conta bloqueada), **avise o professor e siga com as respostas prontas**: não use outra ferramenta nem a conta pessoal.

## 5. Anatomia de um bom pedido

Todo pedido tem **quatro partes**:

| Parte | O que colocar |
|---|---|
| 1. Contexto | o `REGRAS-DO-PROJETO.md` colado inteiro |
| 2. Arquivo atual | o conteúdo do arquivo que vai mudar |
| 3. Tarefa | **uma** coisa pequena e verificável, dizendo o que **não** mudar |
| 4. Formato | arquivo completo, com o caminho, sem explicação longa |

O mesmo pedido, **mal feito**:

```text
faz uma tela de livros em react pra mim
```

E **bem feito**:

```text
[1. CONTEXTO] (cole aqui o arquivo REGRAS-DO-PROJETO.md inteiro)

[2. ARQUIVO ATUAL] src/treino/Treino.jsx
(cole aqui o conteúdo atual do arquivo)

[3. TAREFA] Mostre só os livros de src/dados.js que têm exemplares
disponíveis, em cartões com o título e o autor. Acima dos cartões, uma
linha "N livros disponíveis". Altere só o arquivo src/treino/Treino.jsx.

[4. FORMATO] Devolva o arquivo completo em um único bloco de código, com o
caminho na primeira linha. No máximo 3 linhas de explicação depois.
```

O pedido mal feito deixa a IA escolher tudo: biblioteca, estilo, nomes. É assim que aparecem bibliotecas que o projeto não tem, código em outra linguagem e classes que não existem.

O arquivo `REGRAS-DO-PROJETO.md` tem cerca de 3,7 mil caracteres: cola-se de uma vez, com o pedido, **na mesma mensagem** **(conferir no laboratório)**.

### Atividade 2: melhore este pedido

Reescreva o pedido abaixo com as quatro partes (escreva só os títulos e a tarefa; não precisa colar o `REGRAS-DO-PROJETO.md`):

```text
arruma a lista de livros aí que tá feia
```

## 6. Primeiro uso, ainda como tutora

Na aula 26 você **escreveu com as suas palavras** o que o `livros.map(...)` faz. Agora vai comparar com a explicação da IA.

**Com o Gemini:** abra uma conversa nova, cole este pedido (trocando o que está entre parênteses) e leia a resposta:

```text
(cole aqui o REGRAS-DO-PROJETO.md)

Quero entender um trecho de código. NÃO reescreva nada.
Explique, em linguagem simples e em no máximo 6 linhas, o que este trecho faz:

(cole aqui o trecho do arquivo Aula26.jsx, de {livros.map até o fim do map)
```

**Sem o Gemini:** leia as duas explicações abaixo, escritas como uma IA escreveria, e decida qual está certa e **por quê**.

> **Explicação A:** O trecho percorre o vetor `livros` e, para cada livro, cria um `CartaoLivro` com o título, o autor e os exemplares disponíveis daquele livro. O `key={livro.id}` dá a cada cartão uma identificação própria, para o React saber qual cartão é qual quando a lista mudar. O `map` devolve um vetor novo de cartões; o vetor `livros` continua como era.

> **Explicação B:** O trecho percorre o vetor `livros` e altera cada livro, trocando o título pelo cartão. O `key` serve para dar estilo ao cartão, como a cor da borda. Depois do `map`, o vetor `livros` fica com os cartões no lugar dos livros.

Nos dois casos, responda por escrito:

1. O que a explicação diz que a **sua** explicação da aula 26 não dizia?
2. O que a **sua** explicação dizia que a outra não diz?
3. Existe alguma frase na explicação que você acha **errada**? Qual, e como você conferiria?

## Erros comuns

| O que acontece | Por quê |
|---|---|
| A IA devolve uma explicação longa demais | faltou o limite ("no máximo 6 linhas") no pedido |
| A IA reescreve o código em vez de explicar | faltou "NÃO reescreva nada" |
| Você confia na explicação porque ela soa segura | o tom não é prova: confira no código |
| Esqueceu de sair da conta no fim da aula | o próximo aluno do computador abre a sua conta |

**Onde isso aparece no projeto (módulo 06):** todo pedido à IA no projeto da Biblioteca começa com as **regras gerais** (`REGRAS-DO-PROJETO.md`) **mais o contrato da tela** em que você está trabalhando (um arquivo curto por tela) e tem as quatro partes. O contexto passa a ser **duas partes coladas**, não uma só. É a mesma regra do projeto da equipe, nos módulos 07 e 08.
