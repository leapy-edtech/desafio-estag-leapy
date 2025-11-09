# Desafio 01 — Interface de Talentos

Construa uma interface com lista de talentos, filtros e paginação usando os dados do Postgres/Directus deste projeto (bônus por usar Next.js).

Você deve fornecer instruções claras de como rodar o projeto (back + front). Sem essas instruções, o projeto não será avaliado.

## Objetivo

- Listagem de talentos com:
  - Barra de busca por `directus_users.email` (via join com `talents.user_id -> directus_users.id`)
  - Filtros (quanto mais, melhor pontuação):
    - `department`, `current_status`, `pdi_plan_ready`, `orchestrator_state`
    - intervalo `start_date`/`end_date`
    - `leader_id`, `target_role_id`
  - Ordenação: por `date_updated` (desc) e opcionalmente outras
  - Paginação server-side
- Exibir contagem de resultados, estado de carregamento e erros
- Responsividade e acessibilidade

## Stack

- Backend de dados: Postgres + Directus (fornecidos via docker-compose)
- Frontend: livre (bônus: Next.js + TypeScript)
- Integração: usar API REST/GraphQL do Directus ou um BFF (ex.: Next.js Route Handlers)

## Como rodar localmente

### Pré-requisitos

- **Docker** e **Docker Compose** instalados
- **Node.js** 18+ e **npm** (ou yarn/pnpm) instalados
- Portas disponíveis: `3000` (frontend), `8055` (Directus), `5432` (PostgreSQL)

### 1. Setup do Backend (Directus + PostgreSQL)

1. Navegue até o diretório do backend:

```bash
cd directus
```

2. Copie o arquivo de exemplo de variáveis de ambiente:

```bash
cp .env.example .env
```

3. (Opcional) Edite o arquivo `.env` se precisar ajustar portas ou credenciais. As variáveis padrão são:

```env
POSTGRES_PASSWORD=postgres
POSTGRES_USER=postgres
POSTGRES_DB=leapy
POSTGRES_PORT=5432
PORT=8055
KEY=supersecretkey
SECRET=supersecretsecret
PUBLIC_URL=http://localhost:8055
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=admin
CORS_ORIGIN=http://localhost:3000
```

4. Suba os serviços com Docker Compose:

```bash
docker compose -f docker-compose.yml up -d --build
```

5. Aguarde alguns segundos para o Directus iniciar completamente. O `schema.sql` e `seed.sql` serão aplicados automaticamente durante a inicialização do PostgreSQL.

6. Verifique se os serviços estão rodando:

```bash
docker compose -f docker-compose.yml ps
```

7. Acesse o painel administrativo do Directus em: http://localhost:8055
   - Email: `admin@example.com` (ou o valor de `ADMIN_EMAIL` no `.env`)
   - Senha: `admin` (ou o valor de `ADMIN_PASSWORD` no `.env`)

8. (Opcional) Registre as coleções manualmente no Directus executando o script SQL:

```bash
# Conecte-se ao container do PostgreSQL
docker exec -it leapy_pg psql -U postgres -d leapy

# Execute o script de registro de coleções
\i /path/to/register-collections.sql
```

Ou copie o conteúdo de `directus/seed/register-collections.sql` e execute no painel SQL do Directus.

### 2. Setup do Frontend (Next.js)

1. Navegue até o diretório do frontend:

```bash
cd frontend
```

2. Instale as dependências:

```bash
npm install
# ou
yarn install
# ou
pnpm install
```

3. Crie um arquivo `.env.local` na raiz do diretório `frontend` com as seguintes variáveis:

```env
NEXT_PUBLIC_DIRECTUS_URL=http://localhost:8055
NEXT_PUBLIC_DIRECTUS_TOKEN=
```

**Nota**: O `NEXT_PUBLIC_DIRECTUS_TOKEN` é opcional. Se você quiser usar autenticação, você pode obter um token estático no painel do Directus (Settings > Access Tokens). Para desenvolvimento local, você pode deixar vazio se as coleções estiverem públicas.

4. Inicie o servidor de desenvolvimento:

```bash
npm run dev
# ou
yarn dev
# ou
pnpm dev
```

5. Acesse a aplicação em: http://localhost:3000

### 3. Verificação

Após seguir os passos acima, você deve conseguir:

- ✅ Acessar o painel do Directus em http://localhost:8055
- ✅ Ver as coleções `talents`, `internship_leaders` e `target_roles` no Directus
- ✅ Acessar a interface de talentos em http://localhost:3000
- ✅ Ver a listagem de talentos com filtros, busca e paginação funcionando

### 4. Comandos Úteis

**Parar os serviços do backend:**
```bash
cd directus
docker compose -f docker-compose.yml down
```

**Ver logs do Directus:**
```bash
docker compose -f directus/docker-compose.yml logs -f directus
```

