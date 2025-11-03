-- ==========================================
-- Script COMPLETO para popular 100 talentos
-- Execute APÓS Directus iniciar
-- ==========================================

-- 0. Limpar dados antigos (se existirem)
DELETE FROM public.talents WHERE user_id IN (SELECT id FROM directus_users WHERE email LIKE 'talent%@example.com');
DELETE FROM public.internship_leaders WHERE user_id IN (SELECT id FROM directus_users WHERE email LIKE 'talent%@example.com');
DELETE FROM directus_users WHERE email LIKE 'talent%@example.com';
DELETE FROM public.target_roles WHERE name LIKE 'Role %';

-- 1. Criar role Talent (apenas se não existir)
INSERT INTO directus_roles (id, name, icon, description, admin_access, app_access)
SELECT 
  gen_random_uuid(),
  'Talent',
  'school',
  'Role para talentos e estagiários',
  false,
  false
WHERE NOT EXISTS (
  SELECT 1 FROM directus_roles WHERE name = 'Talent'
);

-- 2. Criar 100 usuários com sobrenomes únicos
INSERT INTO directus_users (id, email, first_name, last_name, password, status, role)
SELECT 
  gen_random_uuid() as id,
  'talent' || generate_series || '@example.com' as email,
  CASE (generate_series % 10)
    WHEN 0 THEN 'João'
    WHEN 1 THEN 'Maria'
    WHEN 2 THEN 'Pedro'
    WHEN 3 THEN 'Ana'
    WHEN 4 THEN 'Carlos'
    WHEN 5 THEN 'Lúcia'
    WHEN 6 THEN 'Fernando'
    WHEN 7 THEN 'Júlia'
    WHEN 8 THEN 'Rafael'
    ELSE 'Camila'
  END as first_name,
  CASE generate_series
    WHEN 1 THEN 'Silva'
    WHEN 2 THEN 'Santos'
    WHEN 3 THEN 'Oliveira'
    WHEN 4 THEN 'Souza'
    WHEN 5 THEN 'Rodrigues'
    WHEN 6 THEN 'Ferreira'
    WHEN 7 THEN 'Alves'
    WHEN 8 THEN 'Pereira'
    WHEN 9 THEN 'Lima'
    WHEN 10 THEN 'Gomes'
    WHEN 11 THEN 'Costa'
    WHEN 12 THEN 'Ribeiro'
    WHEN 13 THEN 'Martins'
    WHEN 14 THEN 'Carvalho'
    WHEN 15 THEN 'Rocha'
    WHEN 16 THEN 'Almeida'
    WHEN 17 THEN 'Nascimento'
    WHEN 18 THEN 'Araújo'
    WHEN 19 THEN 'Melo'
    WHEN 20 THEN 'Barbosa'
    WHEN 21 THEN 'Cardoso'
    WHEN 22 THEN 'Correia'
    WHEN 23 THEN 'Dias'
    WHEN 24 THEN 'Fernandes'
    WHEN 25 THEN 'Garcia'
    WHEN 26 THEN 'Gonçalves'
    WHEN 27 THEN 'Lopes'
    WHEN 28 THEN 'Marques'
    WHEN 29 THEN 'Monteiro'
    WHEN 30 THEN 'Moreira'
    WHEN 31 THEN 'Nunes'
    WHEN 32 THEN 'Pinto'
    WHEN 33 THEN 'Ramos'
    WHEN 34 THEN 'Reis'
    WHEN 35 THEN 'Rezende'
    WHEN 36 THEN 'Ribeiro'
    WHEN 37 THEN 'Santana'
    WHEN 38 THEN 'Santiago'
    WHEN 39 THEN 'Soares'
    WHEN 40 THEN 'Teixeira'
    WHEN 41 THEN 'Vieira'
    WHEN 42 THEN 'Castro'
    WHEN 43 THEN 'Freitas'
    WHEN 44 THEN 'Moura'
    WHEN 45 THEN 'Cunha'
    WHEN 46 THEN 'Pires'
    WHEN 47 THEN 'Barros'
    WHEN 48 THEN 'Mendes'
    WHEN 49 THEN 'Campos'
    WHEN 50 THEN 'Machado'
    WHEN 51 THEN 'Cavalcanti'
    WHEN 52 THEN 'Azevedo'
    WHEN 53 THEN 'Batista'
    WHEN 54 THEN 'Miranda'
    WHEN 55 THEN 'Duarte'
    WHEN 56 THEN 'Nogueira'
    WHEN 57 THEN 'Brito'
    WHEN 58 THEN 'Morais'
    WHEN 59 THEN 'Farias'
    WHEN 60 THEN 'Viana'
    WHEN 61 THEN 'Pacheco'
    WHEN 62 THEN 'Guimarães'
    WHEN 63 THEN 'Xavier'
    WHEN 64 THEN 'Matos'
    WHEN 65 THEN 'Macedo'
    WHEN 66 THEN 'Lacerda'
    WHEN 67 THEN 'Figueiredo'
    WHEN 68 THEN 'Torres'
    WHEN 69 THEN 'Andrade'
    WHEN 70 THEN 'Siqueira'
    WHEN 71 THEN 'Magalhães'
    WHEN 72 THEN 'Menezes'
    WHEN 73 THEN 'Coelho'
    WHEN 74 THEN 'Bezerra'
    WHEN 75 THEN 'Tavares'
    WHEN 76 THEN 'Cavalcante'
    WHEN 77 THEN 'Medeiros'
    WHEN 78 THEN 'Sampaio'
    WHEN 79 THEN 'Aguiar'
    WHEN 80 THEN 'Borges'
    WHEN 81 THEN 'Rangel'
    WHEN 82 THEN 'Vasconcelos'
    WHEN 83 THEN 'Fonseca'
    WHEN 84 THEN 'Botelho'
    WHEN 85 THEN 'Moraes'
    WHEN 86 THEN 'Maia'
    WHEN 87 THEN 'Vale'
    WHEN 88 THEN 'Assis'
    WHEN 89 THEN 'Camargo'
    WHEN 90 THEN 'Paiva'
    WHEN 91 THEN 'Porto'
    WHEN 92 THEN 'Drumond'
    WHEN 93 THEN 'Furtado'
    WHEN 94 THEN 'Guerra'
    WHEN 95 THEN 'Braga'
    WHEN 96 THEN 'Coutinho'
    WHEN 97 THEN 'Vargas'
    WHEN 98 THEN 'Amaral'
    WHEN 99 THEN 'Toledo'
    ELSE 'Montenegro'
  END as last_name,
  '$argon2id$v=19$m=65536,t=3,p=4$hash' as password,
  'active' as status,
  (SELECT id FROM directus_roles WHERE name = 'Talent' LIMIT 1) as role
