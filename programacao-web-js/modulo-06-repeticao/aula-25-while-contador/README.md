# Aula 25 – while: criando um contador

**Módulo 06 · Repetição**

## Objetivo

Repetir um trecho de código com `while`, controlando a repetição com um contador, juntando várias linhas em uma caixa, usando um limite digitado pela pessoa (sempre conferido **antes** do laço) e reconhecendo um laço infinito.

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

### A pergunta vem antes do laço

Quando o limite do laço é digitado pela pessoa, o programa **pergunta e confere primeiro**; o laço só roda se a resposta for válida. É a mesma forma das aulas 17 a 24, com um **teto** a mais:

```js
let respostaQuantos = prompt("Digite até que número contar (de 0 a @TETO@, exemplo 10):", "10");
let quantos = Number(respostaQuantos);
let quantosValido = respostaQuantos !== null && respostaQuantos !== "" && quantos >= 0 && quantos <= @TETO@;
```

A validação ganha um **teto**: `&& numero <= 100`. Sem ele, alguém digitando `1000000` faria o laço montar um texto gigante e a aba travar. Por isso, **nos laços a conferência vem antes do laço**: `if (valido) { laço } else { aviso }`. Nas aulas do Módulo 05 o aviso era escrito *por cima* do resultado; com laço isso não serve, porque o laço já teria rodado com o valor ruim.

```js
if (quantosValido) {
  while (contador <= quantos) {
    // ...
  }
  document.getElementById("contagem").textContent = texto;
} else {
  document.getElementById("contagem").textContent = "Número inválido";
}
```

| O que a pessoa faz | O que o programa vê | Passa na validação? |
|---|---|:---:|
| digita `10` | `"10"` → `10` | sim |
| digita `0` | `0` (o laço não roda nenhuma vez) | sim |
| digita `100` | `100` (o teto) | sim |
| digita `101` | `101` (`101 <= 100` é `false`) | não |
| digita `10,5` (vírgula) | `NaN` | não |
| digita `abc` | `NaN` | não |
| deixa vazio e aperta **OK** | `""` | não |
| aperta **Cancelar** | `null` | não |
| digita `-3` | `-3` | não |

**Limite conhecido:** número com ponto (`7.5`) passa na validação, e o laço conta até 7. Não vamos tratar isso.

### Prompt dentro do laço: só neste exemplo

No passo 4 você vai ver o efeito de colocar o `prompt` **dentro** do laço: **uma janela de pergunta abre a cada volta**. Aqui são só 2 voltas, fixas no código. Com um limite digitado pela pessoa, seriam dezenas de janelas em sequência e o aluno ficaria preso respondendo (ou fechando) uma a uma. **Regra: o `prompt` fica antes do laço, e o laço usa a resposta.** Este é o único exemplo de `prompt` dentro de laço do curso. Se alguém apertar **Cancelar** em uma das janelas, o texto `null` entra na lista (`1. null`).

### Laço infinito

- **O que é:** um laço cuja condição **nunca** fica `false`. O navegador fica preso repetindo para sempre.
- **Como reconhecer:** a página **para de responder** (não rola e não clica), o computador esquenta e o ventilador acelera. O Firefox pode mostrar, no alto da página, um aviso de que ela está deixando o navegador lento *(conferir na tela)*.
- **Como sair:** **feche a aba** (`Ctrl + W`); se o Firefox mostrar o aviso de página lenta, escolha **parar** a página. Antes de abrir a página de novo, conserte o código no VS Code e salve; senão ela trava outra vez.
- **Causa mais comum:** esquecer de mudar o contador dentro do laço, ou mudar no sentido errado (somar quando deveria diminuir).

## Passo a passo

1. Abra a pasta `aula-25-while-contador` no VS Code e o `index.html` no navegador. O console fica aberto (`F12`) só para você ver erros.
2. No `script.js`, faça os passos 1 a 4. Salve e clique em **Executar** a cada passo. O passo 1 faz uma pergunta; o passo 4 faz duas.
3. **Teste:** no passo 3, troque o `limite` para 10. No passo 2, troque `segundos` para 5. No passo 1, clique em **Executar de novo** com os valores do roteiro.
4. No passo 5, só leia o código e descubra por que ele nunca termina.

## Resultado esperado na página

Aceitando os valores sugeridos (**OK** em todas as janelas):

| Caixa (id) | Aparece |
|---|---|
| `contagem` | os números de 1 a 10, um por linha |
| `contagemRegressiva` | os números de 10 a 1, um por linha, e depois `Fim do intervalo!` |
| `somaNumeros` | `Soma de 1 a 100: 5050` (com limite 10: `Soma de 1 a 10: 55`) |
| `listaConvidados` | `1. Ana` e `2. Ana`, um por linha |

### Roteiro de ramos a testar (passo 1)

Clique em **Executar de novo** e digite, em cada vez, um valor da tabela:

| Digite | Caixa `contagem` | Ramo |
|:---:|---|---|
| **OK** (10) | 1 a 10, um por linha | laço roda 10 vezes |
| `0` | vazia | fronteira: o laço **não roda nenhuma vez** |
| `1` | só `1` | uma volta |
| `100` | 1 a 100 | fronteira: o teto |
| `101` | Número inválido | passou do teto |
| `10,5` | Número inválido | vírgula |
| `abc` | Número inválido | texto |
| vazio + **OK** | Número inválido | vazio |
| **Cancelar** | Número inválido | `null` |

## Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| A página trava e não carrega | Laço infinito: o contador não muda dentro do laço, ou muda no sentido errado. Feche a aba, conserte e salve. |
| Aparece só o último número | O texto foi **substituído** em vez de acumulado: o certo é `texto = texto + ...`, não `texto = contador`. |
| Os números aparecem todos grudados (`12345…`) | Faltou o `"\n"` no texto. |
| A caixa mostra só `10` ou fica vazia | O `getElementById` ficou **dentro** do laço e o texto não foi acumulado, ou a variável foi recriada com `let` dentro do laço. |
| Aparece `\n` escrito na caixa | A barra foi digitada ao contrário (`/n`) ou fora das aspas. |
| A caixa `contagem` fica vazia com `0` | Não é erro: o laço não roda nenhuma vez. |
| Aparece `null` na lista de convidados | A janela foi fechada com **Cancelar**. |
| Console: `SyntaxError: missing ( before condition` | Faltaram os parênteses da condição: o certo é `while (contador <= quantos) {`. |
| Console: `ReferenceError: quantosValido is not defined` | Falta a linha que cria `quantosValido`, ou o nome foi escrito diferente. |
