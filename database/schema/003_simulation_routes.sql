-- Player-facing routes are fictional game mechanics, separate from sourced facts.
create table if not exists simulation_routes (
  id uuid primary key default gen_random_uuid(),
  route_key text not null unique,
  name text not null,
  summary text not null,
  requirement jsonb not null default '{}'::jsonb,
  effects jsonb not null default '{}'::jsonb,
  consequence text not null,
  is_fictional boolean not null default true,
  data_status text not null default 'draft'
);

create table if not exists simulation_route_choices (
  id uuid primary key default gen_random_uuid(),
  route_id uuid not null references simulation_routes(id) on delete cascade,
  choice_key text not null,
  label text not null,
  description text not null,
  effects jsonb not null default '{}'::jsonb,
  unique (route_id, choice_key)
);
