#!/usr/bin/env bash
# Télécharge le fac-similé de Miller (40 Mo), volontairement absent de Git.
set -euo pipefail
cd "$(dirname "$0")/.."

URL="${TABULA_URL:-https://raw.githubusercontent.com/DodoRmeur1/TableDePeutinger/5762c04737299ffbd37c4de7c28b98e2c0f9460c/src/Tabula_Peutingeriana_Miller.jpg}"
SHA256="236558518e68455fbc9db70b22fa7a6fcb77c0142ab8bf885a77dc9e4a3146e8"
DEST="legacy/src/Tabula_Peutingeriana_Miller.jpg"

sha256() { if command -v sha256sum >/dev/null; then sha256sum "$1"; else shasum -a 256 "$1"; fi | cut -d' ' -f1; }

if [ -f "$DEST" ] && [ "$(sha256 "$DEST")" = "$SHA256" ]; then
  echo "Image déjà présente."
  exit 0
fi

TMP="$DEST.part"
trap 'rm -f "$TMP"' EXIT
curl --fail --location --show-error --output "$TMP" "$URL"
if [ "$(sha256 "$TMP")" != "$SHA256" ]; then
  echo "Erreur : l'empreinte de l'image ne correspond pas." >&2
  exit 1
fi
mv "$TMP" "$DEST"
echo "Image installée : $DEST"
