#!/usr/bin/env bash
# Verifica que cada referencia "archivo:línea" de una bitácora exista en ../baculo.
# Resuelve nombres de archivo sueltos (_form.html.erb) buscándolos en el repo.
# Uso: ./auditoria/verificar-evidencia.sh auditoria/lotes/<modulo>.md
set -uo pipefail

bitacora="${1:?Ruta de la bitácora}"
raiz="$(cd "$(dirname "$0")/.." && pwd)/.."
app="$raiz/baculo"
cache=$(mktemp)
find "$app/app" "$app/config" "$app/lib" "$app/db" "$app/vendor" -type f 2>/dev/null > "$cache"

grep -oE '`?[A-Za-z0-9_./-]+\.(rb|erb|js|jsx|ts|tsx|yml|rake|jbuilder|haml|slim|sql):[0-9]+(-[0-9]+)?`?' "$bitacora" \
| tr -d '`' | sort -u | while read -r ref; do
  archivo="${ref%%:*}"
  rango="${ref#*:}"
  ini="${rango%%-*}"

  # Normalizar rutas truncadas por el auditor: ".../x.erb", "/x.erb", "...x.erb"
  archivo="${archivo#...}"
  archivo="${archivo#/}"
  archivo="${archivo#...}"
  archivo="${archivo#/}"

  candidatos=()
  if [ -f "$app/$archivo" ]; then
    candidatos=("$app/$archivo")
  elif [ -f "$raiz/$archivo" ]; then
    candidatos=("$raiz/$archivo")
  else
    # resolver por nombre base + sufijo de ruta
    base=$(basename "$archivo")
    dir=$(dirname "$archivo")
    while IFS= read -r f; do
      if [ "$(basename "$f")" = "$base" ]; then
        if [ "$dir" = "." ] || [[ "$f" == *"/$dir/"* ]]; then
          candidatos+=("$f")
        fi
      fi
    done < "$cache"
  fi

  if [ ${#candidatos[@]} -eq 0 ]; then
    echo "FALTA  $archivo (citado como $ref)"
    continue
  fi

  ok=0
  for f in "${candidatos[@]}"; do
    lineas=$(wc -l < "$f" | tr -d ' ')
    if [ "$ini" -le "$lineas" ]; then ok=1; fi
  done
  if [ "$ok" -eq 0 ]; then
    echo "FUERA  $ref (ningún candidato llega a la línea $ini)"
  fi
done

rm -f "$cache"
echo "---"
echo "Verificación terminada."
