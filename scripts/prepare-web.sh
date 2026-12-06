#!/usr/bin/env bash
# Prepara a pasta www antes de publicar o site ou compilar o app:
#  - grava www/config.js com a URL e a chave pública do Supabase, se estiverem definidas
#    como variáveis do repositório (SUPABASE_URL e SUPABASE_ANON_KEY);
#  - troca o número de versão do service worker, para o site atualizar nos aparelhos.
set -euo pipefail
cd "$(dirname "$0")/.."
if [ -n "${SUPABASE_URL:-}" ] && [ -n "${SUPABASE_ANON_KEY:-}" ]; then
  node -e '
    const c={SUPABASE_URL:process.env.SUPABASE_URL.trim(),SUPABASE_ANON_KEY:process.env.SUPABASE_ANON_KEY.trim()};
    require("fs").writeFileSync("www/config.js","window.TRILHA_CONFIG = "+JSON.stringify(c,null,2)+";\n");
  '
  echo "config.js gravado com as variáveis do repositório."
else
  echo "Aviso: SUPABASE_URL e SUPABASE_ANON_KEY não definidas. Mantendo www/config.js como está."
fi
BUILD="${GITHUB_SHA:-local}"
sed -i "s/__BUILD__/${BUILD:0:8}/" www/sw.js
