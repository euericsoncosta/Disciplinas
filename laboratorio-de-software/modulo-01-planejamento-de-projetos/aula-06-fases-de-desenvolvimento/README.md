# Aula 06 – Fases do desenvolvimento

**Módulo 01 · Planejamento de projetos** · Tipo: aula

## Objetivo

Conhecer as fases do desenvolvimento de um sistema, o que cada uma produz
e em que módulo da disciplina cada uma aparece.

## O que você vai editar nesta aula

| Arquivo | O que fazer |
|---|---|
| `meu-laboratorio/aula-06.md` | cópia do [`exercicio.md`](exercicio.md) desta pasta, com as suas respostas |

## 1. As fases

Todo sistema passa por estas fases, em qualquer metodologia. O que muda é
se elas acontecem uma vez só (cascata) ou em ciclos curtos (ágil).

| Fase | Pergunta | O que ela produz |
|---|---|---|
| **Levantamento de requisitos** | O que o cliente precisa? | briefing e lista de requisitos |
| **Análise** | Como funciona o problema? | casos de uso, modelo conceitual |
| **Projeto** | Como o sistema vai ser montado? | modelo lógico, dicionário de dados, esboço das telas |
| **Codificação** | Como fazer funcionar? | banco, API e telas |
| **Testes** | Funciona do jeito combinado? | tabela de testes preenchida, erros corrigidos |
| **Implantação** | Como as pessoas passam a usar? | sistema instalado ou publicado, instruções de uso |
| **Manutenção** | O que precisa mudar depois? | correções e melhorias |

## 2. As fases na disciplina

| Fase | Onde aparece na disciplina |
|---|---|
| Levantamento de requisitos | módulo 02 (aulas 10 e 11) |
| Análise | módulo 02 (aulas 11 e 12) |
| Projeto | módulo 02 (aulas 13 e 14) |
| Codificação | módulo 02 (banco e API, prontos) e módulos 03 a 06 (telas) |
| Testes | módulos 05 e 06 (tabelas de teste) |
| Implantação | módulo 07 (projeto no repositório e apresentação) |
| Manutenção | depois da disciplina |

## 3. Por que a ordem importa

Quanto mais tarde um erro é descoberto, mais caro fica corrigir.

| O erro é descoberto... | O que precisa ser refeito |
|---|---|
| no levantamento | uma frase no briefing |
| na análise | o requisito e o modelo |
| na codificação | o modelo, o banco e as telas que já usavam aquilo |
| depois da entrega | tudo isso, e ainda os dados que os usuários já cadastraram |

Por isso, no módulo 02, vamos gastar tempo **entendendo** o sistema da
biblioteca antes de escrever qualquer tela.

## 4. Exemplo: agenda da quadra

| Tarefa | Fase |
|---|---|
| Conversar com a coordenação sobre como as reservas são feitas hoje | levantamento de requisitos |
| Desenhar as telas de reserva no papel | projeto |
| Fazer a tela que mostra os horários do dia | codificação |
| Tentar reservar um horário que já está ocupado, para ver se o sistema impede | testes |
| Ensinar os representantes de turma a usar o sistema | implantação |
| Acrescentar a reserva do auditório, seis meses depois | manutenção |

## Prática

1. Copie o [`exercicio.md`](exercicio.md) para a sua pasta `meu-laboratorio`, com o nome `aula-06.md`.
2. Responda embaixo de cada questão.
3. Salve e guarde a pasta `meu-laboratorio` no fim da aula.

## Confira

- [ ] Toda tarefa da questão 1 tem uma fase.
- [ ] A ordem da questão 2 começa no levantamento e termina na manutenção.

Próxima aula: painel de desenvolvimento.
