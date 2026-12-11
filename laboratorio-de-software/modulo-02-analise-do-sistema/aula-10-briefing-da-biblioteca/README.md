# Aula 10 – Briefing da biblioteca

**Módulo 02 · Análise do sistema e API** · Tipo: aula

## Objetivo

Entender o que é um **briefing**, ler o briefing do Sistema de Agendamento
para Biblioteca e organizar as anotações de uma conversa com um cliente.

## O que você vai editar nesta aula

| Arquivo | O que fazer |
|---|---|
| `meu-laboratorio/aula-10.md` | cópia do [`exercicio.md`](exercicio.md) desta pasta, com as suas respostas |

## 1. Do plano para a análise

No módulo 01, a equipe planejou **como** trabalhar. Agora começa a
**análise**: descobrir **o que** o sistema precisa fazer, antes de escrever
qualquer código. O módulo 02 segue esta ordem, um documento por aula:

| Aula | Documento | Pergunta que responde |
|:---:|---|---|
| 10 | briefing | o que o cliente contou e quer? |
| 11 | requisitos e casos de uso | o que o sistema faz, com que regras, e quem usa cada função? |
| 12 | modelo conceitual | que informações o sistema guarda, e como elas se ligam? |
| 13 | modelo lógico | em que tabelas essas informações ficam? |
| 14 | dicionário de dados | como é cada coluna de cada tabela? |

Os documentos da Biblioteca estão prontos na pasta
[`documentos-biblioteca`](../documentos-biblioteca/). Eles descrevem
exatamente a [API da Biblioteca](../../api-biblioteca/) que você ligou na
aula 01. Nas aulas 15 a 17 você confere isso na prática.

## 2. O que é um briefing

O **briefing** é o resumo da conversa com o **cliente** (quem pediu o
sistema). Ele registra, com as palavras do cliente, como o trabalho é feito
hoje, o que incomoda e o que ele quer. Ainda não é a lista de funções do
sistema: é a matéria-prima para ela.

O modelo da disciplina está em
[`_modelo/documentos/briefing.md`](../../_modelo/documentos/briefing.md):

| Parte | O que vai nela |
|---|---|
| 1. Como funciona hoje | o trabalho sem o sistema (caderno, papel, planilha) |
| 2. O que o cliente contou | frases do cliente, entre aspas, sobre os problemas |
| 3. O que o cliente quer | uma lista de ações, cada uma começando com verbo |
| 4. Combinados com o cliente | regras que ele explicou: prazos, limites, o que pode e o que não pode |
| 5. Fora desta versão | ideias citadas que ficam para depois |
| 6. Dúvidas | perguntas que ainda faltam fazer |

## 3. Como conversar com o cliente

- Pergunte **como é feito hoje**, passo a passo. O problema aparece sozinho.
- Anote as **frases** do cliente do jeito que ele disse. Elas ajudam a lembrar o motivo de cada função.
- Separe o **problema** ("o bilhete cai") da **solução** ("guardar o livro no sistema").
- Pergunte pelos **números e limites**: quantos dias, até que horas, quantos itens.
- O que fica **fora** é tão importante quanto o que fica dentro: combine com o cliente e escreva.
- O que você não sabe vira **dúvida**, nunca um chute.

## 4. Exemplo: o briefing da Biblioteca

Leia o [briefing da Biblioteca](../documentos-biblioteca/briefing.md) e
repare:

- **Como funciona hoje:** caderno de empréstimos e bilhetes colados nos livros.
- **O que a bibliotecária contou:** cada frase é um problema ("os bilhetes caem", "preciso ler o caderno inteiro").
- **O que ela quer:** 11 ações; a mais importante para ela é **agendar** a retirada, guardando o exemplar.
- **Combinados:** prazo normal de 7 dias, nada de agendar para um dia que já passou, livro só com exemplar disponível.
- **Fora desta versão:** multa, limite de livros por aluno, aviso por e-mail, o aluno agendar sozinho.

Cada frase do briefing vai virar, na aula 11, um requisito ou uma regra.

## Prática

1. Copie o [`exercicio.md`](exercicio.md) para a sua pasta `meu-laboratorio`, com o nome `aula-10.md`.
2. Leia as anotações da conversa com a dona da cantina.
3. Organize as anotações nas partes do briefing.
4. Salve e guarde a pasta `meu-laboratorio` no fim da aula.

A cantina volta nas aulas 11 a 14: guarde o seu `aula-10.md`.

## Confira

- [ ] "Como funciona hoje" fala do jeito atual, sem o sistema.
- [ ] Cada item de "O que o cliente quer" começa com um verbo.
- [ ] Os combinados têm os números da conversa (horário, quantidade).
- [ ] O que a cliente deixou para depois está em "Fora desta versão".
- [ ] Há pelo menos duas dúvidas, escritas como perguntas.

Próxima aula: requisitos e casos de uso.
