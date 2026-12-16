# Aula 48: Tabela de testes e primeira entrega parcial

**Módulo 07 · Projeto das equipes** · Tipo: aula

## Objetivo

Montar a **tabela de testes** do projeto (os itens do contrato-base, que vêm do material, e os **extras**, que a equipe escreve) e fazer a **primeira entrega parcial**: o professor aprova **os requisitos e a tabela de testes**.

## 1. A tabela de testes

Copie a tabela da **sua** API de [`modelos`](../modelos/) para `docs/tabela-de-testes.md`:

| API | Arquivo |
|---|---|
| Reserva de Laboratórios | [`tabela-de-testes-reserva-de-laboratorios.md`](../modelos/tabela-de-testes-reserva-de-laboratorios.md) |
| Estágios | [`tabela-de-testes-estagios.md`](../modelos/tabela-de-testes-estagios.md) |
| Chamados de Suporte | [`tabela-de-testes-chamados.md`](../modelos/tabela-de-testes-chamados.md) |
| Eventos Escolares | [`tabela-de-testes-eventos.md`](../modelos/tabela-de-testes-eventos.md) |
| Diário de Notas | [`tabela-de-testes-diario-de-notas.md`](../modelos/tabela-de-testes-diario-de-notas.md) |

**A coluna «O que o contrato exige» é o resultado esperado e não muda.** A equipe preenche a coluna **«Ação»**, **antes de rodar**: o passo a passo na tela, com os valores. Lembre da [aula 32](../../modulo-05-trabalhando-com-ia/aula-32-ler-testar-corrigir/README.md).

### Casos de borda (para toda tela)

| Caso | Exemplo |
|---|---|
| campo vazio | «Salvar» com tudo em branco |
| valor no limite e nos vizinhos | o máximo de caracteres, um a mais e um a menos |
| texto no lugar de número | `abc` em campo numérico |
| API desligada | pare a API e atualize a tela |
| API pausada | `Ctrl + Z` na API: o «Carregando...» aparece e não some |
| a regra de negócio nos dois lados | o limite aceito e o primeiro valor recusado |

## 2. Os extras

Se a equipe prometeu extras (**no máximo 2**, e só os declarados aqui contam), preencha, **no fim da tabela**, uma linha por extra: **ação** e **resultado esperado** (escritos **por vocês**, antes de rodar). Cada extra tem de estar descrito em `docs/extras.md`, com **como o professor confere**. **O que não está lá, não conta.**

## 3. A primeira entrega parcial

O professor aprova **requisitos** e **tabela de testes**. A entrega é o **repositório da equipe** com:

| Item | Onde |
|---|---|
| Quem e quais papéis | `EQUIPE.md` e `docs/papeis-e-rodizio.md` |
| Plano e painel | `docs/plano-de-projeto.md`, `docs/painel.md` |
| Requisitos | `docs/requisitos.md` |
| Dicionário de dados | `docs/dicionario-de-dados.md` |
| Regras do projeto e contratos | `docs/REGRAS-DO-PROJETO.md`, `docs/contratos-de-tela/` |
| Extras (se houver) | `docs/extras.md` |
| Tabela de testes | `docs/tabela-de-testes.md` (a coluna «Ação» preenchida em **todos** os itens) |
| Registro de pedidos | um arquivo por integrante: `docs/registro-de-pedidos-NOME.md` |
| Commits | **todos** os integrantes aparecem no histórico |

### Autoavaliação antes de entregar

- [ ] Cada requisito dá para **testar**?
- [ ] Cada item do contrato-base tem uma **ação** escrita?
- [ ] A tabela tem **casos de borda**, e não só o caso feliz?
- [ ] O dicionário **bate com o `DESCRIBE`**?
- [ ] Cada extra diz **como o professor confere**?
- [ ] Todos fizeram commit e **o registro de pedidos de cada um** está em dia?
- [ ] Nenhum token, senha ou `.env` foi enviado ao repositório?

### O que o professor devolve

**Aprovado** ou **ajustar**, com a lista do que ajustar. Ajustes devem sair **em até uma aula**. O código só começa na aula 49, depois da aprovação.

## 4. Fim da rodada: girar os papéis

A **Coordenação** atualiza o quadro do rodízio (`docs/papeis-e-rodizio.md`): na próxima rodada, cada pessoa assume **outro papel**. Quem tinha o papel de **Código com a IA** passa a ter **Revisão e defesa**, por exemplo.

## 5. IA nesta aula

A IA pode ajudar a **sugerir ações e casos de borda**. A equipe confere cada ação contra o contrato e responde pela tabela. Registre os pedidos.

## Entrega da aula

Tudo da tabela da seção 3, **commit de cada integrante** e o aviso ao professor de que a equipe está pronta para a conferência.

## Erros comuns

| O que aparece | Quase sempre |
|---|---|
| ação «testar o login» | genérica demais: escreva e-mail, senha e o que deve aparecer |
| nenhum caso de borda | a tabela só tem o caso feliz: acrescente vazio, limite e API desligada |
| extra sem «como conferir» | o professor não consegue conferir: ele **não conta** |
| mais de 2 extras declarados | só **2** contam; a equipe escolhe quais, **por escrito**, antes de entregar |
| só um integrante com commit | os outros não enviaram: veja a [Convivência](../CONVIVENCIA-NO-REPOSITORIO.md) |

## Onde isso aparece no projeto

A tabela de testes é o **roteiro de teste** das aulas 49 a 56 e a base da conferência final. O professor também usa um **verificador** que confere os itens do contrato-base na tela, e a defesa oral sorteia um desses itens.
