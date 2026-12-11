# Aula 11 – Requisitos e casos de uso

**Módulo 02 · Análise do sistema e API** · Tipo: aula

## Objetivo

Transformar um briefing em **requisitos funcionais**, **requisitos não
funcionais**, **regras de negócio** e **casos de uso**, e ler o documento
de requisitos da Biblioteca.

## O que você vai editar nesta aula

| Arquivo | O que fazer |
|---|---|
| `meu-laboratorio/aula-11.md` | cópia do [`exercicio.md`](exercicio.md) desta pasta, com as suas respostas |

## 1. Três tipos de requisito

| Tipo | Responde | Exemplo da Biblioteca |
|---|---|---|
| **Requisito funcional (RF)** | o que o sistema **faz** | RF16: registrar a retirada de um livro agendado |
| **Requisito não funcional (RNF)** | **como** o sistema funciona: acesso, segurança, onde roda, formato | RNF01: só funcionários logados usam o sistema; o token vale 8 horas |
| **Regra de negócio (RN)** | o que o sistema **aceita e recusa**, pelas regras do cliente | RN19: a data de retirada prevista não pode ser antes de hoje |

Cada um ganha um **código** (RF01, RNF01, RN01). O código deixa a equipe
falar de um requisito sem repetir o texto inteiro, e liga os documentos
entre si.

## 2. Como escrever um bom requisito

- **RF:** comece com um verbo e diga uma ação só. "Registrar a devolução" é um RF; "controlar os livros" é vago demais.
- **RNF:** diga algo que dá para conferir. "O sistema deve ser rápido" não dá; "o token vale 8 horas" dá.
- **RN:** diga o que é aceito, o que é recusado e **a mensagem** que o sistema mostra. Uma regra sem mensagem deixa o usuário sem saber o que fazer.
- Todo requisito vem do briefing. Se não veio, pergunte ao cliente antes de escrever.

Do briefing para o documento:

| No briefing da Biblioteca | No documento de requisitos |
|---|---|
| "Os bilhetes de 'guardar para fulano' caem" | RF14: agendar a retirada de um livro |
| "Ninguém agenda para um dia que já passou" | RN19: `A data de retirada prevista não pode ser antes de hoje.` |
| "Qualquer um de nós três atende no balcão e precisa conseguir fazer tudo" | RN01: todos os funcionários podem tudo |
| multa por atraso, em "Fora desta versão" | nada: o que está fora **não** vira requisito |

## 3. Casos de uso

Um **caso de uso** é um jeito de usar o sistema para alcançar um objetivo,
contado do ponto de vista de quem usa. Ele tem:

- **Ator:** quem usa (uma pessoa ou outro sistema). Na Biblioteca, o único ator é o **Funcionário**: o aluno pede no balcão, mas não usa o sistema.
  **Quem é ator depende de quem usa o sistema, não de quem aparece na história.** Na Biblioteca, o aluno só pede no balcão e o funcionário digita: o aluno **não** é ator. Na cantina do exercício, o aluno entra com a matrícula e encomenda sozinho: ele **é** ator.
- **Nome:** começa com verbo, como "Agendar a retirada".
- **Fluxo principal:** os passos quando tudo dá certo, alternando o ator e o sistema.
- **Fluxos alternativos:** o que muda quando algo dá errado. O número diz em que passo acontece: "2a" é uma alternativa do passo 2.

O **diagrama de casos de uso** mostra o ator (o bonequinho) ligado a cada
caso de uso (as elipses), dentro de um retângulo que é o sistema:

```text
           ┌─────────────────────────────┐
     O     │  (Agendar a retirada)       │
    /|\ ───│  (Registrar a retirada)     │
    / \    │  (Registrar a devolução)    │
Funcionário└─────────────────────────────┘
```

No caderno, desenhe as elipses de verdade; no Markdown, os parênteses
fazem o papel delas.

## 4. Exemplo: o documento de requisitos da Biblioteca

Abra o [documento de requisitos](../documentos-biblioteca/requisitos.md) e
repare:

- os **18 RF**, cada um com a rota da API que o cumpre (a aula 16 explica as rotas);
- as **regras de negócio** RN01 a RN24, cada uma com a tabela de situações, o status e a mensagem exata;
- a seção **5. Casos de uso**: o diagrama, a tabela que liga cada caso de uso aos RF e às RN, e o UC06 e o UC07 descritos passo a passo.

Esse documento é a referência do sistema: **nenhuma regra dele que a API
não cumpra, e nenhuma regra da API que não esteja nele**. Na aula 17 você
confere algumas regras direto na API.

O modelo em branco está em
[`_modelo/documentos/requisitos.md`](../../_modelo/documentos/requisitos.md).

## Prática

1. Copie o [`exercicio.md`](exercicio.md) para a sua pasta `meu-laboratorio`, com o nome `aula-11.md`.
2. Abra também o seu `aula-10.md` (o briefing da cantina). Se faltou na aula 10, use as anotações do [exercício da aula 10](../aula-10-briefing-da-biblioteca/exercicio.md).
3. Preencha os requisitos, as regras e os casos de uso da cantina.
4. Salve e guarde a pasta `meu-laboratorio` no fim da aula.

## Confira

- [ ] Cada RF começa com um verbo e tem uma ação só.
- [ ] Cada RNF dá para conferir.
- [ ] Cada RN tem a situação recusada e a mensagem.
- [ ] Nada do que ficou "fora desta versão" virou requisito.
- [ ] Cada caso de uso tem um ator e um nome com verbo.
- [ ] O caso de uso descrito tem fluxo principal e pelo menos dois alternativos, numerados pelo passo.

Próxima aula: modelagem conceitual.
