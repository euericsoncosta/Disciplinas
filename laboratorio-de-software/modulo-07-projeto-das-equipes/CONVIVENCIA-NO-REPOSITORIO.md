# Convivência no repositório da equipe

Quatro pessoas mexem no **mesmo repositório**. Estas regras evitam que uma apague o trabalho da outra. Só usam o Git que a turma já viu, mais **um comando novo**
(`git pull --no-rebase --no-edit`) e **uma situação nova** (conflito).

## Regras

1. **Um assunto por commit** e uma mensagem clara: `Aula 47: requisitos de candidaturas`, e não `mudanças`.
2. **Cada pessoa mexe nos próprios arquivos.** O que é de uma pessoa só tem o nome dela no arquivo: `docs/registro-de-pedidos-NOME.md`. Pastas: `docs/` (plano, painel, requisitos, tabela de testes), `src/` (o código) e o `EQUIPE.md`.
3. **Arquivo que mais de uma pessoa precisa mexer** (por exemplo `src/App.jsx`): **avise em voz alta** e mexa **um de cada vez**. Quem termina, envia; o próximo começa com `git pull`.
4. **Antes de começar a trabalhar:** `git pull --no-rebase --no-edit`. **Antes de enviar:** `git status`, `git pull --no-rebase --no-edit` e só então `git push`.
5. **Nunca** use `git push --force`, `git reset --hard` nem apague a pasta de outra pessoa. Se achar que precisa, **pare e chame o professor**.
6. **Todos fazem commit e push em toda rodada**: o professor vê isso no histórico (`git log --oneline`). Quem não aparece no histórico não entregou.
7. **Papéis** giram a cada entrega parcial (veja `modelos/papeis-e-rodizio.md`).

## Quando o envio é recusado

Você faz `git push` e aparece:

```text
To https://github.com/NOME-DA-ORGANIZACAO/equipe-01.git
 ! [rejected]        main -> main (fetch first)
error: failed to push some refs to 'https://github.com/NOME-DA-ORGANIZACAO/equipe-01.git'
hint: Updates were rejected because the remote contains work that you do not
hint: have locally. This is usually caused by another repository pushing to
hint: the same ref. If you want to integrate the remote changes, use
hint: 'git pull' before pushing again.
hint: See the 'Note about fast-forwards' in 'git push --help' for details.
```

**O que significa:** um colega enviou antes de você. O GitHub tem commits que você ainda não tem, e o Git **não deixa** você apagar o trabalho dele. **Nada se perdeu.**

**O que fazer:** traga o trabalho do colega e junte com o seu.

```bash
git pull --no-rebase --no-edit
```

(`--no-edit` evita que o Git abra um editor de texto para a mensagem da junção.)

### Caso 1: arquivos diferentes (junta sozinho)

```text
From https://github.com/NOME-DA-ORGANIZACAO/equipe-01
   a1b2c3d..e4f5a6b  main       -> origin/main
Merge made by the 'ort' strategy.
 docs/registro-de-pedidos-a.md | 1 +
 1 file changed, 1 insertion(+)
 create mode 100644 docs/registro-de-pedidos-a.md
```

O Git juntou os dois trabalhos e criou um commit de junção. Agora é só `git push`.

### Caso 2: o mesmo arquivo, nas mesmas linhas ou em linhas vizinhas (conflito)

(Este é o exercício do **começo da aula 46**: faça-o ali, com calma, antes de acontecer de verdade.)

```text
From https://github.com/NOME-DA-ORGANIZACAO/equipe-01
   a1b2c3d..e4f5a6b  main       -> origin/main
Auto-merging EQUIPE.md
CONFLICT (content): Merge conflict in EQUIPE.md
Automatic merge failed; fix conflicts and then commit the result.
```

**Conflito não é erro grave.** O Git só não sabe qual das duas versões vale e pede para **você** decidir. Passo a passo:

1. `git status` mostra o arquivo em conflito:

```text
On branch main
Your branch and 'origin/main' have diverged,
and have 1 and 1 different commits each, respectively.
  (use "git pull" if you want to integrate the remote branch with yours)

You have unmerged paths.
  (fix conflicts and run "git commit")
  (use "git merge --abort" to abort the merge)

Unmerged paths:
  (use "git add <file>..." to mark resolution)
    both modified:   EQUIPE.md

no changes added to commit (use "git add" and/or "git commit -a")
```

2. Abra o arquivo no VS Code. Onde há conflito, o Git deixou **marcas**:

```markdown
<<<<<<< HEAD
- Combinado de Aluno B: testar cada tela antes de enviar
=======
- Combinado de Aluno A: avisar o grupo antes de mexer em src/App.jsx
>>>>>>> e4f5a6b4c2d1e0f9a8b7c6d5e4f3a2b1c0d9e8f7
```

   O que está entre `<<<<<<<` e `=======` é o **seu**; o que está entre `=======` e `>>>>>>>` é o **do colega**.
3. **Decida** o que fica. Na maior parte das vezes, **as duas linhas ficam**. Apague as três linhas de marca (`<<<<<<<`, `=======`, `>>>>>>>`) e deixe só o conteúdo certo. **Sobrando uma marca, o arquivo está errado.**
4. Diga ao Git que resolveu e feche a junção:

```bash
git add EQUIPE.md
git commit -m "Resolve conflito em EQUIPE.md"
git push
```

5. Confira com `git log --oneline --graph`: a junção aparece como um commit com dois caminhos que se encontram.

Se ficar perdido no meio do conflito, **desfaça tudo e volte ao ponto anterior**: `git merge --abort`. Depois peça ajuda ao professor ou a um colega; nada foi perdido.

## O mínimo novo, explicado

| Comando ou situação | O que é |
|---|---|
| `git pull --no-rebase --no-edit` | traz os commits do colega e **junta** com os seus (`--no-rebase` é a junção simples; `--no-edit` evita o editor) |
| conflito | duas pessoas mudaram o mesmo trecho; o Git pede a **sua** decisão |
| `<<<<<<<`, `=======`, `>>>>>>>` | as marcas que o Git deixa no arquivo; **todas** precisam sumir antes do `git add` |
| `git merge --abort` | desfaz a junção que deu conflito e volta ao que era antes do `git pull` |

## Computador compartilhado

Siga a [folha de consulta do token](../../programacao-web-js/modulo-09-git-e-github/folha-de-consulta-token.md): token fino de **1 dia**, com a **organização** como dono e **só o repositório da equipe**, cache **em memória**, janela **privativa** e a **limpeza do fim da aula** (`git credential-cache exit`, apagar o token no GitHub e fechar a janela). Nome e e-mail ficam **só no repositório** (`git config user.name` e `user.email`, sem `--global`) e **não** se apagam a cada aula.
