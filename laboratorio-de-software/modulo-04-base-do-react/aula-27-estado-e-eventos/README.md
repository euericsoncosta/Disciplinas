# Aula 27 – Estado e eventos: `useState`

**Módulo 04 · Base do React** · Tipo: aula

## Objetivo

Fazer a tela **mudar** quando o usuário clica ou digita, guardando valores em **estado** com `useState`.

## O que você vai editar nesta aula

| Arquivo | O que fazer |
|---|---|
| `meu-laboratorio/app-react/src/aulas/Aula27.jsx` | só este arquivo: faça as alterações da etapa 4 |
| `src/dados.js` | **não edite**: são os dados dos livros e dos alunos, no mesmo formato que a API devolve |
| `src/estilos.css` | **não edite**: o CSS já está pronto (tabela abaixo) |

Você **não escreve componente do zero** neste módulo: lê, prevê, altera e explica.

## Antes de começar

O `npm run dev` da aula 25 precisa estar rodando (se o terminal foi fechado, abra a pasta `meu-laboratorio/app-react` no VS Code e rode `npm run dev` de novo). Não rode `npm install` outra vez.

## Classes de CSS disponíveis nesta aula

| Classe | O que faz |
|---|---|
| `pagina` | área da página, com margem e largura máxima |
| `titulo` | título grande (`<h1>`) |
| `cartao` | caixa branca com borda (um cartão de livro) |
| `botao` | botão azul |
| `botao-secundario` | botão cinza (usada junto com `botao`) |
| `campo` | rótulo e campo de texto, um embaixo do outro |

## Compare com o que você já conhece

| Você já conhece | Agora no React |
|---|---|
| Uma variável `let exemplares = 3` muda, mas a tela já desenhada não percebe | `const [exemplares, setExemplares] = useState(3)`: ao chamar `setExemplares`, o React **desenha o componente de novo** com o valor novo |
| Desestruturação de vetor (aula 22): `const [a, b] = ...` | É a mesma coisa: o `useState` devolve um vetor com **o valor** e **a função que muda o valor** |
| Um botão que chama uma função quando é clicado | `<button onClick={emprestar}>`: passe o **nome** da função, sem parênteses |
| Ler o texto de um campo | `evento.target.value` dentro do `onChange` devolve o que está escrito no campo |

## 1. Ler

Abra o arquivo `Aula27.jsx` (pelo VS Code) **sem rodar nada ainda** e leia. Pontos de atenção:

1. `import { useState } from 'react';` traz o `useState`. Cada `useState` guarda **um** valor e começa com o valor entre parênteses (`useState(3)`).
2. `exemplares` é o valor de agora; `setExemplares` é a única forma de mudá-lo. Quem muda o estado **faz a tela ser desenhada de novo**.
3. `emprestar` e `devolver` são funções comuns. O `onClick={emprestar}` entrega a função ao botão, que a chama no clique.
4. Cada componente (`Exemplares`, `Favorito`, `Busca`) tem o **seu próprio estado**: clicar em um não mexe nos outros.
5. No `Favorito`, o estado é um texto (`'não'` ou `'sim'`) e um `if` decide o próximo valor.

Os trechos que mais importam:

- `const [exemplares, setExemplares] = useState(3);`
- `onClick={emprestar}`
- `const [favorito, setFavorito] = useState('não');`
- `onChange={(evento) => setBusca(evento.target.value)}`

## 2. Prever

Responda **por escrito** (no caderno ou em `meu-laboratorio/aula-27-previsoes.md`) **antes de rodar**. Escreva o texto exato que você acha que vai aparecer.

1. O que aparece em `Exemplares disponíveis` depois de clicar 3 vezes em **Emprestar**?
   Sua previsão: ______________________

2. E depois de clicar 4 vezes em **Emprestar**?
   Sua previsão: ______________________

3. O que aparece depois de clicar 2 vezes em **Devolver**?
   Sua previsão: ______________________

4. O que aparece em `Favorito:` depois de clicar 2 vezes em **Alternar favorito**? E depois de 1 clique?
   Sua previsão: ______________________

5. Você clica em **Emprestar**. O `Favorito` muda?
   Sua previsão: ______________________

6. O que aparece em `Você digitou:` se você escrever `Mar` no campo?
   Sua previsão: ______________________

## 3. Rodar e comparar

Com o `npm run dev` ligado, escolha **Aula 27** no menu do Firefox, e **confira cada previsão**. Onde errou, volte ao código e descubra **por que**: é aí que você aprende.

## 4. Alterar

Faça **uma alteração de cada vez**, salve (`Ctrl + S`), veja o resultado na página, e só então passe para a próxima. Se a página quebrar, desfaça a última alteração (`Ctrl + Z`) e leia a mensagem.

1. Troque o valor inicial de `useState(3)` para `useState(10)`.
   **Resultado esperado:** A página já abre com `Exemplares disponíveis: 10`.

2. Depois do botão **Devolver**, acrescente `<button className="botao" onClick={() => setExemplares(0)}>Zerar</button>`.
   **Resultado esperado:** Aparece um terceiro botão; clicar nele mostra `Exemplares disponíveis: 0`, mesmo depois de vários cliques em **Devolver**.

3. Em `emprestar`, troque `exemplares - 1` por `exemplares - 2`.
   **Resultado esperado:** Um clique em **Emprestar** passa de 3 para `1`.

4. No componente `Busca`, depois da linha `Você digitou`, acrescente `<p>Letras digitadas: {busca.length}</p>`.
   **Resultado esperado:** Ao escrever `Mar`, aparece `Letras digitadas: 3` (o `length` da aula 19 funciona também em texto).

## 5. Explicar

Escreva, **com as suas palavras** (sem copiar do README), a resposta de cada pergunta. Se não conseguir, é sinal de que falta ler esse trecho de novo. Na defesa oral do projeto, você vai fazer exatamente isto: explicar um trecho de código.

1. Por que usar `useState` e não uma variável `let`?

2. O que faz `setExemplares(exemplares - 1)`?

3. Por que se escreve `onClick={emprestar}` e não `onClick={emprestar()}`?

## Erros comuns

Cada mensagem abaixo foi gerada **no Firefox**, com o código das aulas. A mensagem mostra **o nome que está no código**: se você usar outro nome, a mensagem mostra o seu.

- **`Too many re-renders. React limits the number of renders to prevent an infinite loop.`** (console (erro)): Escreveu `onClick={emprestar()}`: a função foi chamada ao desenhar a tela, mudou o estado, desenhou de novo, e assim por diante. A página fica em branco.
- **`TypeError: invalid assignment to const 'exemplares'`** (console (erro), ao clicar): Tentou mudar o valor do estado direto (`exemplares = exemplares - 1;`) em vez de chamar `setExemplares`. O valor do estado é uma `const`.
- **`ReferenceError: useState is not defined`** (console (erro)): Faltou a linha `import { useState } from 'react';` no começo do arquivo. A página fica em branco.
- **`` You provided a `value` prop to a form field without an `onChange` handler. ``** (console (aviso)): O campo tem `value` mas ficou sem `onChange`. O campo trava: nada do que se digita aparece.

> Dica de leitura: a sobreposição vermelha do Vite mostra o **arquivo, a linha e a coluna** do erro de escrita. Erros de execução aparecem no **Console** do Firefox (`Ctrl + Shift + K`) **(conferir na tela)**.

**Onde isso aparece no projeto (módulo 06):** Todo o **formulário de login** (aula 34) e os **formulários de cadastro e edição** (aulas 38 e 39) guardam o que o usuário digita em estado, exatamente como o `Busca` deste arquivo.
