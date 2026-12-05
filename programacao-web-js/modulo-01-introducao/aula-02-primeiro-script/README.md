# Aula 02 – Criando um projeto, script interno e externo, hello world

**Módulo 01 · Introdução e primeiro script**

## Objetivo

Entender como um projeto web é organizado, conhecer as duas formas de colocar JavaScript em uma página (interno e externo) e escrever o primeiro "Olá, mundo!".

## Conceito

- **Projeto web:** uma pasta com `index.html` (estrutura), `style.css` (aparência) e `script.js` (comportamento).
- **Script interno:** o código JavaScript fica dentro do HTML, entre `<script>` e `</script>`. Serve para coisas pequenas.
- **Script externo:** o código fica em um arquivo `.js` separado, e o HTML aponta para ele com `<script src="script.js"></script>`. É o jeito usado no dia a dia, porque deixa o código organizado. É o que vamos usar em todas as aulas.
- **Ordem de execução:** o navegador lê o HTML de cima para baixo. Um script que aparece antes no HTML roda antes.
- **Comentário:** uma linha que começa com `//` é ignorada pelo JavaScript. Serve para anotar e explicar o código.
- **`console.log` com vírgula:** `console.log("Idade:", 16)` mostra vários valores na mesma linha, separados por espaço.

```js
// isto é um comentário: o JavaScript ignora esta linha
console.log("Olá, mundo!");
console.log("Ano:", 2026);
```

## Passo a passo

1. Abra a pasta `aula-02-primeiro-script` no VS Code e veja os três arquivos do projeto.
2. Abra o `index.html` no navegador e o console (`F12` → aba **Console**). A mensagem do script interno já aparece.
3. No VS Code, olhe o final do `index.html` (só olhe, não altere): o `<script>` interno vem antes do `<script src="script.js">`.
4. No `script.js`, faça os passos 1 a 6, salvando (`Ctrl + S`) e atualizando a página (`F5`) a cada passo.

## Resultado esperado no console

As mensagens aparecem nesta ordem (os dados pessoais são os seus):

```
Mensagem do script INTERNO (escrito dentro do index.html)
Olá, mundo!
Mensagem do script EXTERNO (escrito no script.js)
Maria Eduarda da Silva
2º ano de Informática
Técnico em Informática
Idade: 16
Horizonte 2026
```

- A mensagem do **interno** aparece primeiro, porque ele vem antes no HTML.
- O comentário do passo 3 **não aparece** no console.

> Desafio rápido: escreva de propósito `console.log("teste"` sem fechar o parêntese, salve e atualize. Leia a mensagem vermelha no console. Depois corrija. Saber ler erros é parte do trabalho.
