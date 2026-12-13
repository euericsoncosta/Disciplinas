# Folha de consulta: o token do GitHub para o `git push`

Deixe esta folha aberta ao lado nas aulas com `git push` (46 e 47). Os nomes das telas do GitHub mudam de vez em quando: se algo não estiver onde está escrito, procure pelo nome do botão **(conferir na tela)**.

**Antes de criar o token:** o repositório já precisa existir no seu GitHub (aula 43, ou o passo 2 da aula 47), e você precisa estar na **janela privativa** do Firefox (`Ctrl + Shift + P`), com a sua conta aberta.

## 1. Criar o token

1. Menu da sua foto, **Settings**, e no fim do menu da esquerda, **Developer settings** **(conferir na tela)**.
2. **Personal access tokens**, depois **Fine-grained tokens**, e o botão de gerar um token novo (*Generate new token*) **(conferir na tela)**.
3. **Token name:** `aula-46` (ou o nome da atividade).
4. **Expiration:** **1 dia**. Se a lista não tiver 1 dia, use a opção personalizada (*Custom*) com a data de amanhã, ou a menor validade disponível.
5. **Repository access:** *Only select repositories*, e marque **somente** o repositório da aula.
6. **Permissions:** em *Repository permissions*, **Contents** em **Read and write**. Não mude mais nada.
7. Gere o token (*Generate token*) e **copie** o texto (`Ctrl + C`). Ele começa com `github_pat_` e o GitHub o mostra **uma única vez**.

## 2. Onde colar

1. Dentro da pasta do projeto, uma vez só:

```bash
git config credential.helper 'cache --timeout=3600'
```

2. `git push -u origin main` (nos envios seguintes, `git push`).
3. O Git pergunta `Username for 'https://github.com':` → o seu **usuário** do GitHub.
4. O Git pergunta `Password for ...:` → **cole o token** (no terminal do Linux Mint, `Ctrl + Shift + V`; no terminal do VS Code, `Ctrl + V`). Nada aparece na tela. É assim mesmo.

**Nunca** cole o token em arquivo do projeto, no código, em mensagem de commit, em chat ou no terminal fora da pergunta `Password`.

## 3. Apagar (no fim da aula, nesta ordem)

1. No terminal: `git credential-cache exit`
2. No GitHub (janela privativa), mesmo caminho do passo 1.2, abra o seu token e use a opção de apagar (*Delete*) **(conferir na tela)**.
3. Feche a janela privativa.
4. Confira: `git config --global --list` deve mostrar só `init.defaultbranch=main` e `core.editor=nano`.

## Se der erro

| Mensagem | Quase sempre |
|---|---|
| `fatal: Authentication failed` | Usuário ou token errado, token vencido ou apagado. Crie outro. |
| `remote: Permission to ... denied` ou `403` | Faltou **Contents: Read and write**, ou o token é de outro repositório. |
| `remote: Repository not found.` | Endereço errado (`git remote -v`), ou o repositório não está marcado no token. |
