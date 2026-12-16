# Aula 45: Escolha da API, equipes e papéis

**Módulo 07 · Projeto das equipes** · Tipo: aula

## Objetivo

Formar as **equipes de 3 ou 4 pessoas**, **escolher a API** de cada equipe (sem todas as equipes no mesmo tema), combinar os **papéis rotativos** e **entrar no repositório da equipe** na organização do GitHub, fazendo o primeiro envio de cada integrante.

## 1. As cinco APIs

Leia o [README do módulo](../README.md): a tabela **«O que cada tema exige a mais»** diz onde está o cuidado de cada tema. As cinco têm o mesmo tamanho de contrato, mas o tipo de trabalho muda.

| API | Porta | O que a regra de negócio exige na tela |
|---|:---:|---|
| Reserva de Laboratórios | 3001 | datas e horários, e as recusas de capacidade e de horário ocupado |
| Estágios | 3002 | limite de candidaturas por aluno e vaga que fecha |
| Chamados de Suporte | 3003 | mudanças de situação e botões que dependem da situação |
| Eventos Escolares | 3004 | fila de espera automática |
| Diário de Notas | 3005 | nota com vírgula, conversão e boletim |

## 2. Formar as equipes

- Equipes de **3 ou 4 pessoas**. Nenhuma de 1 ou 2.
- O professor forma ou aprova as equipes. Quem tem dificuldade de se organizar **avisa o professor hoje**, não na aula 48.

## 3. Escolher a API sem todas iguais

1. Cada equipe escreve **três preferências**, em ordem, no quadro ou em papel, com **uma frase** de por que.
2. O professor **sorteia a ordem** em que as equipes escolhem. A equipe sorteada primeiro fica com a primeira preferência que ainda estiver livre.
3. **Limite por tema:** com N equipes, no máximo **uma divisão de N por 5, arredondada para cima** equipes por tema (10 equipes: no máximo 2 por tema; 12 equipes: no máximo 3). Quando um tema chega ao limite, a equipe seguinte escolhe outro.
4. Escolha feita **só pode mudar até a aula 48** e com o professor.

## 4. Os quatro papéis

Os papéis **giram a cada entrega parcial**. Todo mundo faz commits, faz pedidos à IA e **responde na defesa oral sobre qualquer parte** do projeto.

| Papel | O que puxa |
|---|---|
| **Coordenação** | plano, painel e prazos; confere que todos fizeram commit |
| **Requisitos e testes** | requisitos, tabela de testes e itens extras |
| **Código com a IA** | a conversa com o Gemini e o registro de pedidos |
| **Revisão e defesa** | lista de leitura, testes e preparo da defesa |

Equipe de 3: a Coordenação fica com quem tem Requisitos e testes. O quadro do rodízio está em [`modelos/papeis-e-rodizio.md`](../modelos/papeis-e-rodizio.md).

## 5. Entrar no repositório da equipe

O professor criou a **organização** da turma no GitHub e um **repositório privado por equipe** (por exemplo `equipe-01`). Faça cada passo na ordem.

### 5.1. Entrar no GitHub em janela privativa

Abra uma **janela privativa** do Firefox (`Ctrl + Shift + P`) e entre no GitHub com a **sua conta pessoal**. Ao terminar a aula, feche a janela.

### 5.2. Aceitar o convite

O professor convidou você para a organização. Aceite o convite pelo e-mail da sua conta do GitHub ou pela página de convites **(conferir na tela)**. Depois, o repositório da sua equipe aparece na lista de repositórios da organização **(conferir na tela)**. Se ele não aparecer, **avise o professor**: você pode não ter sido incluído no time da equipe.

### 5.3. Criar o token com a organização como dono

Siga a [folha de consulta do token](../../../programacao-web-js/modulo-09-git-e-github/folha-de-consulta-token.md), com **três diferenças**, porque o repositório é da organização:

- em **Resource owner** (dono do token), escolha a **organização da turma**, **não** a sua conta **(conferir na tela)**;
- em **Repository access**, marque **somente** o repositório da sua equipe;
- se a organização **não aparecer** como dono, ou o token ficar «pendente de aprovação», **avise o professor**: ele precisa liberar tokens finos na organização.

Validade: **1 dia**. Permissão: **Contents: Read and write**. O token é **seu**: nunca o passe a um colega.

### 5.4. Clonar o repositório

Na pasta de trabalho, no terminal:

```bash
git clone https://github.com/NOME-DA-ORGANIZACAO/equipe-01.git projeto-da-equipe
```

(troque `NOME-DA-ORGANIZACAO` e `equipe-01` pelos nomes que o professor passou.) O Git pergunta o usuário e a senha: o **usuário** é o seu usuário do GitHub e a **senha** é o **token** (nada aparece na tela quando você cola; é assim mesmo). Aparece:

