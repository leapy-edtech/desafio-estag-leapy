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

1. Pré-requisitos: Docker e Docker Compose
2. Copie o env exemplo e ajuste portas/credenciais se necessário:

```bash
cp directus/.env.example directus/.env
```

3. Suba os serviços:

```bash
docker compose -f directus/docker-compose.yml up -d --build
```

4. Aguarde o Directus iniciar. O `schema.sql` e `seed.sql` serão aplicados automaticamente (ver compose).
5. Use os exemplos em `api/rest.http` para testar endpoints/filters.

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

## Alterações realizadas nesta branch (resumo)

Aqui seguem as mudanças que fiz na pasta `01-interface-talent` durante o diagnóstico e melhoria da UI — incluindo o motivo pelo qual os nomes dos talentos não apareceram no frontend.

- `web/pages/talents.tsx`
  - Refatorei o layout da listagem para uma aparência mais moderna:
    - Avatar com iniciais ao lado do nome.
    - Nome + id agrupados em uma célula com tipografia melhorada.
    - Status renderizado como um "pill" colorido.
    - Removi painéis de debug visíveis e logs excessivos do fluxo de carregamento.
  - Tornei a função de leitura de nome (`talentName`) mais robusta:
    - Lê `full_name`, `first_name`/`last_name` no nível do talento.
    - Se `user_id` vier expandido como objeto, também verifica `user_id.full_name` / `user_id.first_name` etc.
    - Fallbacks mais claros para exibir `id` quando não há nome.

- `web/services/directus.ts`
  - Ajustei a chamada para solicitar `fields=user_id.*` (tentar expandir a relação de usuário) e mapeei os campos retornados pela relação para os campos top-level (`full_name`, `first_name`, `last_name`).
  - Incluí lógica que deriva `full_name` a partir de `first_name` + `last_name` quando necessário.
  - Adicionei logs de debug (apenas em `NODE_ENV !== 'production'`) para inspecionar a forma dos itens retornados.

- `web/pages/api/talents.ts` (proxy)
  - Adicionei logs no proxy para mostrar a URL alvo enviada ao Directus e um resumo (status, content-type, contagem e chaves do primeiro item) — isso ajudou a diagnosticar o problema.

Observação importante sobre os nomes não aparecerem
- Investigação feita: enquanto depurávamos, os logs do proxy (`/api/talents`) mostraram claramente que o Directus estava retornando os registros de `talents` SEM o campo `user_id` expandido (ou seja, a resposta do Directus continha apenas chaves como `id`, `phone_number`, `department`, `current_status`, `target_role_id`, `leader_id`, `date_created`).
- Consequência: nem o frontend nem o service conseguem obter `first_name`/`last_name`/`full_name` porque esses campos existem na coleção de usuários (`directus_users`) — porém os registros retornados NÃO continham a relação expandida nem campos de nome no topo.

Por que isso acontece normalmente (possíveis causas)
- A seed atual gera `talents.user_id` como UUIDs aleatórios, mas não popula `directus_users` com usuários correspondentes — então mesmo pedindo `user_id.*` não há objeto de usuário para retornar.
- A coleção/field de relação pode não estar configurada no Directus (mesmo com FK no banco). O Directus precisa ter a relação definida na collection para permitir expansão via `fields=user_id.*`.
- Permissões/roles no Directus podem impedir que o campo `user_id` seja exposto para requisições anônimas.

Recomendações / próximos passos (opções)
- Opção 1 — Popular `directus_users` na seed (recomendado para ambiente local):
  - Ajustar `directus/seed/seed.sql` para inserir usuários com `id` correspondendo a `talents.user_id` e preencher `first_name`/`last_name`/`email`. Depois reiniciar o Directus para que a API passe a retornar nomes.
- Opção 2 — Implementar enriquecimento via BFF: buscar em batch `/users` (ou `/items/directus_users`) para os `user_id` retornados e mesclar nomes no serviço `getTalents` (bastaria um endpoint proxy `/api/users?ids=id1,id2`). Isso é útil se você não quer tocar na seed. (Nota: durante o trabalho eu experimentei essa alternativa, mas ela pode estar presente ou não dependendo de alterações no repositório anteriores.)
- Opção 3 — Verificar configurações do Directus: confirmar que a relação `user_id` está definida na collection `talents` e que a role usada pelo frontend tem permissão para ver/expandir esse campo.
- Opção 4 — UI fallback: exibir "(sem nome)" ou similar quando não houver `full_name` — já adicionei fallbacks para mostrar id quando não há nome.

Como testar localmente (passos rápidos)
1. Certifique-se de que `NEXT_PUBLIC_DIRECTUS_API` aponte para sua instância Directus (ex.: http://localhost:8055).
2. No diretório `01-interface-talent/web` rode:

```powershell
cd 'C:\Users\Inteli\OneDrive\Documentos\GitHub\desafio-estag-leapy\01-interface-talent\web'
npm install
npm run dev
```

3. Abra `http://localhost:3000/talents` e verifique a lista.
4. Logs úteis e onde olhar:
  - Terminal do Next.js (server): verá entradas do proxy `/api/talents` com prefixo `[/api/talents]` (mostram target URL e resumo). Essas mensagens ajudam a confirmar se o Directus retornou `user_id` expandido.
  - DevTools do navegador: a interface mostra fallback e avatar com iniciais. Se quiser inspecionar a resposta bruta, abra Network → GET `/api/talents` → Response.

Notas finais
- Mantive todas as alterações contidas no frontend e no BFF (proxy) para diagnóstico e UX; não alterei dados de seed automaticamente neste branch.
- Se quiser, eu faço uma das ações sugeridas automaticamente: 1) gero um patch na seed para popular `directus_users` com nomes de teste; 2) reimplemento o endpoint de enriquecimento `/api/users` e a lógica de mesclagem em `getTalents`; ou 3) adiciono um modo de visualização em cards para mobile.

Se quiser que eu aplique alguma das opções acima, responde com qual (1, 2 ou 3) e eu executo as modificações e testo rapidamente.

**Gabriel S. Nascimento**  
Estudante de Engenharia de Software — Inteli  
GitHub: [github.com/gabrielsnascimento](https://github.com/gabrielsnascimento)