-- Seed data for talents management system
-- This script populates the database with realistic test data
-- IMPORTANT: This seed runs during PostgreSQL initialization, before Directus creates directus_users
-- If directus_users doesn't exist yet, user creation will be skipped
-- You may need to run a separate script after Directus initializes, or the seed will populate
-- only target_roles, internship_leaders (without users), and talents (without users)

-- Create target roles first (no dependencies)
insert into public.target_roles (name, description, date_created, date_updated)
values
  ('Software Engineer', 'Develops and maintains software applications', now() - interval '30 days', now() - interval '10 days'),
  ('Product Designer', 'Designs user interfaces and experiences', now() - interval '30 days', now() - interval '10 days'),
  ('Data Analyst', 'Analyzes data to provide business insights', now() - interval '30 days', now() - interval '10 days'),
  ('Marketing Specialist', 'Develops and executes marketing strategies', now() - interval '30 days', now() - interval '10 days'),
  ('DevOps Engineer', 'Manages infrastructure and deployment pipelines', now() - interval '30 days', now() - interval '10 days'),
  ('QA Engineer', 'Ensures software quality through testing', now() - interval '30 days', now() - interval '10 days'),
  ('Product Manager', 'Manages product development and strategy', now() - interval '30 days', now() - interval '10 days'),
  ('UX Researcher', 'Conducts user research to inform design decisions', now() - interval '30 days', now() - interval '10 days'),
  ('Backend Developer', 'Develops server-side applications and APIs', now() - interval '30 days', now() - interval '10 days'),
  ('Frontend Developer', 'Develops client-side applications and user interfaces', now() - interval '30 days', now() - interval '10 days')
on conflict do nothing;

-- Function to safely create users and populate data
-- This handles the case where directus_users may not exist yet
create or replace function seed_talents_data() returns void as $$
declare
  user_uuid uuid;
  leader_user_uuid uuid;
  talent_user_uuid uuid;
  leader_id_val integer;
  target_role_id_val integer;
  i integer;
  default_role_id uuid;
  table_exists boolean;
  departments text[] := array['Engineering', 'Design', 'Product', 'Marketing', 'Operations'];
  positions text[] := array['Manager', 'Lead', 'Senior', 'Coordinator'];
  statuses text[] := array['ACTIVE', 'PENDING_FIRST_ACCESS', 'INACTIVE', 'ONBOARDING'];
  orchestrator_states text[] := array['ACTIVE', 'ONBOARDING', 'PENDING'];
  courses text[] := array['Computer Science', 'Information Systems', 'Software Engineering', 'Design', 'Business Administration', 'Engineering'];
  institutions text[] := array['USP', 'UNICAMP', 'UFMG', 'PUC', 'UFSCAR'];
