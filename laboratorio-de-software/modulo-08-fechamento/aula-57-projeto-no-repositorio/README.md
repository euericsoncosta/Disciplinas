# Aula 57: Projeto no repositório

**Módulo 08 · Fechamento** · Tipo: roteiro

## Objetivo

Deixar o **repositório da equipe pronto para ser entregue e conferido**: o README que outra pessoa consegue seguir, os documentos no lugar, as capturas de tela, e a certeza de que **nenhum segredo nem dado pessoal real** está no repositório, nem no histórico.

Hoje ninguém escreve tela nova. É uma aula de **roteiro**: cada equipe segue os passos sozinha, e o professor chama **um aluno de cada vez** para a defesa oral (veja a [agenda](#6-as-defesas-individuais-comecam-hoje)).

## 1. O que a equipe entrega no repositório

Tudo no repositório **privado da organização**, na branch `main`:

| Item | Onde |
|---|---|
| **README** de como rodar (API escolhida, banco, portas, comandos) | `README.md`, na raiz (modelo em [`modelos/modelo-readme-da-equipe.md`](../modelos/modelo-readme-da-equipe.md)) |
| Plano de projeto | `docs/plano-de-projeto.md` |
| Painel | `docs/painel.md` |
| Requisitos | `docs/requisitos.md` |
| Dicionário de dados | `docs/dicionario-de-dados.md` |
| Regras do projeto e contratos de tela | `docs/REGRAS-DO-PROJETO.md` e `docs/contratos-de-tela/` |
| Tabela de testes **preenchida** | `docs/tabela-de-testes.md` |
| Registro de pedidos de **cada** integrante | `docs/registro-de-pedidos-NOME.md` |
| Os 2 extras declarados, com «como o professor confere» | `docs/extras.md` |
| Papéis e rodízio finais | `docs/papeis-e-rodizio.md` |
| **Capturas de tela** (nova pasta) | `docs/capturas/` |
| O projeto em si | `package.json` e `src/` |

Confira de uma vez, no terminal, dentro da pasta do projeto:

```bash
ls README.md docs
```

## 2. O README da equipe

Copie o [modelo](../modelos/modelo-readme-da-equipe.md) para `README.md` e preencha **todos** os espaços entre `«` e `»`. O teste é este: **outra pessoa da equipe**, em outro terminal, segue **só o README** e deixa o projeto no ar. Se ela precisar perguntar alguma coisa, o README está incompleto.

- Use **só dados de exemplo** (os e-mails de exemplo terminam em `@exemplo.com`). **Nunca** escreva senha de verdade, token nem o conteúdo do `.env`.
- Diga que o projeto **precisa da API da equipe ligada** na máquina de quem for usar (veja a seção 5).

## 3. As capturas de tela

Guarde em `docs/capturas/` uma captura de cada momento abaixo, com o **Firefox** mostrando o projeto e a API ligada. Use o programa **Captura de tela** do Linux Mint (ou a tecla `Print Screen`) **(conferir no laboratório)**: o programa e a tecla.

| Arquivo | O que mostra |
|---|---|
| `01-login.png` | a tela de login |
| `02-painel.png` | o painel, com os números |
| `03-lista.png` | a listagem da tela principal |
| `04-formulario-com-erro.png` | o formulário mostrando uma **mensagem que veio da API** |
| `05-confirmacao.png` | a pergunta de confirmação dentro da página (excluir ou uma ação) |
| `06-regra-de-negocio.png` | a **recusa da regra de negócio** da sua API, com a mensagem |

Antes de salvar cada captura, olhe a imagem inteira: **não pode aparecer** token, senha, o conteúdo do `.env`, nem a janela de ferramentas do desenvolvedor (F12) com o cabeçalho `Authorization`. Só dados fictícios.

## 4. Conferência antes de entregar: nenhum segredo, nenhum dado pessoal real

Faça **antes** de enviar, **com a equipe junta**, dentro da pasta do projeto. Cada comando abaixo **não pode mostrar nada**, exceto onde estiver escrito outra coisa.

```bash
git status
```

Tem de aparecer «nothing to commit, working tree clean». Se aparecer arquivo solto, entenda o que é antes de seguir.

**1. Arquivo de segredo versionado hoje.** Não pode aparecer nada:

```bash
git ls-files | grep -E '(^|/)\.env' | grep -v '\.env\.example$'
```

**2. Arquivo de segredo que existiu em algum momento do histórico** (mesmo que já tenha sido apagado). Não pode aparecer nada:

```bash
git log --all --oneline -- '*.env'
```

**3. Token do GitHub em qualquer commit.** Não pode aparecer nada:

```bash
git grep -n -I -E 'github_pat_|ghp_|gho_|ghs_' $(git rev-list --all)
```

**4. Senha escrita em algum arquivo, em qualquer commit.** Veja cada linha que aparecer: senha de verdade não pode estar aqui; um texto de exemplo («troque-esta-senha») pode:

```bash
git grep -n -I -i -E '(senha|password)[[:space:]]*[=:][[:space:]]*[^[:space:]]+' $(git rev-list --all) -- . ':!package-lock.json'
```

**5. E-mail que não seja de exemplo.** Os e-mails do projeto terminam em `@exemplo.com`. Não pode aparecer nada além deles:

```bash
git grep -n -I -E '[A-Za-z0-9._-]+@[A-Za-z0-9.-]+[.][a-z]+' -- . ':!package-lock.json' | grep -v '@exemplo.com'
```

**6. O `.gitignore` protege o que importa.** Têm de aparecer as duas linhas:

```bash
grep -E '^(\.env|node_modules)$' .gitignore
```

### E se aparecer alguma coisa?

1. **Não apague nada ainda e não use `git push --force`.** Avise o professor agora, mostrando a **saída do comando**. Não cole o segredo em conversa com a IA.
2. **Token do GitHub:** revogue **agora**: GitHub → Settings → Developer settings → Personal access tokens → Fine-grained tokens → **Delete** **(conferir na tela)**. **Senha:** troque a senha. Um segredo já revogado ou trocado não serve mais para ninguém: é isso que resolve.
3. Tire o arquivo do projeto daqui para a frente: `git rm --cached .env`, confira o `.gitignore` e faça um commit. **Isso não apaga o segredo do histórico.**
4. Quem **limpa o histórico** é o professor, junto com a equipe, depois: reescrever o histórico de um repositório compartilhado faz o clone de todo mundo parar de funcionar. **Não faça sozinho.**

## 5. O projeto não vai para o GitHub Pages

O front-end da equipe **precisa da API local** (`localhost`) e do banco. Por isso **não dá para publicar o projeto funcionando** no GitHub Pages: a página abriria e não encontraria a API. O que a equipe entrega é o **repositório** (código, documentos, README e capturas), e a **demonstração ao vivo** nas aulas 58 e 59, na máquina da equipe.

Opcional: para ver que o projeto **compila**, rode `npm run build` dentro da pasta do projeto. Se terminar sem erro, está bom. A pasta `dist` criada **não** vai para o repositório (`.gitignore`).

## 6. As defesas individuais começam hoje

O professor publica a **agenda das defesas** (quem, em que aula, em que ordem). Hoje, enquanto sua equipe segue este roteiro, o professor chama **um aluno de cada vez** para a mesa dele. Quando for a sua vez:

- leve **o seu projeto aberto** no VS Code e no Firefox, com a API ligada;
- **sem a IA** e sem consultar o colega;
- o resumo do que será cobrado está em [`O-QUE-SERA-COBRADO-NA-DEFESA.md`](../O-QUE-SERA-COBRADO-NA-DEFESA.md).

## 7. Enviar e fazer a limpeza

```bash
git add .
git commit -m "Aula 57: repositório pronto para entrega"
git pull --no-rebase --no-edit
git push
```

- Token fino de **1 dia**, só com acesso ao repositório da equipe, com cache em memória, e **limpeza no fim da aula**: [folha de consulta do token](../../../programacao-web-js/modulo-09-git-e-github/folha-de-consulta-token.md).
- A **Coordenação** atualiza o `docs/painel.md` antes de sair.

## Conferência final

- [ ] O README foi seguido por **outra pessoa** e o projeto subiu?
- [ ] Todos os documentos da tabela da seção 1 estão no lugar?
- [ ] As 6 capturas estão em `docs/capturas/` e nenhuma mostra segredo?
- [ ] Os 6 comandos da seção 4 foram rodados e **não mostraram** nada indevido?
- [ ] Cada integrante tem commits e o próprio registro de pedidos?
