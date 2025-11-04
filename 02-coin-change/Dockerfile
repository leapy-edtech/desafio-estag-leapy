# Usar imagem oficial do Node.js
FROM node:20-alpine

# Definir diretório de trabalho
WORKDIR /app

# Copiar arquivos de dependências
COPY package*.json ./
COPY tsconfig.json ./

# Instalar dependências
RUN npm install

# Definir NODE_PATH para que módulos sejam encontrados pelo harness
# (o harness.js precisa do módulo 'yaml' que está em node_modules)
ENV NODE_PATH=/app/node_modules

# Copiar código fonte
COPY solution.ts ./

# Copiar runner.yml para que o harness.js encontre em /app/runner.yml
# (o harness.js procura usando process.cwd(), que é /app)
COPY runner.yml ./

# Compilar TypeScript
RUN npx tsc

# Comando padrão (será sobrescrito pelo runner.yml)
CMD ["node", "dist/solution.js"]

