-- Public clients may read sourced catalogue data only.
-- The service-role key used by scripts bypasses RLS and is never sent to browsers.

alter table high_schools enable row level security;
alter table universities enable row level security;
alter table departments enable row level security;
alter table admission_records enable row level security;
alter table university_campus_profiles enable row level security;
alter table campus_facilities enable row level security;
alter table campus_life_events enable row level security;
alter table simulation_routes enable row level security;

drop policy if exists public_read_high_schools on high_schools;
create policy public_read_high_schools on high_schools for select to anon, authenticated
  using (data_status in ('collected', 'verified') and is_active = true);

drop policy if exists public_read_universities on universities;
create policy public_read_universities on universities for select to anon, authenticated
  using (data_status in ('collected', 'verified'));

drop policy if exists public_read_departments on departments;
create policy public_read_departments on departments for select to anon, authenticated
  using (admission_status in ('collected', 'verified'));

drop policy if exists public_read_admissions on admission_records;
create policy public_read_admissions on admission_records for select to anon, authenticated
  using (data_status in ('collected', 'verified'));

drop policy if exists public_read_campus_profiles on university_campus_profiles;
create policy public_read_campus_profiles on university_campus_profiles for select to anon, authenticated
  using (data_status = 'verified');

drop policy if exists public_read_campus_facilities on campus_facilities;
create policy public_read_campus_facilities on campus_facilities for select to anon, authenticated
  using (data_status = 'verified');

drop policy if exists public_read_campus_events on campus_life_events;
create policy public_read_campus_events on campus_life_events for select to anon, authenticated
  using (data_status = 'verified');

drop policy if exists public_read_published_routes on simulation_routes;
create policy public_read_published_routes on simulation_routes for select to anon, authenticated
  using (data_status = 'published');
