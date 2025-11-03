# Desafio 01 - Interface de Talentos

Uma aplicação web moderna para gerenciamento e visualização de talentos organizacionais, desenvolvida com Next.js e Directus CMS.

---

## Parte 1 - Sobre o Projeto

### Visão Geral

A **Interface de Talentos** é uma plataforma completa para visualização e gestão de talentos dentro de uma organização. O sistema permite filtrar, buscar e analisar perfis de colaboradores através de uma interface intuitiva e responsiva, com suporte a tema claro/escuro.

### Funcionalidades Principais

#### Filtros Avançados

- **Busca por nome/email**: Pesquisa em tempo real com debounce.
- **Filtro por departamento**: Engineering, Desing, Product, Marketing e Operations neste projeto.
- **Filtro por status**: Ativo, Inativo, Aguardando Acesso, Concluído ou Pausado.
- **Filtro por orchestrator state**: Active, Pending, Blocked ou Reviewing
- **Filtro de match percentual**: Range que pode variar de 0% a 100%.
- **Filtros persistentes**: Sincronizados com URL para compartilhamento.

#### Visualização de Dados

- **Cards de talentos**: Design moderno com gradientes e animações.
- **Informações detalhadas**: Avatar, dados pessoais, graduação, cargo-alvo e líder.
- **Indicadores visuais**: Status com cores semânticas e badges.
- **Progress bars**: Visualização do match com cargo-alvo.
- **Responsividade**: Layout adaptativo (1-4 colunas conforme tela).

#### Experiência do Usuário

- **Tema claro/escuro**: Alternância suave com persistência.
- **Animações fluidas**: Hover effects, transições CSS.
- **Acessibilidade**: Contraste WCAG AA, semântica HTML.
- **Performance otimizada**: Server-side rendering, debounce de buscas.
- **Ícones Únicos**: Ícones pensados para cada ocasião.

### Arquitetura

```
01-interface-talent/
├── desafio-interface-frontend/   # Frontend Next.js
│   ├── app/                       # Rotas e páginas
│   ├── components/                # Componentes React
│   │   ├── filters/               # Componentes de filtros
│   │   ├── FilterSidebar.tsx     # Sidebar de filtros
│   │   ├── TalentCard.tsx        # Card de talento
│   │   └── ThemeToggle.tsx       # Alternador de tema
│   ├── lib/                       # Lógica de negócio
│   │   ├── api/                   # Camada de API
│   │   ├── constants/             # Constantes e configurações
│   │   └── utils/                 # Utilitários e helpers
│   └── types/                     # Definições TypeScript
│
├── directus/                      # Backend Directus CMS
│   ├── docker-compose.yml        # Orquestração de containers
│   ├── seed/                     # Scripts de banco de dados
│   └── extensions/               # Extensões do Directus
│
└── api/                          # Testes de API
    └── rest.http                 # Requisições HTTP
```

### Stack Tecnológico

#### Frontend

- **Framework**: Next.js 16.0.1 (App Router).
- **UI**: React 19.2.0.
- **Linguagem**: TypeScript 5.9.3.
- **Estilização**: Tailwind CSS 3.4.18.
- **Linting**: ESLint 9.38.0.

#### Backend

- **CMS**: Directus 10.
- **Banco de Dados**: PostgreSQL 15.
- **Containerização**: Docker Compose 3.8.

### Padrões de Design

- **Componentização**: Componentes reutilizáveis e isolados.
- **Separação de responsabilidades**: API, utils, constantes.
- **Mobile-first**: Design responsivo.
- **Utility-first CSS**: Tailwind para estilização rápida.
- **Type-safe**: TypeScript em toda a aplicação.

### Design System

- **Cores**: Paleta semântica com suporte a dark mode.
- **Tipografia**: System fonts otimizados (Geist).
- **Espaçamento**: Escala consistente baseada no Tailwind.
- **Animações**: Transições suaves de 300ms.
- **Acessibilidade**: Contraste WCAG 2.1 AA.

## Possíveis Melhorias no Projeto

Apesar de o projeto ter uma boa base, sempre há espaços para melhorias, sendo elas:

- **Performance e Escalabilidade**: Cache server-side e memoização.
- **Testes**: Inclusão de testes automatizados (unit, integration).
- **UX**: Melhor feedback visual, modo offline.

---

## Parte 2 - Setup e Execução

### Pré-requisitos

Certifique-se de ter instalado:

- **Node.js**: versão 20.9.0 ou superior -> https://nodejs.org/en/download
- **npm**: versão 10.1.0 ou superior -> Já acompanha a instalação do Node.js acima.
- **Docker**: versão 20 ou superior -> https://docs.docker.com/engine/install/
- **Docker Compose**: versão 2 ou superior -> https://docs.docker.com/compose/install/

### Passo 1: Backend (Directus + PostgreSQL)

#### 1.1 Configurar variáveis de ambiente

Na pasta `directus/`, copie o arquivo de exemplo para criar seu `.env`:

```bash
cd directus
cp .env.example .env
```

O arquivo `.env.example` já contém todos os valores padrão necessários para desenvolvimento. Você pode usar os valores padrão ou editá-los conforme necessário.

**Valores padrão incluídos:**

- PostgreSQL: `postgres:postgres@localhost:5432/leapy`
- Directus: porta `8055`
- Admin: `admin@example.com` / `admin`

**Obs**: Em produção, altere as chaves de segurança (`KEY` e `SECRET`) e credenciais de admin.

#### 1.2 Subir os containers

Obs: Retorne para o diretório geral `01-interface-talent` para executar os comandos a seguir.

