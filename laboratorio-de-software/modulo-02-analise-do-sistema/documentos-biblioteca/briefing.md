# Briefing: Sistema de Agendamento para Biblioteca

> Documento da Biblioteca, usado como exemplo no Módulo 02. Todas as
> pessoas e dados são **fictícios**. O sistema descrito aqui é o que a
> [API da Biblioteca](../../api-biblioteca/) faz.

- **Cliente:** biblioteca da escola
- **Quem deu as informações:** Marta Ribeiro Lopes, bibliotecária
- **Quem fez a entrevista:** equipe da disciplina Laboratório de Software
- **Versão:** 1

## 1. Como funciona hoje

A biblioteca tem cerca de 15 títulos de livros técnicos e de literatura,
alguns com mais de um exemplar. Três funcionários trabalham no balcão: a
bibliotecária, um auxiliar de biblioteca e a coordenadora.

Os empréstimos são anotados num caderno: nome do aluno, livro, dia em que
levou e dia combinado para devolver. Quando o aluno devolve, a
bibliotecária risca a linha.

Muitos alunos pedem para **guardar** um livro e buscar depois, no
intervalo ou no dia seguinte. Hoje isso é um bilhete colado no livro.

## 2. O que a bibliotecária contou

> "O caderno não diz quantos exemplares ainda estão na estante. Às vezes eu
> prometo um livro para um aluno e ele já está com outro."
>
> "Os bilhetes de 'guardar para fulano' caem, e o livro acaba emprestado
> para outra pessoa."
>
> "Para saber quem está atrasado eu preciso ler o caderno inteiro, página
> por página."
>
> "Quando o aluno pede mais prazo, eu risco a data e escrevo outra. No fim,
> ninguém entende o que está escrito."
>
> "Qualquer um de nós três atende no balcão e precisa conseguir fazer
> tudo. O cargo de cada um não muda o que a pessoa pode fazer no sistema."

## 3. O que a biblioteca quer

1. Entrar no sistema com e-mail e senha; só os funcionários usam o sistema.
2. Ver, logo na entrada, os números da biblioteca: quantos livros e
   exemplares, quantos estão disponíveis, agendados, emprestados,
   atrasados e devolvidos.
3. Cadastrar e manter atualizados os **alunos**, os **livros**, as
   **editoras** e os **funcionários**.
4. Saber, para cada livro, quantos exemplares estão **disponíveis**.
5. **Agendar** a retirada: o aluno pede, o funcionário registra o livro e
   o dia em que o aluno vai buscar. O exemplar fica guardado para ele.
6. Registrar a **retirada** quando o aluno vem buscar o livro agendado.
7. **Emprestar na hora**, quando o aluno já está no balcão.
8. Registrar a **devolução**.
9. Mudar o prazo de devolução quando o aluno pede mais tempo.
10. Ver a lista de empréstimos, procurar por aluno ou por livro e ver só os
    **atrasados**.
11. Cancelar um agendamento quando o aluno desiste.

## 4. Combinados com a bibliotecária

- O prazo normal de devolução é de **7 dias** depois da retirada. O
  funcionário pode combinar outro dia com o aluno, desde que não seja antes
  de hoje.
- Um livro só pode ser agendado ou emprestado se tiver exemplar
  disponível. Exemplar agendado conta como ocupado.
- Ninguém agenda para um dia que já passou.
- Um aluno, um livro ou um funcionário que já aparece num empréstimo não
  pode ser apagado, para não perder o histórico. Uma editora que tem
  livros cadastrados também não.
- Um empréstimo devolvido não muda mais.
- Os dados dos exemplos e dos testes são **fictícios**.

## 5. Fora desta versão

A bibliotecária citou estas ideias, mas a equipe combinou com ela que
**não** entram nesta versão:

- multa por atraso;
- limite de livros por aluno;
- aviso por e-mail ou mensagem para o aluno;
- o próprio aluno agendar pelo celular (quem registra é sempre o funcionário);
- cancelar sozinho um agendamento que ninguém veio buscar.

## 6. Próximos passos

O [documento de requisitos](requisitos.md) transforma este briefing em
requisitos, regras e casos de uso, com as mensagens que o sistema mostra.
