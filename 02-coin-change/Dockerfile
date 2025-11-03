# Usar imagem oficial do Node.js
FROM node:20-alpine

# Definir diretório de trabalho
WORKDIR /app

# Copiar arquivos de dependências
COPY package*.json ./
COPY tsconfig.json ./

# Instalar dependências
RUN npm install

# Copiar código fonte
COPY solution.ts ./

# Compilar TypeScript
RUN npx tsc

# Comando padrão (será sobrescrito pelo runner.yml)
CMD ["node", "dist/solution.js"]

