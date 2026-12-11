# Aula 12 – Modelagem conceitual

**Módulo 02 · Análise do sistema e API** · Tipo: aula

## Objetivo

Descobrir **que informações** um sistema guarda e **como elas se ligam**:
entidades, atributos, identificadores, relacionamentos e cardinalidade.

## O que você vai editar nesta aula

| Arquivo | O que fazer |
|---|---|
| `meu-laboratorio/aula-12.md` | cópia do [`exercicio.md`](exercicio.md) desta pasta, com as suas respostas |

## 1. Entidade, atributo e identificador

| Conceito | O que é | Exemplo da Biblioteca |
|---|---|---|
| **Entidade** | uma "coisa" sobre a qual o sistema guarda informação; quase sempre um substantivo do briefing | Aluno, Livro, Editora |
| **Atributo** | uma informação da entidade | o título e o autor do Livro |
| **Identificador** | o atributo que diferencia um do outro, sem repetir | a matrícula do Aluno, o ISBN do Livro |

Dica: sublinhe os **substantivos** do briefing e dos requisitos. Os que
têm informações próprias são entidades; os que são só uma informação de
outra coisa são atributos ("a cidade da editora").

Nem tudo é guardado. O que pode ser **calculado** a partir de outros dados
não vira atributo: na Biblioteca, "exemplares disponíveis" é a quantidade
menos os agendados e emprestados.

## 2. Relacionamento e cardinalidade

Um **relacionamento** liga duas entidades, com um verbo: "Editora
**publica** Livro". A **cardinalidade** diz quantos de um lado se ligam a
quantos do outro. Leia nos **dois sentidos**:

| Cardinalidade | Leitura | Exemplo |
|---|---|---|
| 1 : 1 | um se liga a um, e vice-versa | Escola **tem** Diretor (cada escola tem um diretor, cada diretor dirige uma escola) |
| 1 : N | um se liga a vários; cada um destes se liga a um só | Editora **publica** Livro (uma editora, vários livros; cada livro, uma editora) |
| N : N | vários se ligam a vários | Aluno **participa de** Clube (um aluno em vários clubes; um clube com vários alunos) |

## 3. O diagrama

O diagrama mostra as entidades em retângulos e os relacionamentos em
linhas, com o verbo e a cardinalidade de cada lado:

```text
┌─────────┐ 1      publica      N ┌─────────┐
│ Editora │───────────────────────│  Livro  │
└─────────┘                        └─────────┘

┌─────────┐ N    participa de   N ┌─────────┐
│  Aluno  │───────────────────────│  Clube  │
└─────────┘                        └─────────┘
```

No caderno, desenhe à mão. O modelo conceitual não fala de tabelas, de
tipos nem de chaves: isso é a aula 13.

## 4. Quando o relacionamento tem dados próprios

Às vezes o relacionamento tem informações que não são de nenhum dos dois
lados. "Aluno **participa de** Clube" pode ter a **data de entrada** do
aluno no clube: ela não é do aluno (ele entra em vários clubes) nem do
clube (o clube tem vários alunos). Esse relacionamento vira uma
**entidade** nova (Participação), ligada aos dois lados por relacionamentos
1 : N.

## 5. Exemplo: o modelo conceitual da Biblioteca

Abra o [modelo conceitual](../documentos-biblioteca/modelo-conceitual.md)
e repare:

- as **5 entidades** (Funcionário, Aluno, Editora, Livro, Empréstimo), cada uma com os atributos e o identificador;
- os **4 relacionamentos 1 : N**, lidos nos dois sentidos;
- o **Empréstimo**: o encontro de um aluno com um livro (N : N) tem dados próprios (situação e datas), por isso virou entidade;
- o que é **calculado** e não guardado: exemplares disponíveis e "atrasado";
- a decisão de **não** guardar cada exemplar separado.

## Prática

1. Copie o [`exercicio.md`](exercicio.md) para a sua pasta `meu-laboratorio`, com o nome `aula-12.md`.
2. Use o briefing e os requisitos da cantina (`aula-10.md` e `aula-11.md`).
3. Preencha as entidades, os relacionamentos e desenhe o diagrama no caderno.
4. Salve e guarde a pasta `meu-laboratorio` no fim da aula.

## Confira

- [ ] Cada entidade é um substantivo e tem atributos próprios.
- [ ] Cada entidade tem um identificador (ou a explicação de por que não tem).
- [ ] Cada relacionamento tem um verbo e foi lido nos dois sentidos.
- [ ] O que dá para calcular não virou atributo.
- [ ] O relacionamento N : N com dados próprios virou entidade.

Próxima aula: modelagem lógica.
