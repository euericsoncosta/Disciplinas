# Aula 10 – Precedência, cálculo de IMC e imprimir dados no HTML

**Módulo 03 · Operadores matemáticos e saída no HTML**

## Objetivo

Saber em que ordem o JavaScript resolve uma conta, usar parênteses para mudar essa ordem, calcular o IMC e, pela primeira vez, mostrar o resultado **na página** em vez de no console.

## Conceito

### Precedência

Numa conta com vários operadores, o JavaScript segue esta ordem:

1. `( )` parênteses
2. `**` potência
3. `*` `/` `%` multiplicação, divisão e resto
4. `+` `-` soma e subtração

No mesmo nível, a conta vai da esquerda para a direita.

- `2 + 3 * 4` dá `14`: primeiro `3 * 4`, depois `+ 2`.
- `(2 + 3) * 4` dá `20`: o parêntese vem primeiro.
- **Média:** `7 + 8 + 9 / 3` dá `18`, porque só o 9 foi dividido. A média certa é `(7 + 8 + 9) / 3`, que dá `8`.

### IMC

O **Índice de Massa Corporal** é o peso dividido pela altura ao quadrado: `peso / altura ** 2`. Não precisa de parênteses, porque `**` é feito antes de `/`. Lembre: altura em metros, com **ponto** (`1.8`).

### Mostrar na página: a receita

> **Para mostrar um valor na página, use esta linha:**
>
> ```js
> document.getElementById("resultado").textContent = valor;
> ```
>
> - Troque `"resultado"` pelo `id` da caixa onde o valor deve aparecer. O `id` vai **entre aspas**.
> - Troque `valor` pela variável, número ou texto que quer mostrar.
> - Os `id` das caixas estão escritos na própria página, ao lado do nome de cada caixa.
>
> Por enquanto, use a linha como uma receita, do jeito que está. A explicação completa de como ela funciona vem no **Módulo 14 (DOM)**.

```js
let nome = "Maria";
document.getElementById("seuNome").textContent = nome;

let imc = 25;
document.getElementById("resultadoImc").textContent = `IMC: ${imc}`;
```

O `console.log` continua valendo para conferir valores enquanto você programa, mas a partir desta aula o resultado que vale é o que aparece na página.

## Passo a passo

1. Abra a pasta `aula-10-precedencia-e-imc` no VS Code e o `index.html` no navegador. As caixas azuis da página estão vazias.
2. No `script.js`, faça os passos 1 a 4, salvando (`Ctrl + S`) e atualizando (`F5`) a cada passo.
3. Copie a receita com cuidado: `getElementById` tem `I` maiúsculo e `d` minúsculo no final; `textContent` tem `C` maiúsculo.
4. Deixe o console aberto (`F12`): se a receita tiver erro, a mensagem aparece lá.

## Resultado esperado na página

| Caixa (id) | Aparece |
|---|---|
| `seuNome` | o seu nome, ex.: `Maria Eduarda da Silva` |
| `semParenteses` | `14` |
| `comParenteses` | `20` |
| `mediaErrada` | `Média: 18` |
| `mediaCerta` | `Média: 8` |
| `resultadoImc` | `IMC: 25` |

Com outro peso e outra altura, o IMC pode aparecer com muitas casas decimais (ex.: `IMC: 22.857142857142858`). Isso é normal.

## Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Console: `Uncaught TypeError: Cannot set properties of null (setting 'textContent')` | O `id` escrito no `script.js` **não existe** na página. Confira letra por letra, inclusive maiúsculas: `"mediacerta"` é diferente de `"mediaCerta"`. Esse erro também faz o script parar ali: as caixas seguintes ficam vazias. |
| Console: `Uncaught TypeError: document.getElementByID is not a function` | Erro de digitação em `getElementById`: o final é `Id`, com `d` minúsculo. |
| Console: `Uncaught ReferenceError: imc is not defined` | A variável foi usada antes de ser criada, ou foi escrita de outro jeito. |
| A caixa continua vazia e **não há erro** no console | `textContent` foi escrito errado (ex.: `textcontent`, `textContext`). O JavaScript não reclama, mas nada aparece. |
| Aparece `${imc}` escrito na caixa | Foram usadas aspas no lugar das crases. |
| A média deu 18 na caixa `mediaCerta` | Faltaram os parênteses em volta da soma. |