begin
  -- Check if directus_users table exists
  select exists (
    select from information_schema.tables 
    where table_schema = 'public' 
    and table_name = 'directus_users'
  ) into table_exists;
  
  if not table_exists then
    raise notice 'directus_users table does not exist yet. User creation will be skipped.';
    raise notice 'Please run this seed again after Directus initializes, or create users manually.';
    return;
  end if;
  
  -- Try to get a default role
  select id into default_role_id from directus_roles limit 1;
  
  -- Create 20 users for internship leaders
  for i in 1..20 loop
    leader_user_uuid := gen_random_uuid();
    
    -- Insert user into directus_users
    begin
      if default_role_id is not null then
        insert into directus_users (
          id,
          email,
          password,
          status,
          role,
          first_name,
          last_name,
          date_created
        ) values (
          leader_user_uuid,
          'leader' || i || '@leapy.com',
          '$2a$10$rOzJqZqZqZqZqZqZqZqZqOqZqZqZqZqZqZqZqZqZqZqZqZqZqZqZq', -- placeholder bcrypt hash for 'password'
          'active',
          default_role_id,
          'Leader',
          'Name ' || i,
          now() - (random() * interval '60 days')
        ) on conflict (id) do nothing;
      else
        -- Insert without role if no roles exist
        insert into directus_users (
          id,
          email,
          password,
          status,
          first_name,
          last_name,
          date_created
        ) values (
          leader_user_uuid,
          'leader' || i || '@leapy.com',
          '$2a$10$rOzJqZqZqZqZqZqZqZqZqOqZqZqZqZqZqZqZqZqZqZqZqZqZqZqZq',
          'active',
          'Leader',
          'Name ' || i,
          now() - (random() * interval '60 days')
        ) on conflict (id) do nothing;
      end if;
    exception when others then
      raise notice 'Could not insert leader user %: %', i, sqlerrm;
      continue;
    end;
    
    -- Insert internship leader
    begin
      insert into public.internship_leaders (
        status,
        phone_number,
        user_id,
        position,
        department,
        date_created,
        date_updated
      ) values (
        'active',
        '+5511' || LPAD((9000000000 + i)::TEXT, 11, '0'),
        leader_user_uuid,
        positions[1 + (i % array_length(positions, 1))],
        departments[1 + (i % array_length(departments, 1))],
        now() - (random() * interval '60 days'),
        now() - (random() * interval '10 days')
      ) on conflict do nothing;
    exception when others then
      raise notice 'Could not insert internship leader %: %', i, sqlerrm;
    end;
  end loop;
  
  -- Create 100 users for talents
  for i in 1..100 loop
    talent_user_uuid := gen_random_uuid();
    
    -- Insert user into directus_users
    begin
      if default_role_id is not null then
        insert into directus_users (
          id,
          email,
          password,
          status,
          role,
          first_name,
          last_name,
          date_created
        ) values (
          talent_user_uuid,
          'talent' || i || '@leapy.com',
          '$2a$10$rOzJqZqZqZqZqZqZqZqZqOqZqZqZqZqZqZqZqZqZqZqZqZqZqZqZq',
          'active',
          default_role_id,
          'Talent',
          'Name ' || i,
          now() - (random() * interval '90 days')
        ) on conflict (id) do nothing;
      else
        insert into directus_users (
          id,
          email,
          password,
          status,
          first_name,
          last_name,
          date_created
        ) values (
          talent_user_uuid,
          'talent' || i || '@leapy.com',
          '$2a$10$rOzJqZqZqZqZqZqZqZqZqOqZqZqZqZqZqZqZqZqZqZqZqZqZqZqZq',
          'active',
          'Talent',
          'Name ' || i,
          now() - (random() * interval '90 days')
        ) on conflict (id) do nothing;
      end if;
    exception when others then
      raise notice 'Could not insert talent user %: %', i, sqlerrm;
      continue;
    end;
    
    -- Get random valid IDs for foreign keys
    select id into target_role_id_val from public.target_roles order by random() limit 1;
    select id into leader_id_val from public.internship_leaders order by random() limit 1;
    
    -- Insert talent with valid references
    begin
      insert into public.talents (
        id,
        date_created,
        date_updated,
        user_id,
        phone_number,
        start_date,
        end_date,
        graduation_course,
        graduation_institution,
        target_role_id,
        leader_id,
        department,
        current_status,
        orchestrator_state,
        pdi_plan_ready,
        current_cycle,
        last_status_change_at
      ) values (
        gen_random_uuid(),
        now() - (random() * interval '90 days'),
        now() - (random() * interval '30 days'),
        talent_user_uuid,
        '+5511' || LPAD((9900000000 + i)::TEXT, 11, '0'),
        CURRENT_DATE - (random() * interval '180 days'),
        CURRENT_DATE + (random() * interval '180 days'),
        courses[1 + floor(random() * array_length(courses, 1))],
        institutions[1 + floor(random() * array_length(institutions, 1))],
        target_role_id_val,
        leader_id_val,
        departments[1 + floor(random() * array_length(departments, 1))],
        statuses[1 + floor(random() * array_length(statuses, 1))],
        case when random() > 0.25 then orchestrator_states[1 + floor(random() * array_length(orchestrator_states, 1))] else null end,
        (random() > 0.5),
        (1 + floor(random() * 3))::INTEGER,
        now() - (random() * interval '20 days')
      ) on conflict do nothing;
    exception when others then
      raise notice 'Could not insert talent %: %', i, sqlerrm;
    end;
  end loop;
  
  raise notice 'Seed data population completed successfully.';
end;
$$ language plpgsql;

-- Execute the seed function
-- This will safely handle the case where directus_users doesn't exist yet
select seed_talents_data();

-- Clean up the function
drop function if exists seed_talents_data();
