# Guia da aula 54: Diário de Notas

**Os casos de fronteira que a equipe precisa mostrar funcionando.** Cada passo abaixo foi **executado de verdade contra a API** (`diario-de-notas`, porta 3005) pelo professor, com o banco recriado no começo de cada caso (`npm run banco`). Use as **mesmas** ações na tela, com os valores indicados, e compare com o que a API devolve.

Como ler a tabela: **Na API** é o que a tela envia; **Resposta** é o código HTTP e o trecho que importa. Onde aparece `DATA`, use **uma data a partir de hoje** (por exemplo daqui a um mês, no formato `AAAA-MM-DD`). Os números (`id`) são os do banco recém-criado; **`ID`** é o `id` que a API devolveu no passo que criou o registro.

## O que a API aceita como nota

**Regra:** Nota: número, vírgula só na tela · **Itens do contrato:** N8, N9

**O que a tela deve mostrar:** A tela troca a vírgula por ponto **antes** de enviar e manda **número**. «abc» nem é enviado: a tela mostra a mensagem dela. Fora de 0 a 10 ou com 2 casas, mostra a mensagem da API.

| # | Na API | Resposta | O que está sendo testado |
|:---:|---|---|---|
| 1 | `POST /api/notas`<br>`{"aluno_id": 5, "avaliacao_id": 4, "valor": "7,5"}` | 400 «entre 0 e 10» | texto com vírgula **direto** na API: recusado (quem troca a vírgula é a tela) |
| 2 | `POST /api/notas`<br>`{"aluno_id": 5, "avaliacao_id": 4, "valor": "abc"}` | 400 «entre 0 e 10» | texto que não é número |
| 3 | `POST /api/notas`<br>`{"aluno_id": 5, "avaliacao_id": 4, "valor": 11}` | 400 «entre 0 e 10» | acima de 10 |
| 4 | `POST /api/notas`<br>`{"aluno_id": 5, "avaliacao_id": 4, "valor": -0.1}` | 400 «entre 0 e 10» | abaixo de 0 |
| 5 | `POST /api/notas`<br>`{"aluno_id": 5, "avaliacao_id": 4, "valor": 7.25}` | 400 «entre 0 e 10» | duas casas decimais: nada é arredondado em silêncio |
| 6 | `POST /api/notas`<br>`{"aluno_id": 5, "avaliacao_id": 4, "valor": 7.5}` | 201 | 7.5 como **número** |
| 7 | `POST /api/notas`<br>`{"aluno_id": 5, "avaliacao_id": 5, "valor": 10}` | 201 | 10 (limite de cima) |
| 8 | `POST /api/notas`<br>`{"aluno_id": 5, "avaliacao_id": 1, "valor": 0}` | 201 | 0 (limite de baixo) é uma nota, não «vazio» |
| 9 | `POST /api/notas`<br>`{}` | 400 «obrigat» | formulário vazio: uma mensagem por campo em `detalhes` |

## Lançar de novo a mesma nota

**Regra:** Uma nota por aluno e avaliação · **Itens do contrato:** N10

**O que a tela deve mostrar:** A mensagem da API, com o nome do aluno e da avaliação, aparece no formulário, que continua aberto.

| # | Na API | Resposta | O que está sendo testado |
|:---:|---|---|---|
| 1 | `POST /api/notas`<br>`{"aluno_id": 1, "avaliacao_id": 1, "valor": 5}` | 409 «já tem nota» | a Alice já tem nota na Prova 1 |
| 2 | `POST /api/notas`<br>`{"aluno_id": 5, "avaliacao_id": 1, "valor": 5}` | 201 | outro aluno na mesma avaliação passa |
| 3 | `PUT /api/notas/ID`<br>`{"valor": 6}` | 200 | alterar a nota que já existe é o caminho certo |

## 6,9 e 7,0: o arredondamento muda a faixa

**Regra:** Faixas da situação · **Itens do contrato:** N20

**O que a tela deve mostrar:** A «Média» aparece com **vírgula e uma casa** (6,9 vira «6,9»), «-» quando for nula; a «Situação» aparece por extenso.

