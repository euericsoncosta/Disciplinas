# Cobertura do contrato-base pelas aulas 49 a 56

Gerada de `verificador07/apis/<api>.base.json` e dos itens de regra de negócio. **Cada item do contrato-base de cada API tem uma aula principal**: nenhum item sobra, nenhum aparece em duas. As aulas 52 (entrega 2), 55 (testes) e 56 (entrega 3) **conferem** itens, não criam itens novos.

| Aula | O que cobre |
|:---:|---|
| 49 | login e sessão (itens L e S) |
| 50 | layout e painel (Y1 a Y4, P1 a P5) e a **listagem** da tela principal (os cinco primeiros itens dela) |
| 51 | cadastro, edição e exclusão **básicos** da tela principal |
| 52 | **Entrega parcial 2**: confere as aulas 49 a 51 |
| 53 | as **ações** de mudança de estado, o que falta da **tela principal** e o início dos **extras** |
| 54 | as **regras de negócio** na tela (os casos de fronteira) |
| 55 | testes, mensagens e ajustes: revisão de **todos** os itens |
| 56 | **Entrega parcial 3**: confere todos os itens |

## Reserva de Laboratórios

| Aula | Itens | Quantos |
|:---:|---|:---:|
| 49 | L1 a L5, L8, L9, S1 a S7 | 14 |
| 50 | P1 a P5, R1 a R5, Y1 a Y4 | 14 |
| 51 | R6 a R9, R13 a R18, R21 | 11 |
| 53 | R19, R20 | 2 |
| 54 | R10 a R12, R22 | 4 |
| **Total** | | **45** |

## Estágios

| Aula | Itens | Quantos |
|:---:|---|:---:|
| 49 | L1 a L5, L8, L9, S1 a S7 | 14 |
| 50 | E1 a E5, P1 a P5, Y1 a Y4 | 14 |
| 51 | E6 a E8, E12 a E15, E20 | 8 |
| 53 | E16, E18, E19 | 3 |
| 54 | E9 a E11, E17, E21 | 5 |
| **Total** | | **44** |

## Chamados de Suporte

| Aula | Itens | Quantos |
|:---:|---|:---:|
| 49 | L1 a L5, L8, L9, S1 a S7 | 14 |
| 50 | C1 a C5, P1 a P5, Y1 a Y4 | 14 |
| 51 | C6 a C12, C19, C20 | 9 |
| 53 | C14, C15, C17, C22 | 4 |
| 54 | C13, C16, C18, C21 | 4 |
| **Total** | | **45** |

## Eventos Escolares

| Aula | Itens | Quantos |
|:---:|---|:---:|
| 49 | L1 a L5, L8, L9, S1 a S7 | 14 |
| 50 | P1 a P5, V1 a V5, Y1 a Y4 | 14 |
| 51 | V6 a V8, V10, V12 a V14, V20, V21 | 9 |
| 53 | V15 a V17 | 3 |
| 54 | V9, V11, V18, V19, V22 | 5 |
| **Total** | | **45** |

## Diário de Notas

| Aula | Itens | Quantos |
|:---:|---|:---:|
| 49 | L1 a L5, L8, L9, S1 a S7 | 14 |
| 50 | N1 a N5, P1 a P5, Y1 a Y4 | 14 |
| 51 | N6, N7, N11 a N18 | 10 |
| 53 | N19 | 1 |
| 54 | N8 a N10, N20 | 4 |
| **Total** | | **43** |

## Conferência

O teste `testa_cobertura07.py` (do professor) refaz esta tabela a partir das fontes e compara: se um item novo entrar no contrato-base sem aula, ou uma aula citar um item que não existe, ele acusa.
