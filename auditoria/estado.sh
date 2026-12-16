#!/usr/bin/env bash
# Actualiza el estado de uno o más documentos y regenera auditoria/PROGRESO.md
# Uso: ./auditoria/estado.sh <ESTADO> <bitacora> <doc> [doc...]
set -euo pipefail
cd "$(dirname "$0")/.."

estado="${1:?estado}"; bitacora="${2:?bitacora}"; shift 2

for doc in "$@"; do
  tmp=$(mktemp)
  awk -v d="$doc" -v e="$estado" -v b="$bitacora" 'BEGIN{FS=OFS="\t"} $1==d{$2=e;$3=b} {print}' auditoria/estado.tsv > "$tmp"
  mv "$tmp" auditoria/estado.tsv
done

{
  echo "# Progreso de la auditoría"
  echo
  echo "Actualizado por el orquestador. Una fila por documento."
  echo "Para el seguimiento actual, consulta [PENDIENTES.md](PENDIENTES.md) y [CAMBIOS.md](CAMBIOS.md)."
  echo "Estados: PENDIENTE · EN_REVISION · SIN_CAMBIOS · CORREGIDO · ELIMINADO · REVISION_HUMANA"
  echo
  echo "| # | Documento | Estado | Bitácora |"
  echo "|---:|---|---|---|"
  awk -F'\t' '{printf "| %d | `%s` | %s | %s |\n", NR, $1, ($2==""?"PENDIENTE":$2), ($3==""?"—":"`"$3"`")}' auditoria/estado.tsv
} > auditoria/PROGRESO.md

echo "Actualizados: $*"
