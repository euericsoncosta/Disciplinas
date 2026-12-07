# Aula 08 – Atividade: plano de projeto

**Módulo 01 · Planejamento de projetos** · Tipo: atividade em equipe

Atividade sobre as aulas [02](../aula-02-metodologias-de-projeto/) a
[07](../aula-07-painel-de-desenvolvimento/). A correção é feita na
[aula 09](../aula-09-atividade-e-correcao/).

## O que você vai editar nesta aula

| Arquivo | O que fazer |
|---|---|
| `meu-laboratorio/plano-biblioteca.md` | cópia do modelo [`plano-de-projeto.md`](../../_modelo/documentos/plano-de-projeto.md), com o plano completo da equipe |

## A situação

A equipe vai planejar as **telas do Sistema de Agendamento para
Biblioteca**. A API e o banco já existem e estão prontos (aula 01). Falta
a parte que a bibliotecária vai usar.

A bibliotecária da escola (personagem fictícia) explicou o que precisa:

> "Hoje eu anoto os empréstimos num caderno. Quando um aluno pede um livro
> que está com outra pessoa, eu não sei quando ele volta. Também não sei
> quem está atrasado sem ler o caderno inteiro.
>
> Eu queria entrar no sistema com o meu e-mail e senha, e ver logo de cara
> quantos livros estão emprestados e quantos estão atrasados. Preciso
> cadastrar os alunos e os livros, e corrigir quando eu errar alguma coisa.
>
> O mais importante: registrar o empréstimo, e também deixar o aluno
> **agendar** para buscar o livro num dia. Quando ele vem buscar, eu marco
> a retirada; quando devolve, eu marco a devolução.
>
> Não preciso de nada para celular, e os alunos não vão entrar no sistema:
> só eu e as auxiliares."

**Prazo:** a equipe tem as **aulas 34 a 44** (11 aulas) para fazer as
telas. A aula 44 é para ajustes e testes finais.

O que a API já sabe fazer está no
[README da API](../../api-biblioteca/README.md): login, resumo para o
painel, cadastros (alunos, funcionários, editoras e livros) e empréstimos
(agendar, emprestar, retirada, devolução e atrasados).

## Enunciado

1. Copie o modelo [`_modelo/documentos/plano-de-projeto.md`](../../_modelo/documentos/plano-de-projeto.md) para a sua pasta `meu-laboratorio`, com o nome `plano-biblioteca.md`. Todas as pessoas da equipe fazem a cópia e escrevem o mesmo plano.
2. Preencham as **9 partes** do plano. Troquem cada texto entre parênteses e apaguem as linhas de aviso do começo.
3. Usem a equipe e os papéis da [aula 04](../aula-04-trabalho-em-equipe/).
4. Guardem o arquivo: ele é usado de novo na aula 09.

## O que precisa estar no plano

| Parte | Precisa ter |
|---|---|
| 1. Problema | os problemas que a bibliotecária contou, com as palavras da equipe |
| 2. Objetivo | uma frase que começa com verbo |
| 3. Quem vai usar | os tipos de usuário que a bibliotecária citou |
| 4. Escopo | listas **dentro** e **fora**, coerentes com a fala dela |
| 5. Entregas | pelo menos **duas** entregas, cada uma com o que dá para mostrar funcionando e a aula |
| 6. Equipe e papéis | todas as pessoas da equipe, com papel e responsabilidade |
| 7. Cronograma | as aulas 34 a 44, cada linha com tarefa, responsável e estimativa |
| 8. Riscos | pelo menos **três** riscos, cada um com chance e plano |
| 9. Ferramentas e comunicação | onde fica o painel e como a equipe conversa |

## Dicas

- Releiam a fala da bibliotecária e sublinhem cada coisa que ela pede. Cada uma vira um item do escopo.
- Ela disse com todas as letras algumas coisas que **não** quer. Isso vai para o escopo **fora**.
- Usem as prioridades da [aula 03](../aula-03-gestao-do-tempo/): o que é **Tem que ter** entra no cronograma primeiro.
- O cronograma tem que caber nas 11 aulas e deixar a aula 44 para testes.
