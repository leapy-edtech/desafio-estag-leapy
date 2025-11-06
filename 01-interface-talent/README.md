🧠 Desafio Técnico - Interface Talent (Leapy)

Este projeto implementa a interface de listagem de talentos (frontend) e o backend em Directus + PostgreSQL conforme o desafio técnico da Leapy.

📚 Sumário

🧩 Visão Geral

⚙️ Estrutura do Projeto

🖥️ Backend (Directus)

💻 Frontend (Next.js + Tailwind)

🔑 Permissões e Configurações

📸 Evidências e Demonstração

🧠 Decisões e Trade-offs

📦 Scripts Úteis

👩‍💻 Autora

🧩 Visão Geral

O projeto tem como objetivo:

Consumir e exibir uma lista de talentos cadastrados no Directus.

Mostrar campos como nome, telefone, status, cargo e líder.

Permitir fácil instalação local com Docker + Node.js.

Status da entrega:
✅ Backend funcional e populado via seed
✅ Frontend integrado e listando talentos
✅ Permissões ajustadas no Public Role
✅ Prints, logs e vídeo de demonstração incluídos

⚙️ Estrutura do Projeto

01-interface-talent/
├── directus/ (Backend - Docker + Postgres + Directus)
│ ├── docker-compose.yml
│ ├── seed/
│ │ ├── schema.sql
│ │ └── seed.sql
├── my-leapy-frontend/ (Frontend - Next.js + Tailwind)
│ ├── src/
│ ├── evidence/ (prints, logs e vídeo de demonstração)
│ │ ├── frontend_list.png
│ │ ├── public_role.png
│ │ ├── talents_query.png
│ │ ├── demo_interface.mp4
│ │ └── docker_ps.txt
│ ├── package.json
│ └── README.md
└── README.md

🖥️ Backend (Directus)
🚀 Rodando o Directus

Pré-requisitos: Docker e Docker Compose instalados
1️⃣ Vá até a pasta:
cd 01-interface-talent/directus
2️⃣ Suba o container:
docker compose up -d

Painel Admin: http://localhost:8055/admin

API pública: http://localhost:8055/items/talents

Credenciais padrão:
Usuário: admin@example.com

Senha: directus

🗄️ Estrutura do banco

internship_leaders

target_roles

talents
Criadas por schema.sql e populadas por seed.sql.

🧪 Testar funcionamento

Acesse:
http://localhost:8055/items/talents

Se retornar JSON com 12 talentos → tudo certo ✅
Se der 403 → confira permissões (abaixo).

💻 Frontend (Next.js + Tailwind)
🧩 Rodando o Frontend

Pré-requisito: Node.js 18+
cd 01-interface-talent/my-leapy-frontend
npm install
npm run dev

Depois, acesse:
👉 http://localhost:3000

A listagem dos talentos será carregada da API pública do Directus.

🎨 Stack utilizada

Next.js 15 (TypeScript)

Tailwind via CDN

Fetch API para integração direta com o Directus

🔑 Permissões e Configurações

No Directus:

Vá em Settings → Roles & Permissions → Public

Dê permissão READ nas coleções:

talents

target_roles

internship_leaders

📸 Print de referência: public_role.png

📸 Evidências e Demonstração

Estão na pasta my-leapy-frontend/evidence.

Inclui:
✅ frontend_list.png → listagem de talentos
✅ public_role.png → permissões configuradas
✅ talents_query.png → teste da API
✅ docker_ps.txt → containers rodando
✅ demo_interface.mp4 → vídeo mostrando a interface

🎥 Ver vídeo: my-leapy-frontend/evidence/demo_interface.mp4

🧠 Decisões e Trade-offs

Tailwind via CDN para evitar conflitos de build

Backend isolado via Docker

Foco em funcionalidade real e integração

Sem autenticação (leitura pública)

Estrutura modular e pronta pra expansão

📦 Scripts Úteis
Backend

docker compose up -d → subir containers
docker compose down → parar containers
docker ps → verificar containers

Frontend

npm install → instalar dependências
npm run dev → iniciar servidor local

👩‍💻 Autora

Ana Luiza
Desafio Técnico Leapy 2025
📅 Entrega: Novembro de 2025