```text
Cloning into 'projeto-da-equipe'...
```

Entre na pasta: `cd projeto-da-equipe`.

### 5.5. Identidade, cache e conferência (uma vez por repositório)

```bash
git config user.name "Seu Nome"
git config user.email "seu-email@exemplo.com"
git config credential.helper 'cache --timeout=3600'
```

Use o e-mail que o professor orientar (o e-mail aparece no histórico da equipe; o GitHub tem uma opção de e-mail privado). **Sem `--global`**: a identidade fica só neste repositório. Confira que o nível global está limpo:

```bash
git config --global --list
```

```text
init.defaultbranch=main
core.editor=nano
```

### 5.6. Primeiro envio: cada pessoa na própria linha, **uma de cada vez**

Combinem a **ordem** (a da tabela do `EQUIPE.md`). **Só uma pessoa envia por vez**; a próxima só começa quando a anterior avisar «enviei». Quem não é a primeira, **antes de editar**, traz o que o colega já enviou:

```bash
git pull --no-rebase --no-edit
```

Abra o arquivo `EQUIPE.md` e preencha **a sua linha** da tabela (nome, usuário do GitHub e o papel da rodada 1). Depois:

```bash
git add EQUIPE.md
git commit -m "Aula 45: entrada na equipe"
git push -u origin main
```

O Git pergunta o usuário e a senha (o token) na primeira vez. O primeiro envio mostra:

```text
Enumerating objects: 5, done.
Counting objects: 100% (5/5), done.
Delta compression using up to 4 threads
Compressing objects: 100% (3/3), done.
Writing objects: 100% (3/3), 1.2 KiB | 1.2 MiB/s, done.
Total 3 (delta 0), reused 0 (delta 0), pack-reused 0
To https://github.com/NOME-DA-ORGANIZACAO/equipe-01.git
   a1b2c3d..e4f5a6b  main -> main
branch 'main' set up to track 'origin/main'.
```

Fazendo **um de cada vez**, o envio de todos passa. Se o Git **recusar** o seu envio mesmo assim (duas pessoas enviaram quase juntas), não se assuste: nada se perdeu. O assunto é o **começo da aula 46**; se acontecer agora, chame o professor ou siga [Convivência no repositório da equipe](../CONVIVENCIA-NO-REPOSITORIO.md), a seção «Quando o envio é recusado».

### 5.7. Limpeza do fim da aula

1. `git credential-cache exit`
2. No GitHub (janela privativa), apague o seu token.
3. Feche a janela privativa.
4. O nome e o e-mail **continuam** no repositório: não se apagam a cada aula.

## 6. IA nesta aula

Você pode pedir ao Gemini ideias para **escolher entre dois temas** ou para **redigir** a frase de justificativa. A equipe responde pela escolha. Registre o pedido no **registro de pedidos** ([modelo](../../modulo-05-trabalhando-com-ia/modelos/modelo-registro-de-pedidos.md)): um arquivo por pessoa, `docs/registro-de-pedidos-NOME.md`. **Nunca** cole token, senha ou o conteúdo do `.env` na conversa.

## Erros comuns

| O que aparece | Quase sempre |
|---|---|
| `remote: Repository not found.` | o repositório está errado, ou o token não é da organização ou não inclui o repositório da equipe |
| `fatal: Authentication failed` | token errado, vencido ou apagado; ou o token tem a sua conta como dono, e não a organização |
| `! [rejected] ... (fetch first)` | um colega enviou antes: faça `git pull --no-rebase --no-edit` e veja a [Convivência](../CONVIVENCIA-NO-REPOSITORIO.md) |
| `CONFLICT (content): Merge conflict in EQUIPE.md` | duas pessoas mexeram no mesmo trecho: veja a [Convivência](../CONVIVENCIA-NO-REPOSITORIO.md), «Caso 2» (é o exercício do começo da aula 46) |
| o repositório da equipe não aparece | o convite não foi aceito, ou você não está no time: avise o professor |

## Entrega da aula

- `EQUIPE.md` com a **API escolhida**, o endereço do repositório e **uma linha por integrante**, com o papel da rodada 1.
- **Um commit de cada integrante** no repositório da equipe (o professor confere pelo histórico).
- O quadro do rodízio de papéis preenchido (`docs/papeis-e-rodizio.md`, copiado de [`modelos/papeis-e-rodizio.md`](../modelos/papeis-e-rodizio.md)).

## Onde isso aparece no projeto

O repositório, o `EQUIPE.md` e os papéis valem **até a defesa oral do Módulo 08**: o professor vê o histórico de commits para saber quem entregou o quê.
