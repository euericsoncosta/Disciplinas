# Aula 00.1 – Revisão de HTML

**Módulo 00 · Preparação (antes da aula 01)** · Tipo: prática guiada · 50 minutos

## Objetivo

Montar uma página simples e explicar o que são **tag**, **atributo** e **aninhamento**.

## Antes de começar

- **Exceção desta aula e da 00.2:** aqui **você escreve HTML**. Da aula 01 à 80 o HTML vem pronto e você escreve só JavaScript.
- **Não há JavaScript** nestas duas aulas.
- Use sempre **dados fictícios**: nada de nome, e-mail ou telefone reais.
- Abra a pasta da aula no VS Code. Para ver a página, abra o `index.html` direto da pasta no Firefox (botão direito no arquivo, **Abrir com**, **Firefox**). Depois de cada mudança: salve com `Ctrl` + `S` e atualize o Firefox com `F5`.

## Plano da aula (50 minutos)

| Tempo | O que acontece |
|---|---|
| 15 min | Slides: estrutura da página, `head` e `body`, títulos, parágrafo, listas, link, imagem com `alt`, `div` e `section`, `id` e `class` |
| 30 min | Prática: **Página da Mostra Científica** |
| 5 min | Conferência |

## Conceito

### Tag, elemento e atributo

```html
<a href="https://exemplo.com" class="menu">Início</a>
```

- **Tag**: a marca entre `< >`. Quase sempre vem em par: a de **abertura** (`<a>`) e a de **fechamento** (`</a>`).
- **Elemento**: tudo junto, da abertura ao fechamento, com o conteúdo no meio.
- **Atributo**: uma informação extra na tag de abertura, no formato `nome="valor"` (aqui, `href` e `class`). Use sempre aspas no valor.

### Aninhamento

Um elemento pode conter outros. Regra: **quem abre por último fecha primeiro**.

```html
<!-- certo -->
<p>Aula de <strong>HTML</strong></p>

<!-- errado: as tags se cruzam -->
<p>Aula de <strong>HTML</p></strong>
```

