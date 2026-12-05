# Aula 25 – while: criando um contador

**Módulo 06 · Repetição**

## Objetivo

Repetir um trecho de código com `while`, controlando a repetição com um contador, juntando várias linhas em uma caixa e reconhecendo um laço infinito.

## Conceito

- **`while (condição) { ... }`:** enquanto a condição for `true`, o bloco é executado de novo. Quando ela fica `false`, o laço termina.
- **Contador:** variável que muda a cada volta (`contador = contador + 1;`). É ela que faz a condição, um dia, ficar `false`.
- **Acumulador:** variável que vai juntando valores a cada volta, como uma soma (`soma = soma + numero;`) ou um texto (`texto = texto + contador + "\n";`).
- **Várias linhas na página:** junte o texto dentro do laço e escreva na caixa **uma vez**, depois do laço. O `"\n"` dentro das aspas é uma **quebra de linha**; as caixas da página já estão preparadas para mostrá-la.

```js
let contador = 1;
let texto = "";
while (contador <= 3) {
  texto = texto + contador + "\n";
  contador = contador + 1;
}
document.getElementById("contagem").textContent = texto;   // 1, 2 e 3, um por linha
```

> Você vai encontrar `contador++` em outros códigos: é um atalho para `contador = contador + 1`.

### Laço infinito

- **O que é:** um laço cuja condição **nunca** fica `false`. O navegador fica preso repetindo para sempre.
- **Como reconhecer:** a página fica em branco ou "carregando", não responde, e o navegador pode avisar que a página está lenta ou não responde.
- **Como sair:** **feche a aba** (`Ctrl + W`). Antes de abrir a página de novo, conserte o código no VS Code e salve; senão ela trava outra vez.
- **Causa mais comum:** esquecer de mudar o contador dentro do laço, ou mudar no sentido errado (somar quando deveria diminuir).

## Passo a passo

1. Abra a pasta `aula-25-while-contador` no VS Code e o `index.html` no navegador, com o console aberto (`F12`).
2. No `script.js`, faça os passos 1 a 3.
3. **Teste:** no passo 3, troque o `limite` para 10. No passo 2, troque `segundos` para 5.
4. No passo 4, só leia o código e descubra por que ele nunca termina.

## Resultado esperado na página

| Caixa (id) | Aparece |
|---|---|
| `contagem` | os números de 1 a 10, um por linha |
| `contagemRegressiva` | os números de 10 a 1, um por linha, e depois `Fim do intervalo!` |
| `somaNumeros` | `Soma de 1 a 100: 5050` (com limite 10: `Soma de 1 a 10: 55`) |

## Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| A página trava e não carrega | Laço infinito: o contador não muda dentro do laço, ou muda no sentido errado. Feche a aba, conserte e salve antes de abrir de novo. |
| Aparece só o último número | O texto foi **substituído** em vez de acumulado: o certo é `texto = texto + ...`, não `texto = contador`. |
| Os números aparecem todos grudados (`12345…`) | Faltou o `"\n"` no texto. |
| A caixa mostra só `10` ou fica vazia | O `getElementById` ficou **dentro** do laço e o texto não foi acumulado, ou a variável foi recriada com `let` dentro do laço. |
| Aparece `\n` escrito na caixa | A barra foi digitada ao contrário (`/n`) ou fora das aspas. |
