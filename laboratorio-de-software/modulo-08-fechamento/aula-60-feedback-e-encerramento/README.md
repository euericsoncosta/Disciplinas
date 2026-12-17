# Aula 60: Feedback e encerramento

**Módulo 08 · Fechamento** · Tipo: aula

## Objetivo

Receber a **devolutiva** do projeto e da defesa, **avaliar** o próprio trabalho, o processo dos colegas e a disciplina, e **encerrar** deixando o computador e as contas limpos.

## O que acontece hoje

| Parte | O que é | Quanto tempo |
|---|---|---|
| 1 | **Devolutiva por equipe**: o que o verificador e a conferência dos extras mostraram, e o que ficou muito bom | 10 min |
| 2 | **Devolutiva por aluno**: o que a sua defesa mostrou, em poucas linhas (o professor chama um de cada vez; o resto faz as partes 3 a 5) | durante a aula |
| 3 | **Autoavaliação**: [modelo](../modelos/autoavaliacao.md) | 10 min |
| 4 | **Avaliação por pares do processo**: [modelo](../modelos/avaliacao-por-pares.md). Avalia **como** cada colega trabalhou, não o resultado | 10 min |
| 5 | **Avaliação da disciplina** pelos alunos: [modelo](../modelos/avaliacao-da-disciplina.md) | 10 min |
| 6 | **Segunda chamada** das defesas de quem faltou (vagas guardadas) | durante a aula |
| 7 | **Encerramento**: limpeza e o que guardar | 10 min |

## Como cada avaliação é entregue

- A **autoavaliação**, a **avaliação por pares** e a **avaliação da disciplina** **não** vão para o repositório da equipe (os colegas leriam). O professor diz **como entregar** cada uma (papel, formulário da escola ou outro): *conferir com o professor*.
- A avaliação por pares é lida **só pelo professor**. Ela é **uma informação** sobre o processo, e **não** define nota sozinha.
- A avaliação da disciplina é **sem nome**: escreva o que realmente pensa, **com respeito**.

## Avaliações e notas

A avaliação do projeto costuma ter **três partes** (é só uma sugestão):

| Parte | Peso sugerido |
|---|:---:|
| Projeto funcionando, conferido pela tabela de testes e pelo verificador | 40% |
| Defesa oral individual (trecho sorteado e pequena alteração feita na hora) | 40% |
| Processo (registro de pedidos, commits, participação, avaliação por pares) | 20% |

Avaliações, pesos e datas: definidos pelo professor.

## Encerramento: deixe tudo limpo

Faça **todos**, no computador do laboratório:

1. **Token do GitHub:** revogue o que ainda estiver valendo: GitHub → Settings → Developer settings → Personal access tokens → Fine-grained tokens → **Delete** **(conferir na tela)**.
2. **Cache de credenciais:** encerre o cache (`git credential-cache exit`) e confira que não ficou identidade nem ajudante de credencial no nível global:

```bash
git credential-cache exit
git config --global --list
```

Na saída **não pode** haver `user.name`, `user.email` nem `credential.helper` (a identidade fica **só** na pasta do projeto, e o computador é sempre o seu).

3. **Janela privativa** do Firefox: feche. **Saia** da conta do GitHub e da conta Google institucional.
4. **Cópia de segurança do seu trabalho** (recomendado, não obrigatório): o repositório da equipe já é uma cópia. Se quiser outra, copie a pasta do projeto (**sem** a pasta `node_modules` e **sem** `.env`) para um pendrive seu.

## O que fica com você

- O que você **aprendeu a fazer**: planejar um sistema, ler a API, pedir código à IA em passos pequenos, **ler, testar e corrigir** o que ela escreveu, trabalhar em equipe com Git e **explicar o próprio código**.
- A lição que mais vale: **a IA escreve, a pessoa responde pelo que foi escrito.**
