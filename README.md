# Disciplinas

Repositório para organizar as aulas das minhas disciplinas, com os materiais de **pré-aula** e **pós-aula** de cada encontro.

## Estrutura

```
disciplinas/
└── <nome-da-disciplina>/
    ├── README.md                 # ementa, cronograma, avaliação
    └── aulas/
        └── aula-01-<tema>/
            ├── README.md         # plano da aula (objetivos, roteiro)
            ├── pre-aula/         # o que o aluno faz ANTES (leituras, vídeos, aquecimento)
            ├── material/         # o que é usado DURANTE a aula (slides, códigos, exemplos)
            └── pos-aula/         # o que o aluno faz DEPOIS (exercícios, gabaritos, revisão)
_modelo/                          # modelos copiados ao criar uma nova aula
nova-aula.sh                      # script para criar uma aula a partir do modelo
```

## Criar uma nova aula

```bash
./nova-aula.sh <disciplina> <numero> "<tema>"
```

Exemplo:

```bash
./nova-aula.sh logica-de-programacao 3 "Estruturas condicionais"
```

Isso cria `disciplinas/logica-de-programacao/aulas/aula-03-estruturas-condicionais/` com os arquivos-modelo já preenchidos com o número e o tema. Se a disciplina ainda não existir, o `README.md` dela também é criado.

## Convenções

- Nomes de pastas em minúsculas, sem acento, com hífens (`logica-de-programacao`).
- Aulas numeradas com dois dígitos (`aula-01`, `aula-02`, …) para manter a ordem.
- Gabaritos ficam em `pos-aula/`, em arquivo separado da lista de exercícios.