### Estrutura de uma página

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>Título da aba</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  ...o que aparece na página...
</body>
</html>
```

- `head`: informações **sobre** a página (não aparecem nela): `meta charset` (acentos corretos), `title` (texto da aba) e `link` (liga o CSS).
- `body`: tudo o que a pessoa **vê**.

### As tags desta aula

| Tag | Para que serve |
|---|---|
| `h1` a `h6` | Títulos. Use um só `h1` por página; `h2` para as seções. |
| `p` | Parágrafo. |
| `ul` e `li` | Lista **sem ordem** (com marcadores) e seus itens. `ol` é a lista numerada. |
| `a` | Link. O destino vai no atributo `href`. |
| `img` | Imagem. Não tem fechamento. Atributos `src` (arquivo) e `alt` (texto que descreve a imagem). |
| `header`, `main`, `footer` | Topo, conteúdo principal e rodapé. |
| `section` | Uma parte do conteúdo, normalmente com um título. |
| `div` | Caixa sem significado, para agrupar. |
| `strong` e `em` | Destaque forte (negrito) e ênfase (itálico). |

### `id` e `class`

- **`id`**: nome **único** na página. Serve para **levar** a um elemento: um link interno usa `href="#nome-do-id"`.
- **`class`**: nome que pode ser **repetido**. Liga o elemento a uma regra do `style.css`.

```html
<section id="contato" class="cartao">...</section>
<a href="#contato">Ir para contato</a>
```

### Atenção: `alt` não é enfeite

O `alt` aparece quando a imagem não carrega e é lido por quem usa leitor de tela. Descreva o que a imagem mostra.

## Passo a passo: Página da Mostra Científica (30 min)

Abra o `index.html` no VS Code. Ele já tem a estrutura da página, o `head` com o CSS ligado e um `header` e um `main` **vazios** e um rodapé já pronto. Cada etapa tem um **comentário numerado** que diz o que fazer. Escreva o HTML abaixo de cada comentário (pode apagar o comentário depois).

1. **Títulos.** No `head`, o texto da aba com `title`: `Mostra Científica 2027`. Dentro do `header`, o título principal com `h1`.
2. **Parágrafo de apresentação**, com `p`, dentro do `main`.
3. **Lista de projetos**: uma `section` com `id="projetos"` (o extra usa esse destino), um `h2` "Projetos" e uma lista `ul` com pelo menos 4 `li`. Crie os nomes dos projetos.
4. **Imagem e link.** A imagem `mostra.svg` está na pasta: use `img` com `src` e um `alt` que descreva o cartaz. Depois, um link `a` para um site externo (por exemplo, `https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Core/Structuring_content`), com um texto que diga aonde ele leva (nada de "clique aqui").
5. **Seção com `id` e link interno.** Crie uma `section` com `id="como-participar"`, um `h2` e um `p`. **Antes** dela, escreva um link interno `<a href="#como-participar">`.
6. **Classes.** Aplique as classes que **já existem** no `style.css`, com o atributo `class` (tabela abaixo). Atualize com `F5` e compare: a página muda sem você escrever nenhum CSS.
7. **Extra:** encontre e corrija **4 erros** no trecho mais abaixo.

### Classes que já existem no `style.css`

| Classe | Onde usar | O que muda |
|---|---|---|
| `topo` | no `header` | faixa azul com o título em branco (o `h1` do cabeçalho fica grande) |
| `conteudo` | no `main` | centraliza o conteúdo e limita a largura |
| `destaque` | no parágrafo de apresentação | fundo amarelo claro e barra ao lado |
| `cartao` | em cada `section` | caixa branca com borda |
| `etiqueta` | em um `span` dentro de uma seção | selo amarelo (ex.: "Aviso") |
| `saida` | em um `p` de recado | caixa azul clara |
| `rodape` | no `footer` | faixa com o texto do rodapé |

## Resultado esperado

- Na aba do Firefox aparece **Mostra Científica 2027**.
- Sem classes (até a etapa 5), a página é simples: texto preto no fundo branco, a lista com bolinhas e a imagem do cartaz.
- Com as classes (etapa 6), a página ganha faixa azul no topo, o parágrafo de apresentação em amarelo, as seções em cartões brancos e o rodapé.
- A imagem mostra um cartaz azul com "Mostra Científica 2027".
- O link interno leva até a seção "Como participar".

## Tabela de teste

| O que fazer | O que deve acontecer |
|---|---|
| Atualizar a página com `F5` | As mudanças aparecem. Se nada mudou, você esqueceu de salvar (`Ctrl` + `S`). |
| Olhar a aba do Firefox | Mostra o texto do `title`. |
| Clicar no link interno | A página rola até a seção "Como participar". |
| Clicar no link externo | O Firefox abre a página do MDN. |
| Trocar o nome do arquivo no `src` (por exemplo, `mostra2.svg`) e atualizar | A imagem some e aparece o texto do `alt`. Volte para `mostra.svg` depois. |
| Apagar só a aspa de fechamento de um atributo (por exemplo, em `class="destaque"`) e atualizar | Parte do conteúdo some da página: o navegador continua lendo o valor do atributo até achar a próxima aspa. Coloque a aspa de volta. |

## Extra: corrigir 4 erros

Copie o trecho abaixo para dentro do `main`, depois da última seção, atualize a página e veja o que está estranho. Quatro coisas estão erradas. Corrija as quatro.

```html
<section id="equipes">
  <h2>Equipes da <strong>Mostra</h2>
  <p>Conheça quem <em><a href="#projetos">participa</em></a> dos projetos.</p>
  <img src="mostra.svg">
  <a href="#como-participar>Como participar</a>
</section>
```

Pista: um erro é de tag **não fechada**, um é de **aninhamento**, um é de **atributo obrigatório que falta** e um é de **aspas**.

## Conferência (5 min)

- [ ] A página abre no Firefox sem nada quebrado.
- [ ] Consigo apontar uma **tag**, um **atributo** e um exemplo de **aninhamento** na minha página.
- [ ] A imagem tem `alt` e o link tem um texto que explica o destino.
- [ ] A seção tem `id` e o link interno funciona.
- [ ] Sei dizer a diferença entre `id` e `class`.

## Erros comuns

| O que aparece | Causa provável |
|---|---|
| A página toda ficou em negrito ou itálico | Uma tag `strong` ou `em` ficou **sem fechamento**. |
| O link interno não faz nada | O `id` da seção e o texto depois do `#` estão diferentes, ou falta o `#`. |
| A imagem não aparece e surge o texto do `alt` | Nome do arquivo no `src` diferente do nome real (maiúsculas contam). |
| O conteúdo aparece sem cores nem cartões | Faltou a classe, ou o nome dela está com erro de digitação. |
| Acentos com símbolos estranhos | Falta `<meta charset="UTF-8">` no `head` ou o arquivo não foi salvo em UTF-8. |
| A página ficou toda em branco | O `title` ficou **sem fechamento** (falta o `</title>`): o navegador trata tudo o que vem depois como texto do título, e a aba fica com um título enorme. |

## Ligação com as próximas aulas

Na **aula 00.2** você continua esta página e monta um formulário. Da **aula 01** em diante, o HTML vem pronto e o JavaScript passa a dar vida à página.
