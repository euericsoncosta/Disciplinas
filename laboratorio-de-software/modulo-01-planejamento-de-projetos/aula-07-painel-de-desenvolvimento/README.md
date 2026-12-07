# Aula 07 – Painel de desenvolvimento

**Módulo 01 · Planejamento de projetos** · Tipo: aula

## Objetivo

Montar e usar um painel Kanban para acompanhar as tarefas de um projeto.

## O que você vai editar nesta aula

| Arquivo | O que fazer |
|---|---|
| `meu-laboratorio/aula-07.md` | cópia do [`exercicio.md`](exercicio.md) desta pasta, com as partes 1 e 2 |
| `meu-laboratorio/painel-mural.md` | cópia do modelo [`painel.md`](../../_modelo/documentos/painel.md), para a parte 3 |

## 1. O painel

O **painel** (ou quadro Kanban) mostra todas as tarefas do projeto,
cada uma num **cartão**, separadas em colunas:

| Coluna | O que fica nela |
|---|---|
| **A fazer** | tarefas combinadas que ainda ninguém começou |
| **Fazendo** | tarefas que alguém está fazendo agora |
| **Feito** | tarefas terminadas **e testadas** |
| **Bloqueado** | tarefas paradas por causa de algum impedimento |

Toda aula de projeto começa olhando o painel (a conversa rápida da aula
04) e termina com o painel atualizado.

## 2. Um bom cartão

Um cartão bom diz **o que fazer**, **quem faz** e **quanto tempo** leva, e
cabe em **uma aula**:

| Cartão ruim | Por quê | Cartão bom |
|---|---|---|
| quadra | não diz o que fazer | Mostrar os horários livres do dia · Davi · 1 aula |
| fazer o sistema todo | grande demais | Confirmar a reserva de um horário · Bia · 1 aula |
| reservas | sem verbo e sem responsável | Cancelar uma reserva · Bia · 1 aula |

Comece o cartão com um **verbo**: mostrar, cadastrar, testar, corrigir.

## 3. Regras do painel

- **Limite do Fazendo:** no máximo um cartão por pessoa na coluna Fazendo. Terminou? Aí pega outro.
- **Pronto é pronto:** um cartão só vai para **Feito** quando foi **testado** e funciona do jeito combinado. Esse combinado se chama **definição de pronto**.
- **Bloqueado diz o motivo:** quem bloqueia escreve o que está impedindo, para a equipe ajudar.
- **Atualizado sempre:** um painel desatualizado engana a equipe.

## 4. O painel em Markdown

O modelo [`painel.md`](../../_modelo/documentos/painel.md) é um painel
escrito em Markdown. Cada cartão é uma linha com caixinha:

```text
## Fazendo

- [ ] Mostrar os horários livres do dia · Davi · 1 aula

## Feito

- [x] Desenhar as telas no papel · Bia · 1 aula
```

Para mover um cartão: recorte a linha (`Ctrl + X`) e cole na coluna nova
(`Ctrl + V`). Ao passar para **Feito**, troque `[ ]` por `[x]`.

## 5. Outras opções

O painel em Markdown é o padrão da disciplina, porque fica junto com os
documentos do projeto. Duas outras opções funcionam do mesmo jeito:

- **Quadro de papel:** uma cartolina com as colunas e um post-it para cada cartão.
- **GitHub Projects** (opcional): no GitHub, crie um projeto pelo menu **Projects → New project** e escolha o modelo **Board** **(conferir na tela)**. Cada coluna é uma lista de cartões; arraste o cartão para mudar de coluna.

## Prática

1. Copie o [`exercicio.md`](exercicio.md) para a sua pasta `meu-laboratorio`, com o nome `aula-07.md`, e faça as partes 1 e 2.
2. Para a parte 3, copie o modelo [`_modelo/documentos/painel.md`](../../_modelo/documentos/painel.md) para a `meu-laboratorio`, com o nome `painel-mural.md`, e preencha.
3. Salve e guarde a pasta `meu-laboratorio` no fim da aula.

## Confira

- [ ] Todo cartão começa com um verbo e tem responsável e estimativa.
- [ ] A coluna Fazendo respeita o limite.
- [ ] Só tem cartão com `[x]` na coluna Feito.

Próxima aula: atividade em equipe, o plano de projeto.