**Ver logs do PostgreSQL:**
```bash
docker compose -f directus/docker-compose.yml logs -f postgres
```

**Reiniciar os serviços:**
```bash
docker compose -f directus/docker-compose.yml restart
```

**Limpar volumes e recriar do zero:**
```bash
docker compose -f directus/docker-compose.yml down -v
docker compose -f directus/docker-compose.yml up -d --build
```

### 5. Estrutura do Projeto

```
01-interface-talent/
├── directus/              # Backend (Directus + PostgreSQL)
│   ├── docker-compose.yml  # Configuração Docker
│   ├── .env.example        # Exemplo de variáveis de ambiente
│   ├── seed/
│   │   ├── schema.sql     # Schema do banco de dados
│   │   ├── seed.sql       # Dados iniciais
│   │   └── register-collections.sql  # Script para registrar coleções
│   └── extensions/         # Extensions customizadas (opcional)
└── frontend/              # Frontend (Next.js)
    ├── app/               # App Router do Next.js
    │   ├── api/           # API Routes (BFF)
    │   ├── components/    # Componentes da página
    │   └── page.tsx       # Página principal
    ├── components/         # Componentes reutilizáveis
    ├── lib/               # Utilitários e helpers
    ├── hooks/             # React hooks customizados
    ├── types/             # Definições TypeScript
    └── .env.local         # Variáveis de ambiente (criar manualmente)
```

### 6. Solução de Problemas

**Problema: Frontend não consegue conectar ao Directus**
- Verifique se o Directus está rodando: `docker compose -f directus/docker-compose.yml ps`
- Verifique se `NEXT_PUBLIC_DIRECTUS_URL` no `.env.local` está correto
- Verifique os logs do Directus para erros

**Problema: CORS errors no console**
- Verifique se `CORS_ORIGIN` no `.env` do Directus inclui `http://localhost:3000`
- Reinicie o container do Directus após alterar variáveis de ambiente

**Problema: Coleções não aparecem no Directus**
- Execute o script `register-collections.sql` manualmente
- Verifique se as tabelas foram criadas: `docker exec -it leapy_pg psql -U postgres -d leapy -c "\dt"`

**Problema: Dados não aparecem**
- Verifique se o `seed.sql` foi executado: `docker exec -it leapy_pg psql -U postgres -d leapy -c "SELECT COUNT(*) FROM talents;"`
- Se necessário, recrie os containers: `docker compose -f directus/docker-compose.yml down -v && docker compose -f directus/docker-compose.yml up -d --build`

## Esquema e Dados

- Os schemas reais estão em `directus/seed/schema.sql`:
  - `public.talents`
  - `public.internship_leaders`
  - `public.target_roles`
  - (o Directus provisiona `directus_users`)
- Os dados fictícios devem ser gerados em `directus/seed/seed.sql` (~100 talentos, com relacionamentos válidos).

Observação: candidatos que não usarem Directus devem criar uma tabela de usuários compatível com o campo de busca por email (join por `user_id`).

## Directus — Dicas e Referências

- Documentação oficial: [Directus Documentation](https://directus.io/docs/)
- API: consulte os endpoints REST/GraphQL e autenticação (tokens) na doc.
- Busca por email: é comum expor o relacionamento com usuários via `fields=*,user_id.email`.
- CORS/ENV: ajuste `PUBLIC_URL`, tokens e origens conforme seu frontend.

## Extensions Customizadas (Opcional)

Você pode estender o Directus criando extensions customizadas no diretório `directus/extensions/`.

### Tipos de Extensions Disponíveis

- **API Endpoints**: [criar rotas API customizadas](https://directus.io/docs/guides/extensions/api-extensions/endpoints)
- **Event Hooks**: [executar código durante eventos](https://directus.io/docs/guides/extensions/api-extensions/hooks)
- **Bundles**: [agrupar múltiplas extensions](https://directus.io/docs/guides/extensions/bundles)

Consulte `directus/extensions/README.md` para instruções detalhadas sobre como criar e desenvolver extensions.

**Nota**: Extensions são opcionais mas são valorizadas na avaliação, especialmente para cenários que requerem lógica de backend customizada além da API padrão do Directus.

## Requisitos Técnicos

- Debounce na busca, paginação server-side, evitar N+1
- Tratamento de erros e estados vazios
- Qualidade de código, organização e documentação
- CORS e ENV configurados corretamente para integração frontend-backend

## Entrega

- Código + README com instruções claras de setup (back + front), variáveis de ambiente e scripts. Sem essas instruções, o projeto não será avaliado
- Abra um PR com descrição das decisões, trade-offs e, se possível, screenshots/GIFs

## Exemplos de Endpoints

Consulte `api/rest.http` para exemplos de filtros, paginação e join para buscar por email.
