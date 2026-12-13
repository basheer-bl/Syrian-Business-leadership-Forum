create table public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admin_users enable row level security;
grant select on public.admin_users to authenticated;
create policy admin_read_own on public.admin_users for select to authenticated using (user_id = (select auth.uid()));

create table public.investor_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '' check (char_length(full_name) <= 120),
  company text not null default '' check (char_length(company) <= 160),
  phone text not null default '' check (char_length(phone) <= 40),
  location text not null default '' check (char_length(location) <= 160),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.investor_profiles enable row level security;
grant select, insert, update on public.investor_profiles to authenticated;
create policy profile_select on public.investor_profiles for select to authenticated using (user_id = (select auth.uid()));
create policy profile_insert on public.investor_profiles for insert to authenticated with check (user_id = (select auth.uid()));
create policy profile_update on public.investor_profiles for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

create table public.opportunities (
 id uuid primary key default gen_random_uuid(), reference text not null unique,
 title_ar text not null, title_en text not null, summary_ar text not null default '', summary_en text not null default '',
 description_ar text not null default '', description_en text not null default '',
 sector_ar text not null default '', sector_en text not null default '', location_ar text not null default '', location_en text not null default '',
 investment_model_ar text not null default '', investment_model_en text not null default '', capital_display text not null default '',
 image_url text, availability text not null default 'open' check (availability in ('open','coming_soon','closed')),
 status text not null default 'draft' check (status in ('draft','published','archived')),
 home_slot smallint unique check (home_slot between 1 and 3),
 created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
 check (home_slot is null or status = 'published')
);
create table public.programs (
 id uuid primary key default gen_random_uuid(), slug text not null unique,
 title_ar text not null, title_en text not null, summary_ar text not null default '', summary_en text not null default '',
 body_ar text not null default '', body_en text not null default '', image_url text,
 status text not null default 'draft' check (status in ('draft','published','archived')),
 home_slot smallint unique check (home_slot between 1 and 3),
 created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
 check (home_slot is null or status = 'published')
);
create table public.events (
 id uuid primary key default gen_random_uuid(), slug text not null unique,
 title_ar text not null, title_en text not null, description_ar text not null default '', description_en text not null default '',
 location_ar text not null default '', location_en text not null default '', format_ar text not null default '', format_en text not null default '',
 starts_at timestamptz, ends_at timestamptz, image_url text,
 status text not null default 'draft' check (status in ('draft','published','archived')),
 home_slot smallint unique check (home_slot between 1 and 2),
 created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
 check (ends_at is null or starts_at is null or ends_at >= starts_at),
 check (home_slot is null or status = 'published')
);
create table public.articles (
 id uuid primary key default gen_random_uuid(), slug text not null unique,
 title_ar text not null, title_en text not null, summary_ar text not null default '', summary_en text not null default '',
 body_ar text not null default '', body_en text not null default '', category_ar text not null default '', category_en text not null default '',
 image_url text, published_at timestamptz,
 status text not null default 'draft' check (status in ('draft','published','archived')),
 home_slot smallint unique check (home_slot between 1 and 3),
 created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
 check (home_slot is null or status = 'published')
);
create table public.board_members (
 id uuid primary key default gen_random_uuid(), name_ar text not null, name_en text not null, role_ar text not null, role_en text not null,
 photo_url text, sort_order integer not null default 0, published boolean not null default false,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
do $$
declare t text;
begin
 for t in select unnest(array['opportunities','programs','events','articles','board_members']) loop
  execute format('alter table public.%I enable row level security',t);
  execute format('grant select on public.%I to anon, authenticated',t);
  execute format('grant insert, update, delete on public.%I to authenticated',t);
  execute format('create policy admin_all on public.%I for all to authenticated using (exists (select 1 from public.admin_users where user_id = (select auth.uid()))) with check (exists (select 1 from public.admin_users where user_id = (select auth.uid())))',t);
  if t = 'board_members' then
   execute format('create policy published_read on public.%I for select to anon, authenticated using (published)',t);
  else
   execute format('create policy published_read on public.%I for select to anon, authenticated using (status = ''published'')',t);
  end if;
 end loop;
end $$;

create table public.saved_opportunities (
 user_id uuid not null references auth.users(id) on delete cascade,
 opportunity_id uuid not null references public.opportunities(id) on delete cascade,
 created_at timestamptz not null default now(), primary key (user_id,opportunity_id)
);
alter table public.saved_opportunities enable row level security;
grant select, insert, delete on public.saved_opportunities to authenticated;
create policy saved_read on public.saved_opportunities for select to authenticated using (user_id=(select auth.uid()));
create policy saved_insert on public.saved_opportunities for insert to authenticated with check (
 user_id=(select auth.uid()) and exists (select 1 from public.opportunities where id=opportunity_id and status='published')
);
create policy saved_delete on public.saved_opportunities for delete to authenticated using (user_id=(select auth.uid()));

create table public.form_submissions (
 id uuid primary key default gen_random_uuid(),
 kind text not null check (kind in ('contact','membership','volunteer','event_registration','investment')),
 full_name text not null check (char_length(full_name) between 1 and 120),
 email text not null check (char_length(email) between 3 and 254),
 company text not null default '', location text not null default '', subject text not null default '', message text not null default '',
 details jsonb not null default '{}'::jsonb check (jsonb_typeof(details)='object' and octet_length(details::text) <= 8192),
 user_id uuid references auth.users(id) on delete set null,
 opportunity_id uuid references public.opportunities(id) on delete set null,
 event_id uuid references public.events(id) on delete set null,
 status text not null default 'new' check (status in ('new','in_review','contacted','closed')),
 created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
 check (char_length(company)<=160 and char_length(location)<=160 and char_length(subject)<=200 and char_length(message)<=5000)
);
alter table public.form_submissions enable row level security;
grant select, update on public.form_submissions to authenticated;
create policy submissions_admin_read on public.form_submissions for select to authenticated using (exists(select 1 from public.admin_users where user_id=(select auth.uid())));
create policy submissions_admin_update on public.form_submissions for update to authenticated using (exists(select 1 from public.admin_users where user_id=(select auth.uid()))) with check (exists(select 1 from public.admin_users where user_id=(select auth.uid())));
create index form_submissions_status_created_idx on public.form_submissions(status, created_at desc);
create index form_submissions_user_idx on public.form_submissions(user_id);
create index form_submissions_opportunity_idx on public.form_submissions(opportunity_id);
create index form_submissions_event_idx on public.form_submissions(event_id);
create index saved_opportunities_opportunity_idx on public.saved_opportunities(opportunity_id);

create function public.set_updated_at() returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at = now(); return new; end $$;
revoke all on function public.set_updated_at() from public, anon, authenticated;
do $$
declare t text;
begin
 for t in select unnest(array['investor_profiles','opportunities','programs','events','articles','board_members','form_submissions']) loop
  execute format('create trigger set_updated_at before update on public.%I for each row execute function public.set_updated_at()',t);
 end loop;
end $$;
