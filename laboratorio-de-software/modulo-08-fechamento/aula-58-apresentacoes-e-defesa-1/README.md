# Aula 58: Apresentações e defesa oral, parte 1

**Módulo 08 · Fechamento** · Tipo: projeto

## Objetivo

Apresentar o projeto da equipe, **todos falando**, com demonstração ao vivo, e assistir às apresentações dos colegas. Parte das **defesas orais individuais** acontece nas horas livres.

## Como será a aula

- Cada equipe apresenta por **6 minutos** (mais 1 de troca). A ordem sai de um **sorteio** feito pelo professor.
- **Todos** os integrantes falam (regra abaixo).
- Quem não está apresentando **assiste** e preenche a [ficha de feedback aos colegas](../modelos/ficha-de-feedback-aos-colegas.md).
- Nas horas livres, o professor chama **um aluno de cada vez** para a defesa oral individual, conforme a **agenda publicada**.

## O roteiro da apresentação (6 minutos)

O roteiro completo está em [`modelos/roteiro-da-apresentacao.md`](../modelos/roteiro-da-apresentacao.md). Em resumo:

| Tempo | O que mostrar |
|---|---|
| 0:00 a 0:30 | quem somos, qual API e o que o sistema faz |
| 0:30 a 3:30 | **demonstração ao vivo**: login, painel, listagem, cadastro, uma ação e **uma regra de negócio** com um caso de fronteira |
| 3:30 a 4:30 | um dos **2 extras** funcionando |
| 4:30 a 5:30 | **como usamos a IA**: um pedido que deu certo, um que deu errado e como corrigimos |
| 5:30 a 6:00 | o que faríamos diferente |

### A regra: todos falam

**Cada integrante** fala, pelo menos, **45 segundos** de verdade (não vale só ler o que está no slide ou no README). Combinem **quem fala o quê** antes, e **troquem quem opera o teclado** a cada etapa da demonstração. Quem não falar na apresentação responde a **uma pergunta rápida** do professor no fim.

### Se algo der errado ao vivo

- **API ou banco desligados:** ligue (`npm start` na pasta da API) e **continue**. Se não voltar em 1 minuto, mostre as **capturas** de `docs/capturas/` e explique o que cada uma prova.
- **Erro na tela:** mostre a mensagem, diga o que esperava e o que aconteceu. Isso conta como **explicar o problema**, não é falha de apresentação.
- Ensaie **uma vez** antes de a sua vez, cronometrando.

## O quadro de tempo

As apresentações usam **7 minutos por equipe** (6 de fala e 1 de troca). As aulas 58 e 59 têm, juntas, **100 minutos** (duas aulas de 50 **(conferir no laboratório)**: a duração real da aula).

| Equipes | Tempo das apresentações (6 min + 1 de troca) | Cabe em duas aulas de 50 min? | O que fazer se não couber |
|:---:|:---:|:---:|---|
| 5 | 5 × 7 = 35 min | sim | sobra tempo para as defesas individuais |
| 6 | 6 × 7 = 42 min | sim | sobra tempo para as defesas individuais |
| 8 | 8 × 7 = 56 min | sim | sobra tempo para as defesas individuais |
| 9 | 9 × 7 = 63 min | sim | cabe, com pouco tempo para o resto: as defesas individuais ficam nas aulas 55 a 57 e 60 |
| 10 | 10 × 7 = 70 min | sim | cabe, com pouco tempo para o resto: as defesas individuais ficam nas aulas 55 a 57 e 60 |
| 11 | 11 × 7 = 77 min | sim | cabe, com pouco tempo para o resto: as defesas individuais ficam nas aulas 55 a 57 e 60 |
| 12 | 12 × 7 = 84 min | sim | cabe, com pouco tempo para o resto: as defesas individuais ficam nas aulas 55 a 57 e 60 |
| 14 | 14 × 7 = 98 min | sim | cabe, com pouco tempo para o resto: as defesas individuais ficam nas aulas 55 a 57 e 60 |
| 16 | 16 × 7 = 112 min | não | passe para **5 min + 1 de troca** (96 min) ou use uma terceira sessão |

## O que a equipe leva para a sua vez

- O projeto **rodando** (API ligada) e o navegador aberto no login.
- A ordem de quem fala o quê, **escrita** em um papel.
- As capturas de `docs/capturas/` abertas, como plano B.

## Registrar

```bash
git add .
git commit -m "Aula 58: ajustes depois da apresentação"
```

Faça só o que **precisar corrigir** depois de ver as apresentações. Limpeza do fim da aula: [folha de consulta do token](../../../programacao-web-js/modulo-09-git-e-github/folha-de-consulta-token.md).
