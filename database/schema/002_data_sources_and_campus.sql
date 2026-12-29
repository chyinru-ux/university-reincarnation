-- Provenance and campus-life data are separate from admissions facts.
create table if not exists data_sources (
  id uuid primary key default gen_random_uuid(),
  source_name text not null,
  publisher text not null,
  source_url text not null,
  license_name text,
  retrieved_at timestamptz not null default now(),
  data_year integer,
  source_type text not null,
  notes text
);

create table if not exists import_runs (
  id uuid primary key default gen_random_uuid(),
  source_id uuid references data_sources(id),
  input_path text not null,
  started_at timestamptz not null default now(),
  completed_at timestamptz,
  row_count integer not null default 0,
  accepted_count integer not null default 0,
  rejected_count integer not null default 0,
  status text not null default 'started',
  error_summary text
);

create table if not exists university_campus_profiles (
  id uuid primary key default gen_random_uuid(),
  university_id uuid references universities(id),
  profile_type text not null,
  title text not null,
  description text not null,
  source_id uuid references data_sources(id),
  data_status text not null default 'pending',
  is_fictional boolean not null default false,
  verified_at timestamptz
);

create table if not exists campus_facilities (
  id uuid primary key default gen_random_uuid(),
  university_id uuid references universities(id),
  facility_type text not null,
  name text not null,
  description text,
  source_id uuid references data_sources(id),
  data_status text not null default 'pending'
);

create table if not exists campus_life_events (
  id uuid primary key default gen_random_uuid(),
  university_id uuid references universities(id),
  event_category text not null,
  title text not null,
  description text not null,
  trigger_conditions jsonb not null default '{}'::jsonb,
  source_id uuid references data_sources(id),
  is_fictional boolean not null default true,
  data_status text not null default 'pending'
);
