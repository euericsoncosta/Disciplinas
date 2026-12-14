# Aula 44 – Ajustes, mensagens, testes e treino da defesa

**Módulo 06 · Projeto guiado Biblioteca** · Tipo: aula

## Objetivo

Fechar o projeto: **revisar as mensagens** de todas as telas contra o contrato, rodar a **tabela de testes completa** e **treinar a defesa oral** em duplas, para chegar ao Módulo 07 sabendo explicar o código que entregou.

## 1. Revisar as mensagens (15 min)

Abra o projeto e **provoque cada mensagem** abaixo. Se o texto for diferente do contrato (uma letra, um acento, um ponto), é defeito: peça a correção.

| Tela | Mensagem exata | Como provocar |
|---|---|---|
| Login | «E-mail ou senha incorretos.» | senha errada |
| Login, Alunos, Livros | «Não foi possível falar com a API. Ela está ligada?» | desligar a API |
| Sessão | «Você saiu do sistema.» | clicar em «Sair» |
| Sessão | «Token inválido. Faça login novamente.» | estragar o token e atualizar a página |
| Painel | «Carregando painel...» | pausar a API |
| Alunos | «Carregando alunos...», «Nenhum aluno encontrado.» | pausar a API; buscar «zzzz» |
| Alunos | «Aluno cadastrado com sucesso.», «Aluno atualizado com sucesso.», «Aluno excluído com sucesso.» | cadastrar, editar e excluir |
| Alunos | «Este aluno tem empréstimos registrados e não pode ser excluído.» | excluir aluno com empréstimo |
| Livros | «Carregando livros...», «Nenhum livro encontrado.» | pausar a API; buscar «zzzz» |
| Livros | «Livro cadastrado com sucesso.», «Livro atualizado com sucesso.», «Livro excluído com sucesso.» | cadastrar, editar e excluir |
| Livros | «Este livro tem empréstimos registrados e não pode ser excluído.» | excluir livro com empréstimo |

## 2. Teste completo (15 min)

Repita a **tabela de testes** de cada tela **do começo ao fim** com o projeto inteiro: [Login e sessão](../contratos-de-tela/login-e-sessao.md), [Layout e painel](../contratos-de-tela/layout-e-painel.md), [Alunos](../contratos-de-tela/alunos.md) e [Livros](../contratos-de-tela/livros.md). Marque o que falha e **corrija o mais simples** primeiro. **Regra do contrato (G2):** nenhuma janela do navegador em nenhuma tela.

## 3. Treino da defesa oral, em duplas (15 min)

No Módulo 07 e na avaliação, **cada aluno defende o próprio código**. Hoje é o treino:

1. O aluno A abre o **próprio** projeto e **sorteia** um trecho (o colega B escolhe uma tela e um comportamento do contrato, por exemplo «excluir aluno»).
2. A **explica** o que o trecho faz, onde ele aparece na tela e o que quebraria se ele sumisse.
3. B pede **uma pequena alteração** (trocar um texto, acrescentar um campo, mudar uma condição). A faz **na hora**, sem copiar da IA, e mostra funcionando.
4. Trocam de papel.

### O que será cobrado na defesa (resumo)

- Cada aluno responde **sozinho** (sem a IA, sem consultar o colega), na máquina dele, com o próprio projeto aberto.
- O professor **sorteia um trecho** do código entregue e pede: (1) explicar com as próprias palavras o que ele faz; (2) dizer **onde** ele aparece na tela; (3) fazer **uma pequena alteração** na hora (por exemplo trocar um texto, acrescentar um campo, mudar uma condição) e **mostrar funcionando**.
- Vale **entender**, não decorar: o aluno pode olhar o próprio código; não pode pedir a alteração à IA.
- O que será observado: explicou o que o trecho faz? Localizou o trecho na tela? Fez a alteração? Soube dizer **o que quebraria** se o trecho sumisse?
- A ficha de perguntas por tela e os critérios completos ficam com o professor.

## 4. Registrar e guardar

- Feche o **registro de pedidos**: revise se cada pedido tem «o que pedi, o que recebi, o que testei, o que corrigi».
- Escreva, no fim do registro, **3 linhas**: o que a IA fez bem, onde ela errou mais e o que você faria diferente.

```bash
git add .
git commit -m "Aula 44: ajustes e testes finais"
git log --oneline
```

Enviar para o GitHub é **recomendado**: siga a [folha de consulta do token](../../../programacao-web-js/modulo-09-git-e-github/folha-de-consulta-token.md), com token fino de **1 dia** limitado ao repositório, e **sempre** faça a limpeza do fim da aula.

## Próximo módulo

No **Módulo 07**, a equipe faz **tudo isso em um projeto próprio**: escolhe o tema, escreve o contrato de tela, usa a IA com o registro de pedidos e defende o código. O que você treinou nas aulas 34 a 44 (pedir, ler, testar, corrigir, registrar, explicar) é o método.
