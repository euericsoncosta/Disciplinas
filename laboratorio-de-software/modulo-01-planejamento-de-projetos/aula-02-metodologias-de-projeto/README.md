# Aula 02 – Metodologias de projeto

**Módulo 01 · Planejamento de projetos** · Tipo: aula

## Objetivo

Saber o que é um projeto e comparar três jeitos de organizar o trabalho:
cascata, Scrum e Kanban.

## O que você vai editar nesta aula

| Arquivo | O que fazer |
|---|---|
| `meu-laboratorio/aula-02.md` | cópia do [`exercicio.md`](exercicio.md) desta pasta, com as suas respostas |

## 1. O que é um projeto

Um **projeto** é um trabalho com **começo e fim**, feito para entregar algo
**novo**. Uma **rotina** se repete sempre do mesmo jeito.

| | Projeto | Rotina |
|---|---|---|
| Tem data para acabar? | sim | não |
| O resultado é novo? | sim | não, é sempre igual |
| Exemplo | criar o site da feira de profissões | fazer a chamada todo dia |

Uma **metodologia** é um combinado sobre **como** a equipe trabalha: em que
ordem as coisas são feitas, quem faz o quê e quando o trabalho é revisado.

## 2. Cascata

Na cascata, as fases acontecem **uma depois da outra**, sem voltar:

```text
requisitos → análise → projeto → codificação → testes → entrega
```

- **Bom quando** o cliente sabe exatamente o que quer e isso não muda.
- **Problema:** o cliente só vê o sistema no final. Se algo foi entendido errado, o erro aparece tarde, e corrigir custa caro.

## 3. Métodos ágeis

Os métodos ágeis entregam o sistema **em partes pequenas**, de tempos em
tempos. A cada entrega, o cliente vê, comenta, e a equipe ajusta o rumo.

### Scrum

O trabalho é dividido em **sprints**: ciclos curtos e de tamanho fixo
(por exemplo, duas semanas). No fim de cada sprint, existe uma parte do
sistema funcionando.

| Papéis | Quem é |
|---|---|
| **Dono do produto** (Product Owner) | fala pelo cliente e decide o que é mais importante |
| **Scrum Master** | ajuda a equipe a seguir o combinado e tira os obstáculos do caminho |
| **Desenvolvedores** | fazem o trabalho: analisam, programam, testam |

| Eventos | O que acontece |
|---|---|
| Planejamento da sprint | escolher o que vai ser feito nesta sprint |
| Reunião diária | 15 minutos: o que fiz, o que vou fazer, o que está me impedindo |
| Revisão da sprint | mostrar ao cliente o que ficou pronto |
| Retrospectiva | conversar sobre **como** a equipe trabalhou e o que melhorar |

A lista de tudo o que o sistema precisa ter se chama **backlog do
produto**. O que foi escolhido para a sprint é o **backlog da sprint**.

### Kanban

O Kanban organiza o trabalho num **quadro com colunas**. Cada tarefa é um
cartão que anda da esquerda para a direita:

```text
A fazer → Fazendo → Feito
```

- Não tem sprint: o trabalho flui o tempo todo.
- Cada coluna pode ter um **limite**: por exemplo, no máximo 3 cartões em "Fazendo". Assim ninguém começa tudo e termina nada.
- O quadro mostra, num olhar, como está o projeto.

### Comparando

| | Cascata | Scrum | Kanban |
|---|---|---|---|
| Entregas | uma, no final | uma a cada sprint | contínuas |
| Mudança no meio | difícil | entra na próxima sprint | entra quando surgir |
| Organização | fases em sequência | papéis, eventos e sprints | quadro com colunas e limites |

## 4. Como vamos trabalhar nesta disciplina

Vamos misturar as ideias:

- As **fases** existem e têm ordem: primeiro entender e analisar (módulos 01 e 02), depois construir (módulos 03 a 06).
- O projeto das equipes (módulo 06) terá **três entregas parciais**, como sprints.
- Cada equipe terá um **painel Kanban** (aula 07) para acompanhar as tarefas.

## 5. Escrevendo em Markdown

Os exercícios desta disciplina são arquivos `.md`, escritos em
**Markdown**: texto comum com alguns sinais para formatar.

| Você escreve | Vira |
|---|---|
| `# Título` | um título grande |
| `## Subtítulo` | um título menor |
| `**palavra**` | **palavra** em negrito |
| `- item` | um item de lista |
| `- [ ] tarefa` | uma caixinha de marcar, vazia |
| `- [x] tarefa` | uma caixinha marcada |
| <code>&#124; A &#124; B &#124;</code> | uma linha de tabela |

Para ver como fica, abra o arquivo no VS Code e aperte `Ctrl + Shift + V`
**(conferir na tela)**.

Numa tabela, cada linha começa e termina com `|`, e a segunda linha
separa o cabeçalho:

```text
| Situação | Resposta |
|---|---|
| fazer a chamada | rotina |
```

## Prática

1. Copie o arquivo [`exercicio.md`](exercicio.md) desta pasta para a sua pasta `meu-laboratorio`, com o nome `aula-02.md`.
2. Abra a **sua cópia** no VS Code e responda **embaixo de cada questão**, no lugar indicado.
3. Use a pré-visualização (`Ctrl + Shift + V`) para conferir se as tabelas aparecem certas.
4. Salve (`Ctrl + S`) e guarde a pasta `meu-laboratorio` no fim da aula.

## Confira

- [ ] As 5 questões estão respondidas.
- [ ] As tabelas aparecem como tabela na pré-visualização.
- [ ] Na questão 4, a resposta diz **qual** metodologia e **por quê**.

Próxima aula: gestão do tempo.
