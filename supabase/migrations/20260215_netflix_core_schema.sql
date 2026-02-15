create extension if not exists pgcrypto;

create table if not exists public.nf_users (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  password_hash text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.nf_profiles (
  user_id uuid primary key references public.nf_users(id) on delete cascade,
  full_name text not null,
  avatar_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.nf_titles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  synopsis text not null,
  genre text not null,
  maturity_rating text not null default '16+',
  release_year int not null,
  duration_label text not null,
  poster_url text not null,
  backdrop_url text not null,
  video_url text not null,
  featured_rank int not null default 999,
  created_at timestamptz not null default now()
);

create table if not exists public.nf_my_list (
  user_id uuid not null references public.nf_users(id) on delete cascade,
  title_id uuid not null references public.nf_titles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, title_id)
);

create index if not exists nf_titles_genre_idx on public.nf_titles(genre);
create index if not exists nf_titles_featured_rank_idx on public.nf_titles(featured_rank);
create index if not exists nf_my_list_user_id_idx on public.nf_my_list(user_id);

create or replace function public.nf_set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists nf_users_set_updated_at on public.nf_users;
create trigger nf_users_set_updated_at
before update on public.nf_users
for each row
execute procedure public.nf_set_updated_at();

alter table public.nf_users enable row level security;
alter table public.nf_profiles enable row level security;
alter table public.nf_titles enable row level security;
alter table public.nf_my_list enable row level security;

drop policy if exists nf_titles_read on public.nf_titles;
create policy nf_titles_read on public.nf_titles for select using (true);

drop policy if exists nf_my_list_all on public.nf_my_list;
create policy nf_my_list_all on public.nf_my_list for all using (true) with check (true);

revoke all on table public.nf_users from anon, authenticated;
revoke all on table public.nf_profiles from anon, authenticated;
grant select on table public.nf_titles to anon, authenticated;
grant select, insert, delete on table public.nf_my_list to anon, authenticated;

create or replace function public.nf_register(p_email text, p_password text, p_full_name text)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_user public.nf_users%rowtype;
  v_name text;
begin
  if p_email is null or length(trim(p_email)) < 5 then
    raise exception 'INVALID_EMAIL';
  end if;
  if p_password is null or length(p_password) < 8 then
    raise exception 'INVALID_PASSWORD';
  end if;

  v_name := coalesce(nullif(trim(p_full_name), ''), 'Member');

  insert into public.nf_users (email, password_hash)
  values (lower(trim(p_email)), extensions.crypt(p_password, extensions.gen_salt('bf', 10)))
  returning * into v_user;

  insert into public.nf_profiles (user_id, full_name) values (v_user.id, v_name);

  return jsonb_build_object('id', v_user.id, 'email', v_user.email, 'full_name', v_name);
exception
  when unique_violation then
    raise exception 'EMAIL_EXISTS';
end;
$$;

create or replace function public.nf_login(p_email text, p_password text)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_user_id uuid;
  v_email text;
  v_full_name text;
begin
  select u.id, u.email, p.full_name
    into v_user_id, v_email, v_full_name
  from public.nf_users u
  join public.nf_profiles p on p.user_id = u.id
  where u.email = lower(trim(p_email))
    and u.password_hash = extensions.crypt(p_password, u.password_hash)
  limit 1;

  if v_user_id is null then
    return null;
  end if;

  return jsonb_build_object('id', v_user_id, 'email', v_email, 'full_name', v_full_name);
end;
$$;

create or replace function public.nf_get_user(p_user_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_email text;
  v_full_name text;
begin
  select u.email, p.full_name
    into v_email, v_full_name
  from public.nf_users u
  join public.nf_profiles p on p.user_id = u.id
  where u.id = p_user_id
  limit 1;

  if v_email is null then
    return null;
  end if;

  return jsonb_build_object('id', p_user_id, 'email', v_email, 'full_name', v_full_name);
end;
$$;

revoke all on function public.nf_register(text, text, text) from public;
revoke all on function public.nf_login(text, text) from public;
revoke all on function public.nf_get_user(uuid) from public;
grant execute on function public.nf_register(text, text, text) to anon, authenticated;
grant execute on function public.nf_login(text, text) to anon, authenticated;
grant execute on function public.nf_get_user(uuid) to anon, authenticated;
