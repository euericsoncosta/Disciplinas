# Aula 61 – Eventos: o que são e os mais comuns

**Módulo 13 · Eventos**

## Objetivo

Entender o que é um evento, conhecer os mais comuns (`click`, `input`, `change`, `mouseover`, `keydown`) e escrever as funções que eles chamam.

## Conceito

**Evento** é algo que acontece na página: um clique, uma tecla, o mouse passando, um campo mudando. Quando o evento acontece, o navegador **chama a função** que foi ligada a ele.

### Você já usa eventos desde o módulo 08

No [módulo 08](../../modulo-08-formularios/), os botões vinham assim no HTML, e a gente chamou isso de **receita**:

```html
<button type="button" id="botaoNome" onclick="conferirNome()">Conferir nome</button>
```

Agora com nome e explicação:

- `click` é o **evento**: clicar no botão.
- `onclick` é o atributo que diz "**quando** acontecer o click…".
- `conferirNome()` é **o que fazer**: chamar a função `conferirNome`, escrita no `script.js`.

Ou seja: **quando** clicar neste botão, **chame** a função `conferirNome`. Este módulo é a explicação formal dessa receita.

### O botão "Executar" também era um evento

Nas aulas 05 a 36, você clicava em **Executar** para rodar o seu programa. Aquele botão é um **evento de clique que chama uma função**, igualzinho aos botões do módulo 08. Você usou um evento sem saber.

**Leitura opcional** (não tem exercício e não precisa decorar). Esta é uma versão **simplificada e comentada** do mecanismo do botão, para você reconhecer as três peças: o **elemento**, o **evento** de clique e a **função**.

```js
// ELEMENTO: o botão que está no topo da página
let botao = document.getElementById("botaoExecutar");

// FUNÇÃO: o que acontece a cada clique
function executarDeNovo() {
  location.hash = "executar";  // anota "executar" no endereço da página
  location.reload();           // recarrega a página; ao abrir com "executar" no endereço, ela roda o script.js
}

// EVENTO: "quando houver um clique no botão, chame a função"
// (a ligação pelo JavaScript, que você aprende na aula 63: sem parênteses)
botao.onclick = executarDeNovo;
```

O trecho de verdade, que estava no fim do `index.html`, é um pouco maior (ele também carrega o `script.js` depois da recarga), mas as três peças são essas.

### Os eventos mais comuns

| Evento | Atributo no HTML | Acontece quando… |
|---|---|---|
| `click` | `onclick` | clica no elemento |
| `input` | `oninput` | o texto do campo muda, a cada letra digitada ou apagada |
| `change` | `onchange` | o campo mudou **e** a pessoa saiu dele (ou apertou Enter) |
| `mouseover` | `onmouseover` | o mouse entra em cima do elemento |
| `keydown` | `onkeydown` | uma tecla é apertada, com o cursor no campo |

O nome do atributo é sempre **`on` + nome do evento**.

`input` x `change`: os dois falam de campo que mudou. O `input` acontece **a cada letra**; o `change` só **uma vez**, quando a pessoa termina e sai do campo.

### Eventos nos sites que você usa

| Situação | Evento |
|---|---|
| Curtir uma foto: o número de curtidas aumenta | `click` |
| Abrir o menu (☰) no celular | `click` |
| Validar um campo enquanto digita ("a senha precisa de 8 caracteres") | `input` |
| Escolher a cidade e o frete ser recalculado quando sai do campo | `change` |
| Uma dica aparece ao passar o mouse sobre um ícone | `mouseover` |
| Apertar Enter para enviar a mensagem | `keydown` |

### Funções que guardam valor entre um evento e outro

Para contar cliques, a variável fica **fora** da função:

```js
let curtidas = 0;          // criada uma vez, quando a página abre
function curtir() {
  curtidas = curtidas + 1; // a cada clique, aumenta
}
```

Se `let curtidas = 0;` ficar **dentro** da função, ela volta a 0 a cada clique.

## Passo a passo

1. Abra a pasta `aula-61-o-que-e-evento` no VS Code e o `index.html` no navegador, com o console aberto (`F12`).
2. A página já tem o **Laboratório de eventos**: cada elemento já está ligado, no HTML, a uma função do `script.js`. Por enquanto, cada função só escreve "Evento ... aconteceu".
3. **Passo 1:** faça cada evento acontecer e veja **qual** caixa muda e **quando**. Repare que o `change` do campo Cidade só acontece quando você sai do campo.
4. Passos 2 a 6: complete cada função, trocando o aviso pelo que o comentário pede.
5. **Teste:** faça cada evento acontecer várias vezes; deixe os campos vazios.

## Resultado esperado na página

| Caixa (id) | Depois de… | Aparece |
|---|---|---|
| `totalCurtidas` | clicar 3 vezes em **Curtir** | `Curtidas: 3` |
| `contagemLetras` | digitar `Ana` no Apelido | `Apelido: Ana (3 letras)` (muda a cada letra) |
| `cidadeConfirmada` | digitar `Horizonte` na Cidade **e sair do campo** | `Cidade confirmada: Horizonte` |
| `cidadeConfirmada` | apagar a cidade e sair do campo | `Nenhuma cidade informada` |
| `passagensMouse` | passar o mouse 2 vezes sobre a área | `O mouse passou aqui 2 vez(es)` |
| `teclasApertadas` | digitar `Ana` no campo de teclas | `Teclas apertadas: 3` |

## Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| A contagem fica sempre em `1` | A variável foi criada **dentro** da função (`let curtidas = 0;` lá dentro): volta a 0 a cada evento. |
| A caixa da Cidade não muda enquanto digita | Correto: o `change` só acontece ao **sair** do campo. Clique fora ou aperte Enter. |
| Ao fazer o evento, o console mostra `ReferenceError: curtir is not defined` | A função foi apagada ou o nome mudou: tem de ser **igual** ao do atributo no HTML. |
| Aparece `[object HTMLInputElement]` na caixa | Faltou o `.value` ao ler o campo. |
