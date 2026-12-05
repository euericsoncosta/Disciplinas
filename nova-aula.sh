#!/usr/bin/env bash
# Cria uma nova aula a partir de _modelo/.
# Uso: ./nova-aula.sh <disciplina> <numero> "<tema>"
set -euo pipefail

if [ $# -lt 3 ]; then
  echo "Uso: $0 <disciplina> <numero> \"<tema>\"" >&2
  exit 1
fi

raiz="$(cd "$(dirname "$0")" && pwd)"

slug() {
  echo "$1" \
    | sed -e 's/á/a/g; s/à/a/g; s/â/a/g; s/ã/a/g; s/ä/a/g; s/Á/a/g; s/À/a/g; s/Â/a/g; s/Ã/a/g; s/Ä/a/g; s/é/e/g; s/è/e/g; s/ê/e/g; s/ë/e/g; s/É/e/g; s/È/e/g; s/Ê/e/g; s/Ë/e/g; s/í/i/g; s/ì/i/g; s/î/i/g; s/ï/i/g; s/Í/i/g; s/Ì/i/g; s/Î/i/g; s/Ï/i/g; s/ó/o/g; s/ò/o/g; s/ô/o/g; s/õ/o/g; s/ö/o/g; s/Ó/o/g; s/Ò/o/g; s/Ô/o/g; s/Õ/o/g; s/Ö/o/g; s/ú/u/g; s/ù/u/g; s/û/u/g; s/ü/u/g; s/Ú/u/g; s/Ù/u/g; s/Û/u/g; s/Ü/u/g; s/ç/c/g; s/Ç/c/g; s/ñ/n/g; s/Ñ/n/g' \
    | tr '[:upper:]' '[:lower:]' | sed -E 's/[^a-z0-9]+/-/g; s/^-+|-+$//g'
}

disciplina="$(slug "$1")"
num="$(printf '%02d' "$((10#$2))")"
tema="$3"
destino="$raiz/disciplinas/$disciplina/aulas/aula-$num-$(slug "$tema")"

if compgen -G "$raiz/disciplinas/$disciplina/aulas/aula-$num-*" >/dev/null; then
  echo "Já existe uma aula $num em $disciplina." >&2
  exit 1
fi

preencher() {
  sed -i -e "s|{{NUM}}|$num|g" -e "s|{{TEMA}}|$tema|g" -e "s|{{DISCIPLINA}}|$1|g" "$2"
}

if [ ! -f "$raiz/disciplinas/$disciplina/README.md" ]; then
  mkdir -p "$raiz/disciplinas/$disciplina"
  cp "$raiz/_modelo/disciplina.md" "$raiz/disciplinas/$disciplina/README.md"
  preencher "$disciplina" "$raiz/disciplinas/$disciplina/README.md"
fi

mkdir -p "$(dirname "$destino")"
cp -r "$raiz/_modelo/aula" "$destino"
find "$destino" -name '*.md' | while read -r f; do preencher "$disciplina" "$f"; done

echo "Aula criada em: ${destino#$raiz/}"
