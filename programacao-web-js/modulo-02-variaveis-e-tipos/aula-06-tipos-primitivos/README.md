# Aula 06 – Tipos primitivos, concatenação e interpolação

**Módulo 02 · Variáveis e tipos primitivos**

## Objetivo

Reconhecer os tipos String, Number e Boolean, mostrar o tipo de um valor com `typeof` e montar frases juntando texto e variáveis por concatenação e por interpolação.

## Conceito

- **String:** texto, sempre entre aspas: `"Maria"`. Até `"16"` entre aspas é texto.
- **Number:** número, sem aspas: `16`, `7.5` (a casa decimal usa **ponto**, não vírgula).
- **Boolean:** só dois valores, `true` (verdadeiro) e `false` (falso), sem aspas.
- **`typeof`:** mostra o tipo de um valor: `typeof "Maria"` dá `string`, `typeof 16` dá `number`, `typeof true` dá `boolean`.
- **O que vem do `prompt` é sempre texto:** mesmo que a pessoa digite `2010`, o `typeof` mostra `string`. Fazer conta com esse valor exige uma conversão, que fica para a aula 09.
- **Concatenação (`+`):** junta textos. Os espaços precisam estar dentro das aspas: `"Aluno: " + nome`.
- **Texto + número:** quando um dos lados do `+` é texto, o JavaScript **junta** em vez de somar. `"10" + 5` dá `105`.
- **Interpolação:** o texto vai entre **crases** (`` ` ``) e cada variável entra dentro de `${ }`. É mais fácil de ler que a concatenação.
- **Crase no teclado ABNT2:** tecla ao lado do `P`, com `Shift`, e depois `Espaço`.

```js
let nome = "Maria";
let idade = 16;

console.log("Aluno: " + nome + ", " + idade + " anos");   // concatenação
console.log(`Aluno: ${nome}, ${idade} anos`);             // interpolação
// as duas linhas mostram: Aluno: Maria, 16 anos
```

## Passo a passo

1. Abra a pasta `aula-06-tipos-primitivos` no VS Code e o `index.html` no navegador, com o console aberto (`F12` → aba **Console**).
2. No `script.js`, faça os passos 1 a 9, salvando (`Ctrl + S`) e clicando em **Executar** a cada passo. Nos passos 1 e 9 uma janela de pergunta aparece: clique em **OK** para aceitar o valor sugerido ou digite o seu.
3. Nos passos 4 e 5, preste atenção aos espaços dentro das aspas.
4. A idade fica escrita no código, sem aspas, para ser um `number`. No passo 9 você vê por que não vem do `prompt`.

## Resultado esperado no console

Com os valores sugeridos aceitos (se você digitar outros, aparecem os seus):

```
Maria
16
true
string
number
boolean
Aluno: Maria
Idade: 16 anos
Olá, Maria! Você tem 16 anos.
Matriculado: true
105
15
2010
string
```

No passo 8, `"10" + 5` **junta** (`105`) e `10 + 5` **soma** (`15`). No passo 9, o `2010` digitado chega como `string`.

## Erros comuns na entrada

| O que acontece | O que costuma ser |
|---|---|
| No passo 9, o console mostra `null` e depois `object` | Você clicou em **Cancelar**. Sem resposta, o `prompt` devolve `null`, e o `typeof` de `null` mostra `object` (um jeito estranho do JavaScript de dizer "nada"). |
| No passo 9, o console mostra uma linha em branco e depois `string` | Você clicou em **OK** com o campo vazio: o valor é um texto vazio, que também é `string`. |
| No passo 9, o `typeof` mostra `string` mesmo digitando só números | É assim mesmo: o `prompt` **sempre** devolve texto. |

> Apareceu `${nome}` escrito na tela, em vez do nome? Você usou aspas no lugar das crases.

> **O programa parou de perguntar?** Foi a caixa de impedir novas janelas do Firefox (veja a [aula 05](../aula-05-variaveis/README.md#o-programa-parou-de-perguntar)). Feche a aba e abra a página de novo.
