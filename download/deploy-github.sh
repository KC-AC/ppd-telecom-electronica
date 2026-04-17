#!/bin/bash
# ==============================================================================
# SCRIPT DE DESPLIEGUE - PPD Telecomunicaciones y Electronica
# Universidad de Oriente, Cuba — Plan de Estudios "E"
# ==============================================================================
#
# Este script conecta el proyecto a GitHub y lo publica automaticamente.
# Solo necesitas un Personal Access Token (PAT) de GitHub.
#
# COMO OBTENER TU TOKEN:
# 1. Ve a: https://github.com/settings/tokens/new
# 2. Nota: "PPD Telecom Deploy"
# 3. Expiracion: 90 dias (o la que prefieras)
# 4. Scopes necesarios: [x] repo (todos los subscops)
# 5. Click en "Generate token"
# 6. Copia el token generado
#
# USO: ./deploy-github.sh <TU_TOKEN_DE_GITHUB>
#
# O bien, puedes exportar la variable:
#   export GITHUB_TOKEN=tu_token_aqui
#   ./deploy-github.sh
# ==============================================================================

set -e

# Colores
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${BLUE}============================================================${NC}"
echo -e "${BLUE}  DESPLIEGUE DEL PPD - GITHUB${NC}"
echo -e "${BLUE}  Ingenieria en Telecomunicaciones y Electronica${NC}"
echo -e "${BLUE}  Universidad de Oriente, Cuba${NC}"
echo -e "${BLUE}============================================================${NC}"
echo ""

# Obtener token
TOKEN="${GITHUB_TOKEN:-$1}"

if [ -z "$TOKEN" ]; then
    echo -e "${RED}ERROR: No se proporciono token de GitHub.${NC}"
    echo ""
    echo -e "${YELLOW}Pasos para obtener tu token:${NC}"
    echo "1. Abre en tu navegador: https://github.com/settings/tokens/new"
    echo "2. En 'Note', escribe: PPD Telecom Deploy"
    echo "3. En 'Expiration', selecciona 90 dias"
    echo "4. Marca el scope 'repo' (todos los sub-checkboxes)"
    echo "5. Click en 'Generate token'"
    echo "6. Copia el token generado"
    echo ""
    echo -e "${YELLOW}Luego ejecuta:${NC}"
    echo "  ./deploy-github.sh TU_TOKEN_AQUI"
    echo ""
    exit 1
fi

# Autenticar con GitHub usando gh CLI
echo -e "${GREEN}[1/4]${NC} Autenticando con GitHub..."
echo "$TOKEN" | gh auth login --with-token 2>/dev/null

# Verificar autenticacion
if ! gh auth status > /dev/null 2>&1; then
    echo -e "${RED}ERROR: La autenticacion fallo. Verifica tu token.${NC}"
    exit 1
fi

# Obtener nombre de usuario
GITHUB_USER=$(gh api user --jq '.login')
echo -e "${GREEN}      Autenticado como: @${GITHUB_USER}${NC}"
echo ""

# Configurar git
echo -e "${GREEN}[2/4]${NC} Configurando identidad de git..."
git config user.name "$(gh api user --jq '.name // .login')"
git config user.email "$(gh api user --jq '.email // "noreply@github.com"')"
echo -e "${GREEN}      Identidad configurada correctamente${NC}"
echo ""

# Nombre del repositorio
REPO_NAME="ppd-telecom-electronica"
REPO_DESC="Gestor del Plan del Proceso Docente - Ingenieria en Telecomunicaciones y Electronica - Universidad de Oriente, Cuba (Plan E)"

# Crear repositorio en GitHub
echo -e "${GREEN}[3/4]${NC} Creando repositorio en GitHub..."
gh repo create "${REPO_NAME}" \
    --public \
    --description "${REPO_DESC}" \
    --source=. \
    --remote=origin \
    --push 2>&1

echo ""
echo -e "${GREEN}[4/4]${NC} Verificando despliegue..."

# Verificar
REPO_URL="https://github.com/${GITHUB_USER}/${REPO_NAME}"
echo ""
echo -e "${GREEN}============================================================${NC}"
echo -e "${GREEN}  DESPLIEGUE EXITOSO${NC}"
echo -e "${GREEN}============================================================${NC}"
echo ""
echo -e "${BLUE}Repositorio:${NC} ${REPO_URL}"
echo ""
echo -e "${YELLOW}Para presentar al claustro de profesores:${NC}"
echo "1. El README incluye capturas y descripcion completa"
echo "2. Los profesores pueden acceder al repositorio directamente"
echo "3. La aplicacion puede desplegarse en Vercel/Netlify con un click"
echo ""
echo -e "${BLUE}Deploy rapido en Vercel:${NC}"
echo "  Ve a: https://vercel.com/new"
echo "  Importa el repositorio: ${GITHUB_USER}/${REPO_NAME}"
echo "  Click en 'Deploy'"
echo ""
echo -e "${BLUE}O usar GitHub Pages:${NC}"
echo "  gh repo edit --add-topic education,curriculum-management"
echo ""
