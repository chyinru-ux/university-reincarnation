-- Phase 0 schema contract. Populate only with sourced and verified data.
create table if not exists high_schools (
  id uuid primary key default gen_random_uuid(), name text not null, city text not null,
  school_type text not null, ownership text not null, graduate_count integer,
  data_year integer not null, source_url text, data_status text not null default 'pending', is_active boolean not null default false
);
create table if not exists universities (
  id uuid primary key default gen_random_uuid(), official_name text not null, short_name text,
  city text, ownership text, school_type text, website text, logo_url text,
  data_year integer not null, data_status text not null default 'pending', is_active boolean not null default false
);
create table if not exists departments (
  id uuid primary key default gen_random_uuid(), university_id uuid not null references universities(id),
  name text not null, degree_level text not null default '學士班', description text,
  admission_status text not null default 'pending', data_year integer not null, official_url text
);
create table if not exists interest_categories (
  id uuid primary key default gen_random_uuid(), name text not null unique, is_active boolean not null default true
);
create table if not exists departments_interests (
  department_id uuid not null references departments(id), interest_id uuid not null references interest_categories(id),
  primary key (department_id, interest_id)
);
create table if not exists admission_records (
  id uuid primary key default gen_random_uuid(), department_id uuid not null references departments(id),
  source_department_code text, admission_year integer not null, admission_channel text not null, quota integer, applicant_count integer,
  admitted_count integer, enrollment_count integer, minimum_score numeric, scoring_rules jsonb,
  source_url text, verified_at timestamptz, data_status text not null default 'pending'
);
