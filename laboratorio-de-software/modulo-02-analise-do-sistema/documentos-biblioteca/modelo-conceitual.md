# Modelo conceitual: Sistema de Agendamento para Biblioteca

> Documento da Biblioteca, usado como exemplo no Módulo 02 (aula 12). Ele
> mostra **o que** o sistema guarda, sem falar ainda de tabelas nem de
> tipos de dado.

## 1. Entidades e atributos

| Entidade | O que é | Atributos | Identificador |
|---|---|---|---|
| Funcionário | quem usa o sistema | nome, e-mail, senha, cargo | e-mail |
| Aluno | quem pega livros | nome, matrícula, e-mail (opcional), curso, série | matrícula |
| Editora | quem publica os livros | nome, cidade | nome |
| Livro | um título do acervo | título, autor, ISBN, ano, quantidade de exemplares | ISBN |
| Empréstimo | um livro para um aluno, do agendamento até a devolução | situação, data de retirada prevista, data do empréstimo, data de devolução prevista, data da devolução | (nenhum atributo sozinho: ganha um código no modelo lógico) |

**Exemplares disponíveis** e **atrasado** não são guardados: são
**calculados** a partir dos outros dados (regras RN14 e RN16 do
[documento de requisitos](requisitos.md)).

O sistema não guarda cada exemplar separado, só a **quantidade** de cada
livro: a biblioteca não numera os exemplares, e o briefing não pede isso.

## 2. Relacionamentos

| Relacionamento | Leitura | Cardinalidade |
|---|---|---|
| Editora **publica** Livro | uma editora publica vários livros; cada livro é de uma editora | 1 : N |
| Aluno **faz** Empréstimo | um aluno faz vários empréstimos; cada empréstimo é de um aluno | 1 : N |
| Livro **está em** Empréstimo | um livro aparece em vários empréstimos; cada empréstimo é de um livro | 1 : N |
| Funcionário **registra** Empréstimo | um funcionário registra vários empréstimos; cada empréstimo foi registrado por um funcionário | 1 : N |

Pense no Empréstimo como o encontro de um **aluno** com um **livro**: um
aluno pega vários livros, e um livro passa por vários alunos (N : N). Como
esse encontro tem dados próprios (situação e datas), ele vira uma entidade.

## 3. Diagrama

```text
┌───────────┐ 1        publica        N ┌───────────┐
│  Editora  │─────────────────────────────│   Livro   │
└───────────┘                             └───────────┘
                                                │ 1
                                                │ está em
                                                │ N
┌───────────┐ 1          faz          N ┌────────────┐ N       registra       1 ┌─────────────┐
│   Aluno   │─────────────────────────────│ Empréstimo │─────────────────────────│ Funcionário │
└───────────┘                             └────────────┘                         └─────────────┘
```

Próximo passo: o [modelo lógico](modelo-logico.md) transforma entidades em
tabelas e relacionamentos em chaves estrangeiras.