FROM generate_series(1, 100);

-- 3. Criar target_roles
INSERT INTO public.target_roles (name, description, match)
SELECT 
  'Role ' || generate_series,
  'Descrição para Role ' || generate_series,
  (random() * 0.5 + 0.3)::real
FROM generate_series(1, 10);

-- 4. Criar 20 líderes usando os primeiros 20 usuários
INSERT INTO public.internship_leaders (status, phone_number, user_id, position, department)
SELECT 
  'active',
  '+5511' || LPAD((ROW_NUMBER() OVER() + 9000000000)::TEXT, 11, '0'),
  u.id,
  CASE (ROW_NUMBER() OVER() % 4)
    WHEN 0 THEN 'Manager'
    WHEN 1 THEN 'Lead'
    WHEN 2 THEN 'Senior'
    ELSE 'Coordinator'
  END,
  CASE (ROW_NUMBER() OVER() % 5)
    WHEN 0 THEN 'Engineering'
    WHEN 1 THEN 'Design'
    WHEN 2 THEN 'Product'
    WHEN 3 THEN 'Marketing'
    ELSE 'Operations'
  END
FROM (
  SELECT id FROM directus_users 
  WHERE email LIKE 'talent%@example.com'
  ORDER BY email
  LIMIT 20
) u;

