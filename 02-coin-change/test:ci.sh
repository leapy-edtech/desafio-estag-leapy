#!/bin/bash
# Script que testa EXATAMENTE como o workflow do GitHub Actions executa
# SEM workarounds - para verificar se funcionaria no CI real

set -e

echo "🧪 Testando EXATAMENTE como o workflow do GitHub Actions..."
echo "   (Sem workarounds - se falhar aqui, vai falhar no CI)"
echo ""

# Cores
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m'

WORK_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$WORK_DIR"

# Build da imagem (igual ao CI)
echo "1️⃣ Construindo imagem Docker (como o CI faz)..."
IMAGE_NAME="coin-change-candidate"
if ! docker build -t "$IMAGE_NAME" . > /dev/null 2>&1; then
    echo -e "${RED}❌ Falha ao construir imagem${NC}"
    exit 1
fi
echo -e "${GREEN}✅ Imagem construída${NC}"
echo ""

# Executar EXATAMENTE como o workflow do CI
echo "2️⃣ Executando testes EXATAMENTE como o workflow do CI..."
echo "   Comando: docker run --rm -v tests:/tests:ro -v runner.yml:/runner.yml:ro ..."
echo ""

# Comando EXATO do workflow do CI
WORKFLOW_COMMAND="docker run --rm \
  -v \"\$PWD/tests:/tests:ro\" \
  -v \"\$PWD/runner.yml:/runner.yml:ro\" \
  coin-change-candidate \
  sh -lc \"node -e 'process.exit(0)' >/dev/null 2>&1 || apk add --no-cache nodejs npm >/dev/null 2>&1 || true; \
  node /tests/harness.js || (echo \\\"Falha no harness. Verifique contrato de I/O e runner.yml\\\" >&2; exit 1)\""

# Executar o comando
if eval "$WORKFLOW_COMMAND" 2>&1; then
    echo ""
    echo -e "${GREEN}✅✅✅ SUCESSO!${NC}"
    echo ""
    echo "   Se passou aqui, deve passar no CI do GitHub Actions também!"
    echo "   (Assumindo que o workflow do repositório está configurado corretamente)"
    exit 0
else
    EXIT_CODE=$?
    echo ""
    echo -e "${RED}❌❌❌ FALHOU!${NC}"
    echo ""
    echo "   Se falhou aqui, vai falhar no CI do GitHub Actions também."
    echo ""
    echo "   Possíveis causas:"
    echo "   1. Módulo 'yaml' não encontrado → Dockerfile precisa de ENV NODE_PATH"
    echo "   2. runner.yml não encontrado → Workflow precisa montar em /app/runner.yml"
    echo "   3. Outro erro → Veja os logs acima"
    echo ""
    echo "   💡 Dica: Execute 'npm run validate-ci' para ver a versão com workarounds"
    exit $EXIT_CODE
fi

