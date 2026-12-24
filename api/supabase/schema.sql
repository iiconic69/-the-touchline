
-- THE TOUCHLINE: Supabase starter schema
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique,
  display_name text,
  avatar_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.favorite_teams (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  team_name text not null,
  created_at timestamptz not null default now(),
  unique(user_id, team_name)
);

create table if not exists public.saved_fixtures (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  provider_fixture_id bigint not null,
  created_at timestamptz not null default now(),
  unique(user_id, provider_fixture_id)
);

create table if not exists public.discussions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 2000),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.favorite_teams enable row level security;
alter table public.saved_fixtures enable row level security;
alter table public.discussions enable row level security;

create policy "Profiles readable" on public.profiles
for select using (true);

create policy "Users insert own profile" on public.profiles
for insert with check (auth.uid() = id);

create policy "Users update own profile" on public.profiles
for update using (auth.uid() = id)
with check (auth.uid() = id);

create policy "Users manage own favorite teams" on public.favorite_teams
for all using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "Users manage own saved fixtures" on public.saved_fixtures
for all using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "Discussions readable" on public.discussions
for select using (true);

create policy "Signed-in users create own discussions" on public.discussions
for insert with check (auth.uid() = user_id);

create policy "Users delete own discussions" on public.discussions
for delete using (auth.uid() = user_id);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'display_name', ''));
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();
