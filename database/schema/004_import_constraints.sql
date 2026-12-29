-- Natural keys used by repeatable source imports.
create unique index if not exists universities_name_year_key on universities (official_name, data_year);
create unique index if not exists departments_university_name_year_key on departments (university_id, name, data_year);
create unique index if not exists admission_source_code_year_channel_key on admission_records (source_department_code, admission_year, admission_channel);
