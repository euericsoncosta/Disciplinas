# Aula 47: Requisitos e regras do projeto da equipe

**Módulo 07 · Projeto das equipes** · Tipo: aula

## Objetivo

Ler o **contrato-base** da API escolhida, escrever os **requisitos** do projeto em linguagem comum, montar o **dicionário de dados** consultando o banco e preparar o **REGRAS-DO-PROJETO** da equipe, para colar na conversa com a IA.

## 1. Ler o contrato-base da sua API

Abra, na pasta da sua API (`../apis/NOME-DA-API/contrato-base/`), o [`README.md`](../apis/estagios/contrato-base/README.md) (exemplo: Estágios) e os arquivos de `contratos-de-tela/`. O contrato-base é o que **todo** projeto dessa API precisa entregar. Leia os três arquivos e, **em voz alta, em equipe**, responda: o que a pessoa que usa o sistema faz em cada tela?

## 2. Requisitos da equipe (linguagem comum)

Copie [`_modelo/documentos/requisitos.md`](../../_modelo/documentos/requisitos.md) para `docs/requisitos.md`. Lembre da [aula 11](../../modulo-02-analise-do-sistema/aula-11-requisitos-casos-de-uso/README.md).

- **Quem usa:** o funcionário da escola que entra com e-mail e senha (o login de exemplo da API).
- **De 6 a 10 requisitos funcionais**, escritos **com as palavras da equipe** (não copie o contrato): cada um diz **o que o sistema faz** e **para quê**.
- **De 2 a 3 requisitos não funcionais** (por exemplo: mensagens claras, dados que não somem ao recarregar, o token não fica guardado para sempre).
- **2 casos de uso** da tela principal, com os passos do funcionário.
- Um requisito **bom** é **conferível**: dá para escrever um teste para ele.

## 3. O dicionário de dados, consultando o banco

O banco da sua API tem o nome que está na [tabela do README do módulo](../README.md) (por exemplo `escola_estagios`). Abra o MariaDB (como na [aula 15](../../modulo-02-analise-do-sistema/aula-15-banco-e-api-rodando/README.md)):

```bash
mariadb -u biblioteca -p escola_estagios
```

Digite a senha do banco (a mesma do `.env` da API). No prompt do MariaDB, para cada tabela do recurso principal e as que ele referencia:

```sql
SHOW TABLES;
DESCRIBE alunos;
EXIT;
```

Copie [`_modelo/documentos/dicionario-de-dados.md`](../../_modelo/documentos/dicionario-de-dados.md) para `docs/dicionario-de-dados.md` e preencha **a partir do que o `DESCRIBE` mostrou** (o `EXIT;` sai do MariaDB), não do que a IA diz: **tabela, coluna, tipo, obrigatória?, único?, chave estrangeira e o que significa**. Lembre da [aula 14](../../modulo-02-analise-do-sistema/aula-14-dicionario-de-dados/README.md).

## 4. REGRAS-DO-PROJETO da equipe

O que a IA recebe no início de cada conversa. Na pasta `docs/` do repositório da equipe:

1. Copie o `contrato-base/REGRAS-DO-PROJETO.md` da sua API para `docs/REGRAS-DO-PROJETO.md`. **São as regras gerais**; não mude as regras de tecnologias, de proibições e de CSS.
2. Copie a pasta `contratos-de-tela/` da sua API para `docs/contratos-de-tela/`. **Um arquivo por tela.**
3. Se a equipe quer **extras**, escreva `docs/extras.md` com o [modelo de extras](../modelos/extras-da-equipe.md): um bloco por extra, com **como o professor confere**. **Teto: 2 extras.** Só os 2 declarados na primeira entrega (aula 48) são conferidos e contam; fazer mais é permitido, mas não vale nota. **O contrato-base vem antes de qualquer extra.**

Na conversa com a IA, cole **as regras gerais**, depois **o contrato da tela em que você está** e, se for um extra, **o bloco do extra**. Nunca todos de uma vez: o Gemini aceita menos texto do que parece **(conferir no laboratório)**.

## 5. IA nesta aula

A IA pode ajudar a **redigir** requisitos e **sugerir** casos de teste. A equipe responde pelo que entrega: confira cada requisito contra o contrato e cada coluna do dicionário contra o `DESCRIBE`. Cada pedido vai para o registro de pedidos. **Nunca** cole a senha do banco nem o `.env`.

## Entrega da aula

- `docs/requisitos.md`, `docs/dicionario-de-dados.md`, `docs/REGRAS-DO-PROJETO.md` e `docs/contratos-de-tela/`, e `docs/extras.md` se houver extras.
- Papel **Requisitos e testes** na frente; **Revisão e defesa** confere o dicionário contra o `DESCRIBE`.
- **Um commit de cada integrante**.

## Erros comuns

| O que aparece | Quase sempre |
|---|---|
| `ERROR 1146 (42S02): Table '...' doesn't exist` | nome da tabela errado (confira com `SHOW TABLES;`) |
| `ERROR 1049 (42000): Unknown database` | o banco da API ainda não foi criado: `npm run banco` na pasta da API |
| requisito «o sistema é bonito» | não dá para testar: reescreva com o que a pessoa vê |
| dicionário com coluna que o `DESCRIBE` não mostra | a IA inventou: confira de novo |

## Onde isso aparece no projeto

Os requisitos viram a **tabela de testes** (aula 48), o **REGRAS-DO-PROJETO** é colado em toda conversa com a IA (aulas 49 a 56) e o dicionário é consultado na defesa oral.