-- 5. Adicionar FKs (apenas se não existirem)
DO $$ 
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint WHERE conname = 'talents_user_id_foreign'
    ) THEN
        ALTER TABLE public.talents
        ADD CONSTRAINT talents_user_id_foreign 
        FOREIGN KEY (user_id) REFERENCES directus_users (id) ON DELETE CASCADE;
    END IF;

    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint WHERE conname = 'internship_leaders_user_id_foreign'
    ) THEN
        ALTER TABLE public.internship_leaders
        ADD CONSTRAINT internship_leaders_user_id_foreign 
        FOREIGN KEY (user_id) REFERENCES directus_users (id) ON DELETE CASCADE;
    END IF;
END $$;

-- 6. Criar 100 talentos usando os 100 usuários
INSERT INTO public.talents (
  id, date_created, date_updated, user_id, phone_number, start_date, end_date,
  target_role_id, leader_id, department, current_status, orchestrator_state,
  pdi_plan_ready, current_cycle, graduation_course, graduation_institution
)
SELECT 
  gen_random_uuid() as id,
  now() - (random() * interval '90 days') as date_created,
  now() - (random() * interval '30 days') as date_updated,
  u.id as user_id,
  '+5511' || LPAD((u.rn + 9900000000)::TEXT, 11, '0') as phone_number,
  CURRENT_DATE - (random() * interval '180 days') as start_date,
  CURRENT_DATE + (random() * interval '180 days') as end_date,
  (1 + floor(random() * 10))::INTEGER as target_role_id,
  (1 + floor(random() * 20))::INTEGER as leader_id,
  CASE (floor(random() * 5))
    WHEN 0 THEN 'Engineering'
    WHEN 1 THEN 'Design'
    WHEN 2 THEN 'Product'
    WHEN 3 THEN 'Marketing'
    ELSE 'Operations'
  END as department,
  CASE (floor(random() * 5))
    WHEN 0 THEN 'ACTIVE'
    WHEN 1 THEN 'PENDING_FIRST_ACCESS'
    WHEN 2 THEN 'INACTIVE'
    WHEN 3 THEN 'COMPLETED'
    ELSE 'PAUSED'
  END as current_status,
  CASE (floor(random() * 4))
    WHEN 0 THEN 'ACTIVE'
    WHEN 1 THEN 'PENDING'
    WHEN 2 THEN 'BLOCKED'
    ELSE 'REVIEWING'
  END as orchestrator_state,
  (random() > 0.5) as pdi_plan_ready,
  (1 + floor(random() * 3))::INTEGER as current_cycle,
  CASE (floor(random() * 5))
    WHEN 0 THEN 'Ciência da Computação'
    WHEN 1 THEN 'Engenharia de Software'
    WHEN 2 THEN 'Design Digital'
    WHEN 3 THEN 'Administração'
    ELSE 'Marketing'
  END as graduation_course,
  CASE (floor(random() * 3))
    WHEN 0 THEN 'SÃO FRANCISCO'
    WHEN 1 THEN 'UNICAMP'
    ELSE 'UNB'
  END as graduation_institution
FROM (
  SELECT id, ROW_NUMBER() OVER (ORDER BY email) as rn
  FROM directus_users 
  WHERE email LIKE 'talent%@example.com'
) u;

-- Verificar contadores
SELECT 
  (SELECT COUNT(*) FROM directus_users WHERE email LIKE 'talent%') as users_created,
  (SELECT COUNT(*) FROM talents) as talents_created,
  (SELECT COUNT(*) FROM internship_leaders) as leaders_created,
  (SELECT COUNT(*) FROM target_roles) as roles_created;

-- Verificar FKs
SELECT conname, conrelid::regclass, confrelid::regclass
FROM pg_constraint
WHERE conname IN ('talents_user_id_foreign', 'internship_leaders_user_id_foreign');