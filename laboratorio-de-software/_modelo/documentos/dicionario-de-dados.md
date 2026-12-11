# Dicionário de dados: (nome do sistema)

> Modelo da disciplina Laboratório de Software. Copie este arquivo para a
> sua pasta `meu-laboratorio` e troque cada texto entre parênteses.
> Repita a seção de tabela para cada tabela do modelo lógico.
> Apague estas linhas de aviso no final.

- **Tipos usados:** `INT` (número inteiro), `VARCHAR(n)` (texto de até n caracteres), `DECIMAL(p,c)` (número com c casas depois da vírgula), `DATE` (data), `DATETIME` (data e hora), `ENUM(...)` (um dos valores da lista)
- **Chave:** PK = chave primária; FK = chave estrangeira; único = não se repete
- **Obrigatório:** sim (não pode ficar vazio) ou não

## (nome da tabela)

(O que cada linha desta tabela representa.)

| Coluna | Tipo | Obrigatório | Chave | Descrição |
|---|---|:---:|---|---|
| id | INT | sim | PK | (código de quê) |
| (coluna) | (tipo) | (sim ou não) | (PK, FK → tabela.id, único ou vazio) | (o que guarda; regra, se houver) |