| # | Na API | Resposta | O que está sendo testado |
|:---:|---|---|---|
| 1 | `POST /api/notas`<br>`{"aluno_id": 5, "avaliacao_id": 4, "valor": 6.9}` | 201 | - |
| 2 | `POST /api/notas`<br>`{"aluno_id": 5, "avaliacao_id": 5, "valor": 7}` | 201 | Português tem 2 avaliações de peso 50 e 50: média exata 6,95 |
| 3 | `GET /api/alunos/5/boletim` | 200 `"media":7` | 6,95 arredonda **para cima** (7,0): **aprovado**, mesmo as duas notas sendo 6,9 e 7,0 |

## 6,9 e 6,9: recuperação

**Regra:** Faixas da situação · **Itens do contrato:** N20

**O que a tela deve mostrar:** A «Situação» aparece «Recuperação».

| # | Na API | Resposta | O que está sendo testado |
|:---:|---|---|---|
| 1 | `POST /api/notas`<br>`{"aluno_id": 5, "avaliacao_id": 4, "valor": 6.9}` | 201 | - |
| 2 | `POST /api/notas`<br>`{"aluno_id": 5, "avaliacao_id": 5, "valor": 6.9}` | 201 | - |
| 3 | `GET /api/alunos/5/boletim` | 200 `"situacao":"recuperacao"` | - |

## 4,9: reprovado; 5,0: recuperação

**Regra:** Faixas da situação · **Itens do contrato:** N20

**O que a tela deve mostrar:** A «Situação» muda de «Reprovado» para «Recuperação» exatamente em 5,0.

| # | Na API | Resposta | O que está sendo testado |
|:---:|---|---|---|
| 1 | `POST /api/notas`<br>`{"aluno_id": 5, "avaliacao_id": 4, "valor": 4.9}` | 201 | - |
| 2 | `POST /api/notas`<br>`{"aluno_id": 5, "avaliacao_id": 5, "valor": 4.9}` | 201 | - |
| 3 | `GET /api/alunos/5/boletim` | 200 `"situacao":"reprovado"` | 4,9 e 4,9: média 4,9 |
| 4 | `PUT /api/notas/ID`<br>`{"valor": 5}` | 200 | - |
| 5 | `PUT /api/notas/ID`<br>`{"valor": 5}` | 200 | - |
| 6 | `GET /api/alunos/5/boletim` | 200 `"situacao":"recuperacao"` | 5,0 e 5,0: média 5,0, o limite de baixo da recuperação |

## Disciplina com avaliação ainda sem nota

**Regra:** Faltam notas · **Itens do contrato:** N20

**O que a tela deve mostrar:** A «Situação» mostra «Em andamento» e a «Média» mostra «-» (nada de média parcial).

| # | Na API | Resposta | O que está sendo testado |
|:---:|---|---|---|
| 1 | `GET /api/alunos/2/boletim` | 200 «em_andamento» | o Bernardo não tem nota no Trabalho de Matemática |

## Disciplina com os pesos incompletos

**Regra:** Pesos somam 100 · **Itens do contrato:** N20

**O que a tela deve mostrar:** A «Situação» mostra «Pesos incompletos» e a «Média» mostra «-».

| # | Na API | Resposta | O que está sendo testado |
|:---:|---|---|---|
| 1 | `GET /api/alunos/1/boletim` | 200 «pesos_incompletos» | Banco de Dados soma 70 (40 + 30): falta uma avaliação |
| 2 | `POST /api/avaliacoes`<br>`{"disciplina_id": 4, "nome": "Prova final", "peso": 30}` | 201 | completa os 100 |
| 3 | `POST /api/avaliacoes`<br>`{"disciplina_id": 4, "nome": "Extra", "peso": 1}` | 409 «não pode passar de 100» | passar de 100: recusado (409) |

## Como mostrar ao professor

1. Recrie o banco (`npm run banco`) antes de começar cada caso, para os `id` baterem com a tabela.
2. Para cada caso, faça **na tela** as ações da coluna «Na API» e mostre que a tela **exibe a mensagem da API** (e não uma mensagem inventada).
3. Mostre também o caso **contrário** de cada recusa (o limite que **passa**): ele prova que a regra não está barrando demais.
4. Anote na `docs/tabela-de-testes.md` a ação **com os valores** e o resultado obtido.

**Atenção:** a **tela não calcula a regra**: ela chama a API e mostra o que veio. Se a IA escreveu uma regra no front-end (um `if` de capacidade, de limite, de fila), **apague**: o que vale é o que a API responde.
