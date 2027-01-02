# Aula 00.2 – Formulários

**Módulo 00 · Preparação (antes da aula 01)** · Tipo: prática guiada · 50 minutos

## Objetivo

Montar um formulário e explicar cada campo e os atributos `id`, `name`, `for`, `type` e `value`.

## Antes de começar

- **Exceção desta aula e da 00.1:** aqui **você escreve HTML**. Da aula 01 à 80 o HTML vem pronto e você escreve só JavaScript.
- **Não há JavaScript** nestas duas aulas.
- O `index.html` desta pasta **já traz a página da aula 00.1 pronta** (para quem faltou ou não terminou). Você só acrescenta o formulário, no fim da página.
- Dados **fictícios**: e-mails só com `@exemplo.com`, nomes inventados.
- Salve com `Ctrl` + `S` e atualize o Firefox com `F5`.

## Plano da aula (50 minutos)

| Tempo | O que acontece |
|---|---|
| 12 min | Slides: `form`, `fieldset`, `legend`, `label`, `input`, `select`, `textarea` e `button` |
| 33 min | Prática: **Inscrição na Mostra Científica**, com os experimentos |
| 5 min | Conferência e ligação com a aula 37 |

## Conceito

### As peças do formulário

| Tag | Para que serve |
|---|---|
| `form` | Guarda todos os campos. O atributo `method` diz como os dados são enviados. |
| `fieldset` e `legend` | Agrupam campos que têm a ver entre si; a `legend` é o título do grupo. |
| `label` | Texto que descreve um campo. Ligado ao campo pelo atributo `for`. |
| `input` | Um campo. O atributo `type` diz qual. Não tem fechamento. |
| `select` e `option` | Lista de escolha. Cada `option` tem um `value`. |
| `textarea` | Texto de várias linhas. |
| `button` | Botão. `type="submit"` envia; `type="reset"` limpa. |

### Os cinco atributos que você precisa saber explicar

| Atributo | O que é | Exemplo |
|---|---|---|
| `id` | Nome **único** do elemento na página. É o que o `label` e, mais tarde, o JavaScript usam para achar o campo. | `id="nome"` |
| `name` | Nome do campo **no envio**. Sem `name`, o campo **não é enviado**. Opções de um mesmo grupo (rádio) usam o **mesmo** `name`. | `name="nome"` |
| `for` | Fica no `label` e repete o `id` do campo. Clicar no texto do `label` passa a marcar ou focar o campo. | `for="nome"` |
| `type` | Tipo do `input`: texto, e-mail, número, data, rádio, caixa de marcação. | `type="email"` |
| `value` | O valor que o campo envia. Nas opções (rádio, caixa, `option`) é um texto fixo que você escolhe; nos campos de digitar, é o que a pessoa escreveu. | `value="manha"` |

### Tabela: campo, para que serve, quando usar

| Campo | Para que serve | Quando usar |
|---|---|---|
| `input type="text"` | Texto curto de uma linha | nome, cidade, título |
| `input type="email"` | Texto que precisa parecer um e-mail (o navegador confere o `@`) | endereço de e-mail |
| `input type="number"` | Só número; aceita `min` e `max` | idade, quantidade |
| `input type="date"` | Escolher data em um calendário | data da visita, nascimento |
| `input type="radio"` | Escolher **uma** opção de um grupo (mesmo `name`) | turno, sim ou não |
| `input type="checkbox"` | Marcar **nenhuma, uma ou várias** opções | áreas de interesse |
| `select` com `option` | Escolher uma opção de uma lista longa | série, estado |
| `textarea` | Texto longo, com várias linhas | observações, mensagem |
| `button type="submit"` | Enviar o formulário | fim do formulário |
| `button type="reset"` | Limpar todos os campos | quando a pessoa pode querer recomeçar |

Atributos que ajudam: `required` (não deixa enviar vazio), `placeholder` (exemplo que some ao digitar), `min` e `max` (limites de um número).

## Passo a passo: Inscrição na Mostra Científica (33 min)

Abra o `index.html` e vá até o fim da página. Os comentários numerados dizem o que montar, dentro de uma seção nova com `id="inscricao"`.

| Etapa | O que montar | Prioridade |
|---|---|---|
| 0 | Abrir e fechar o `form`, com `method="get"` e `autocomplete="off"` | essencial |
| 1 | **Nome**: `input` de texto, com `label` ligado pelo `for`, `id` e `name`, e `required` | essencial |
| 2 | **E-mail** (`type="email"`, com `required`) e **idade** (`type="number"`, com `min` e `max`) | essencial |
| 3 | **Data da visita** (`type="date"`) | essencial |
| 4 | **Turno**: dois `radio` com o **mesmo `name`** e `value` diferentes, dentro de `fieldset` e `legend`, com `required` no primeiro | essencial |
| 5 | **Áreas de interesse**: três `checkbox` | essencial |
| 6 | **Série**: `select` com `option` | essencial |
| 7 | **Observações**: `textarea` | extra |
| 8 | Botão **enviar** (essencial) e botão **limpar** (extra); `placeholder` em nome, e-mail e observações | extra |

Dica: para cada campo, repita o mesmo trio: `label for="x"`, `input id="x"` e `name="x"`.

