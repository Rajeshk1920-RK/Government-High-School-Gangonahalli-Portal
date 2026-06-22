-- ================================================================
--  GHS Gangonahalli — ONE TIME SUPABASE SETUP
--  Paste in: Supabase Dashboard → SQL Editor → Run
-- ================================================================

-- Step 1: exec_sql helper so website can auto-setup on first login
create or replace function exec_sql(sql text)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  execute sql;
end;
$$;

revoke execute on function exec_sql(text) from public;
grant  execute on function exec_sql(text) to authenticated;

-- Step 2: Create all tables
create table if not exists gallery (
  id          bigserial primary key,
  src         text not null,
  caption     text not null,
  caption_kn  text,
  photo_path  text,
  created_at  timestamptz default now()
);

create table if not exists faculty (
  id            bigserial primary key,
  name          text not null,
  role          text not null,
  role_kn       text,
  subject       text,
  employee_id   text,
  qualification text,
  photo         text,
  photo_path    text,
  created_at    timestamptz default now()
);

create table if not exists notices (
  id             bigserial primary key,
  title          text not null,
  title_kn       text,
  description    text,
  description_kn text,
  tag            text default 'New',
  created_at     timestamptz default now()
);

create table if not exists study_materials (
  id            bigserial primary key,
  class_num     int not null,
  subject       text not null,
  subject_kn    text,
  material_type text not null,
  type_label    text,
  file_url      text not null,
  file_path     text,
  created_at    timestamptz default now()
);

create table if not exists ticker_news (
  id         bigserial primary key,
  text_en    text not null,
  text_kn    text,
  created_at timestamptz default now()
);

-- Step 3: Enable RLS
alter table gallery         enable row level security;
alter table faculty         enable row level security;
alter table notices         enable row level security;
alter table study_materials enable row level security;
alter table ticker_news     enable row level security;

-- Step 4: Policies using DO block to avoid duplicate errors
do $$
begin

  -- gallery
  if not exists (select 1 from pg_policies where tablename='gallery' and policyname='public read gallery') then
    create policy "public read gallery" on gallery for select using (true);
  end if;
  if not exists (select 1 from pg_policies where tablename='gallery' and policyname='admin all gallery') then
    create policy "admin all gallery" on gallery using (auth.role() = 'authenticated');
  end if;

  -- faculty
  if not exists (select 1 from pg_policies where tablename='faculty' and policyname='public read faculty') then
    create policy "public read faculty" on faculty for select using (true);
  end if;
  if not exists (select 1 from pg_policies where tablename='faculty' and policyname='admin all faculty') then
    create policy "admin all faculty" on faculty using (auth.role() = 'authenticated');
  end if;

  -- notices
  if not exists (select 1 from pg_policies where tablename='notices' and policyname='public read notices') then
    create policy "public read notices" on notices for select using (true);
  end if;
  if not exists (select 1 from pg_policies where tablename='notices' and policyname='admin all notices') then
    create policy "admin all notices" on notices using (auth.role() = 'authenticated');
  end if;

  -- study_materials
  if not exists (select 1 from pg_policies where tablename='study_materials' and policyname='public read study') then
    create policy "public read study" on study_materials for select using (true);
  end if;
  if not exists (select 1 from pg_policies where tablename='study_materials' and policyname='admin all study') then
    create policy "admin all study" on study_materials using (auth.role() = 'authenticated');
  end if;

  -- ticker_news
  if not exists (select 1 from pg_policies where tablename='ticker_news' and policyname='public read ticker') then
    create policy "public read ticker" on ticker_news for select using (true);
  end if;
  if not exists (select 1 from pg_policies where tablename='ticker_news' and policyname='admin all ticker') then
    create policy "admin all ticker" on ticker_news using (auth.role() = 'authenticated');
  end if;

end $$;

-- ================================================================
--  SUCCESS — "Success. No rows returned" means it worked!
--
--  Now do these 3 things:
--  1. Storage → New Bucket → "gallery-images"  (Public ON)
--  2. Storage → New Bucket → "faculty-photos"  (Public ON)
--  3. Storage → New Bucket → "study-files"     (Public ON)
--  4. Authentication → Users → Add User → your email + password
--  5. In script.js lines 1137-1138 paste your URL + anon key
-- ================================================================

-- ================================================================
--  STORAGE BUCKET POLICIES
--  Run this AFTER creating the 3 buckets in Storage dashboard
-- ================================================================

-- Allow public to view/download files (website visitors)
insert into storage.policies (name, bucket_id, operation, definition)
select 'public read gallery', 'gallery-images', 'SELECT', 'true'
where not exists (
  select 1 from storage.policies where bucket_id='gallery-images' and name='public read gallery'
);

insert into storage.policies (name, bucket_id, operation, definition)
select 'public read faculty', 'faculty-photos', 'SELECT', 'true'
where not exists (
  select 1 from storage.policies where bucket_id='faculty-photos' and name='public read faculty'
);

insert into storage.policies (name, bucket_id, operation, definition)
select 'public read study', 'study-files', 'SELECT', 'true'
where not exists (
  select 1 from storage.policies where bucket_id='study-files' and name='public read study'
);