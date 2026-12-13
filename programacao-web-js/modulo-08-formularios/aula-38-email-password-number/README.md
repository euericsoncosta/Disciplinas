# Aula 38 – Formulário: email, password e number

**Módulo 08 · Formulários**

## Objetivo

Ler campos de e-mail, senha e número; **rever** `.length` e `Number()` (já vistos nas aulas 09 e 34) aplicados ao texto do formulário; e conferir o valor antes de usar, com a função `numeroValido`.

## Conceito

Os campos já estão prontos no `index.html`. Os trechos abaixo são só para leitura.

### `input type="email"`

```html
<label for="emailAluno">E-mail</label>
<input type="email" id="emailAluno">
```

Campo para e-mail. No celular, o teclado já mostra o `@`.

### `input type="password"`

```html
<label for="senhaAluno">Senha</label>
<input type="password" id="senhaAluno">
```

Esconde o que é digitado com bolinhas. **Nesta aula a senha é só um exemplo didático:** vamos contar quantos caracteres ela tem, **nunca** mostrar a senha na página. Login de verdade é feito no servidor, com cuidados de segurança que não fazem parte desta disciplina. Não digite uma senha que você usa de verdade.

### `input type="number"`

```html
<label for="primeiraNota">Nota 1</label>
<input type="number" id="primeiraNota" min="0" max="10" step="0.1">
```

Só aceita número e mostra setinhas. `min` e `max` são o menor e o maior valor das setinhas; `step` é de quanto em quanto elas andam.

### Revisão: `.value` sempre devolve texto, e `Number()`

Mesmo num campo `type="number"`, o `.value` devolve **texto**. E o `+` com texto **junta** em vez de somar:

```js
"2" + "3"                    // "23"  (juntou os textos)
Number("2") + Number("3")    // 5     (converteu e somou)
```

- Para fazer conta, converta com `Number()`.
- Cuidado: `Number("")` dá `0`. Um campo vazio viraria nota zero sem aviso. Por isso, **confira se o campo está vazio antes de converter**.
- No **Firefox**, você até consegue digitar letras num campo `type="number"`, mas o `.value` devolve vazio (`""`). Outros navegadores nem deixam digitar.
- No **Firefox**, o campo de número também aceita a **vírgula**: digitar `6,5` dá `.value` igual a `"6.5"`. Em outros navegadores a vírgula não é aceita e o `.value` vem vazio. Nos exemplos, use sempre o **ponto**. *(conferir na tela: o comportamento da vírgula no Firefox do laboratório, que está em português)*

### Revisão: `.length`, quantidade de caracteres

```js
"Horizonte".length   // 9
```

### Conferir antes de usar: `numeroValido` com `.value`

A função da [aula 34](../../modulo-07-funcoes/aula-34-funcoes-com-parametros/) serve aqui, agora recebendo o `.value` do campo:

```js
function numeroValido(resposta, minimo, maximo) {
  return resposta !== null && resposta !== "" && Number(resposta) >= minimo && Number(resposta) <= maximo;
}

let texto = document.getElementById("primeiraNota").value;
if (numeroValido(texto, 0, 10)) {
  // pode converter e calcular
}
```

**A mesma função serve.** Campo vazio devolve `""`, e **nunca** `null` (o `null` era o **Cancelar** do `prompt`). O teste `resposta !== null` continua ali, sempre verdadeiro, e não atrapalha; o que importa agora é `resposta !== ""`. Num campo `type="number"`, texto que não é número também vira `""`. Os mesmos limites conhecidos valem: resposta só com espaços (num campo de texto) vira `0`.

## Passo a passo

1. Abra a pasta `aula-38-email-password-number` no VS Code e o `index.html` no navegador, com o console aberto (`F12`).
2. No `script.js`, faça os passos 1 a 4.
3. No passo 3, faça **primeiro sem** `Number()` e veja o `"7" + "3"` virar `73`. Depois corrija.
4. **Teste:** notas 7 e 3; notas 6.5 e 8; uma nota vazia; notas 11 e -1; senha com 5 e com 10 caracteres.

## Resultado esperado na página

| Caixa (id) | Aparece |
|---|---|
| `emailCadastrado` | `E-mail cadastrado: ana@exemplo.com` (vazio: `Preencha o e-mail`) |
| `senhaConferida` | com `abc12`: `Senha fraca: 5 caracteres (use pelo menos 8)`; com `horizonte1`: `Senha com 10 caracteres` |
| `soma` | notas 7 e 3: sem `Number()`, `Soma: 73`; com `Number()`, `Soma: 10` |
| `mediaNotas` | notas 7 e 3: `Média: 5`; notas 6.5 e 8: `Média: 7.25`; uma vazia ou fora de 0 a 10: `Preencha as duas notas (de 0 a 10)` |

## Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Ao clicar, o console mostra `ReferenceError: mostrarEmail is not defined` | A função ainda não foi escrita, ou o nome no `script.js` é diferente do que está no `onclick` do botão. Maiúsculas e minúsculas contam. Abrir a página sem clicar não dá erro. |
| Console: `TypeError: can't access property "value", document.getElementById(...) is null` | O id dentro de `getElementById` não existe na página. Confira no `index.html`. |
| Aparece sempre vazio, mesmo depois de digitar | O `.value` foi lido **fora** da função, no começo do `script.js`: isso acontece quando a página abre, com os campos ainda vazios. Leia dentro da função. |
| Ao apertar Enter num campo, nada acontece | Correto: o formulário foi feito para não enviar nem recarregar a página. Use os botões. |
| `Soma: 73` com notas 7 e 3 | Faltou `Number()`: o `+` juntou os textos `"7"` e `"3"`. |
| `Soma: 73` mesmo com `Number()` | O `Number()` foi aplicado só no resultado: `Number(nota1 + nota2)` junta primeiro e converte depois. Converta **cada** nota. |
| Com um campo vazio, a média sai como se a nota fosse 0 | Faltou conferir antes de converter: `Number("")` dá `0`. |
| Console: `ReferenceError: numeroValido is not defined` | A função `numeroValido` não foi copiada, ou o nome na chamada é diferente. |
| Aparece `NaN` | `Number()` recebeu um texto que não é número. |