**Por que `autocomplete="off"`?** Sem ele, o Firefox **guarda o que você digitou** quando você atualiza a página com `F5`, e os campos voltam preenchidos, o que atrapalha os testes. Com `autocomplete="off"` no `form`, o `F5` volta os campos vazios.

## Experimentos

Faça durante a prática, um de cada vez, e **desfaça** o que mudou depois. Os experimentos **2, 3 e 4 são essenciais**; os demais são **extras** (faça se sobrar tempo).

| # | Prioridade | O que fazer | O que deve acontecer | O que você aprende |
|---|---|---|---|---|
| 1 | extra | Clique no texto de um `label` que tem o `for` | O cursor vai para o campo (no rádio e na caixa, a opção é marcada). | O `for` liga o texto ao campo pelo `id`. |
| 1b | extra | Tire o `for` de um `label` e clique no texto | Nada acontece no campo. | Sem `for`, o texto e o campo não estão ligados. |
| 2 | **essencial** | Troque o `name` de um dos `radio` do turno por outro nome | Agora dá para marcar **os dois** turnos ao mesmo tempo. | O mesmo `name` é o que faz as opções serem um grupo. |
| 3 | **essencial** | Clique em **Enviar** com nome ou e-mail obrigatório vazio | O Firefox mostra uma mensagem ("Preencha este campo") e **não envia**. | `required` impede o envio vazio. |
| 3b | extra | Digite `ana` (sem `@`) no e-mail e envie | O Firefox recusa e diz que falta o `@`. | `type="email"` confere o formato. |
| 4 | **essencial** | Preencha tudo e envie com `method="get"` | O endereço, na barra do Firefox, passa a terminar com `?nome=...&email=...&turno=...`. | Com `get`, os dados vão **no endereço**, no formato `name=valor`. |
| 5 | extra | Tire o `name` de um campo, preencha e envie | Aquele campo **não aparece** no endereço. | Sem `name`, o campo não é enviado. |

### Por que senha nunca vai por `get`

No experimento 4 os dados aparecem **no endereço da página**. Endereço fica no histórico do navegador, pode ser copiado, aparece na tela de quem está perto e é guardado por servidores. Se um campo de senha fosse enviado assim, o endereço seria:

```text
https://exemplo.com/entrar?usuario=ana&senha=123456
```

Por isso **senha nunca é enviada por `get`**. Nesta aula não há campo de senha e os dados são fictícios.

## Resultado esperado

- A página da Mostra (00.1) continua igual, com a seção **Inscrição na Mostra Científica** no fim.
- O formulário tem 3 grupos (`fieldset`): **Seus dados**, **Turno** e **Áreas de interesse**, mais a série, as observações e os botões.
- Ao enviar tudo preenchido, o endereço fica parecido com:

```text
index.html?nome=Ana+Souza&email=ana%40exemplo.com&idade=16&data=2027-11-12&turno=manha&area=robotica&area=energia&serie=2&obs=
```

(`%40` é o `@`, `+` é o espaço. A ordem segue a do formulário.)

## Tabela de teste

| O que fazer | O que deve acontecer |
|---|---|
| Clicar em **Enviar inscrição** com tudo vazio | O Firefox pede o primeiro campo obrigatório e não envia. |
| Digitar `200` na idade e enviar | O Firefox avisa que o valor deve ser menor ou igual a 120. |
| Marcar duas áreas de interesse e enviar | O endereço traz `area=...&area=...`, uma vez para cada caixa marcada. |
| Não marcar nenhum turno e enviar | O Firefox pede para escolher uma das opções (o primeiro rádio é obrigatório). |
| Clicar em **Limpar** | Todos os campos voltam ao estado inicial. |
| Escolher a série e enviar | O endereço traz `serie=` com o `value` da opção, não com o texto. |

## Conferência (5 min)

- [ ] Todo `label` tem `for` igual ao `id` do campo.
- [ ] Os dois turnos têm o **mesmo** `name` e `value` diferentes.
- [ ] Todo campo que deve ser enviado tem `name`.
- [ ] Sei explicar a diferença entre `id`, `name` e `for`.
- [ ] Sei dizer por que senha não vai pelo endereço.

## Ligação com a aula 37

Na **aula 37** o formulário já vem pronto e o JavaScript **lê** o que a pessoa digitou, com `document.getElementById("nome").value`. Por isso o `id` de cada campo importa: é o nome que o JavaScript usa para achar o campo. O `name` continua existindo, mas é o `id` que você vai usar do JavaScript em diante.

## Erros comuns

| O que aparece | Causa provável |
|---|---|
| Clicar no texto não marca o campo | O `for` do `label` é diferente do `id` do campo. |
| Posso marcar os dois turnos | Os rádios têm `name` diferentes. |
| Um campo não aparece no endereço ao enviar | Falta o `name` nesse campo. |
| Enviar recarrega a página e apaga tudo | É o comportamento normal do formulário: o navegador envia e a página é aberta de novo, agora com os dados no endereço. |
| Pedir "turno" e vir só `turno=on` | Falta o `value` nas opções do rádio. |
| O botão **Limpar** envia o formulário | Falta `type="reset"`: sem `type`, o botão dentro do formulário envia. |