```bash
docker compose -f directus/docker-compose.yml up -d --build
```

Isso irá:

- Criar um container PostgreSQL na porta 5432
- Criar um container Directus na porta 8055
- Executar automaticamente o schema do banco de dados

#### 1.3 Verificar status dos containers

```bash
docker ps
```

Você deve ver dois containers rodando:

- `leapy_pg` (PostgreSQL)
- `leapy_directus` (Directus)

#### 1.4 Acessar o Directus

Abra o navegador em: **http://localhost:8055**

Credenciais padrão:

- **Email**: `admin@example.com`
- **Senha**: `admin`

#### 1.5 Criar as coleções no Directus

Após ter logado com seu **email** e **senha**, a próxima etapa consiste em clicar no botão "_Create Collection_" (Estará na opção _Content_, na barra de opções do lado esquerdo). Irá aparecer a opção de criar uma nova coleção, basta fechar esta janela e será possível verificar as tabelas necessárias na parte inferior (_Internship Leaders_, _Talents_ e _Target Roles_).
Agora, basta clicar em cada uma delas para ativá-las. Obs: necessário clicar e, em seguida, retornar com "<-". Estaremos em "Settings -> Data Model".

#### 1.6 Executar o script sql "populate_all.sql"

Continuando do passo 1.3, agora basta executar o script, que irá popular as coleções e directus, facilitando assim a visualização das funcionalidades da interface:

```bash
docker exec -i leapy_pg psql -U postgres -d leapy < directus/seed/populate_all.sql
```

#### 1.7 Liberar as permissões no Directus

Agora, é necessário retornar ao Directus para podermos liberarmos as permissões de acesso de cada tipo de usuário do sistema (Public e Talent, desconsiderando o Administrator).

Acesse: **Settings** -> **Access Control**.

Clique em **Public** e faça os seguintes passos:

- Após acessar, visualizar a coluna de Read (👁️)
- Para _internship_leaders_, _talents_ e _target_roles_ : clicar no ícone "🚫", selecionar "_All Access_". É esperado ficar "✅".
- Clicar em _System Collections_ (abaixo de _target_roles_), expandindo-o.
- Da mesma forma, visualizar a coluna de Read (👁️).
- Encontrar **directus_relations** e **directus_users**.
- Clicar no ícone "🚫", selecionar "_All Access_". É esperado ficar "✅".

Agora, retorne e faça o mesmo procedimento acima para **Talent**.

### Passo 2: Frontend (Next.js)

#### 2.1 Instalar dependências

Em um terminal diferente do anterior (relacionado ao backend), faça:

```bash
cd desafio-interface-frontend
npm install
```

#### 2.2 Configurar variáveis de ambiente

Copie o arquivo de exemplo para criar seu `.env.local`:

```bash
cp .env.example .env.local
```

O arquivo `.env.example` já contém a configuração padrão apontando para o Directus local (`http://localhost:8055`).

**Valores padrão incluídos:**

- `NEXT_PUBLIC_DIRECTUS_URL=http://localhost:8055`

**Dica**: Se o seu Directus estiver em outra URL (ex: produção, Railway, etc), edite o `.env.local` com a URL correta.

#### 2.3 Executar em modo desenvolvimento

```bash
npm run dev
```

A aplicação estará disponível em: **http://localhost:3000**

#### 2.4 Build para produção

```bash
npm run build
npm run start
```

### Comandos Úteis

#### Backend (Directus)

```bash
# Parar e limpar tudo
docker compose -f directus/docker-compose.yml down -v

# Ver logs
docker compose -f directus/docker-compose.yml logs

# Reiniciar serviços
docker compose -f directus/docker-compose.yml restart
```

#### Frontend

```bash
# Desenvolvimento
npm run dev

# Build de produção
npm run build

# Iniciar produção
npm run start

# Linting
npm run lint
```

### URLs da Aplicação

| Serviço          | URL                   | Descrição           |
| ---------------- | --------------------- | ------------------- |
| **Frontend**     | http://localhost:3000 | Interface principal |
| **Directus API** | http://localhost:8055 | Backend/Admin CMS   |

### Estrutura de Dados

O banco de dados PostgreSQL é inicializado automaticamente com:

- **Tabela `talents`**: Perfis dos colaboradores
- **Tabela `target_roles`**: Cargos-alvo
- **Tabela `pdi_plans`**: Planos de desenvolvimento individual

Schema completo disponível em: `directus/seed/schema.sql`

### API Endpoints

A aplicação consome os seguintes endpoints do Directus:

```
GET /items/talents
  - Lista todos os talentos
  - Suporta filtros por query params
  - Inclui relacionamentos (target_role, pdi_plan)
```

### Troubleshooting

#### Porta 8055 já em uso

```bash
# Verificar processo usando a porta
lsof -i :8055

# Mudar a porta no .env
PORT=8056
```

#### Porta 5432 já em uso (PostgreSQL local)

```bash
# Mudar a porta no .env
POSTGRES_PORT=5433
```

#### Containers não iniciam

```bash
# Verificar logs
docker-compose logs

# Remover containers antigos
docker-compose down -v
docker-compose up -d
```

#### Frontend não conecta ao backend

- Verifique se o Directus está rodando: http://localhost:8055
- Verifique as URLs no código (deve apontar para localhost:8055)
- Verifique CORS no Directus (geralmente já configurado)

## Desenvolvedor

**João Mansano**  
Desafio de Estágio - Leapy

## Licença

Este projeto foi desenvolvido como parte de um desafio técnico.
