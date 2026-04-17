create table users (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null unique,
  password_hash text not null,
  resume_url text,
  preferences jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table jobs (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  company text not null,
  location text not null,
  city text,
  state text,
  country text default 'Brasil',
  modality text not null check (modality in ('Remoto', 'Hibrido', 'Presencial')),
  salary text,
  salary_min integer,
  area text,
  stack text[] not null default '{}',
  tags text[] not null default '{}',
  description text not null,
  requirements text[] not null default '{}',
  benefits text[] not null default '{}',
  source text not null,
  source_url text not null,
  published_at timestamptz,
  expires_at timestamptz,
  created_at timestamptz not null default now()
);

create table favorites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(id) on delete cascade,
  job_id uuid not null references jobs(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id, job_id)
);

create table alerts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(id) on delete cascade,
  keywords text not null,
  filters_json jsonb not null default '{}'::jsonb,
  channels text[] not null default array['email'],
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table scrape_logs (
  id uuid primary key default gen_random_uuid(),
  source text not null,
  status text not null check (status in ('online', 'warning', 'error')),
  message text,
  collected integer not null default 0,
  executed_at timestamptz not null default now()
);

create table job_duplicates (
  id uuid primary key default gen_random_uuid(),
  left_job_id uuid not null references jobs(id) on delete cascade,
  right_job_id uuid not null references jobs(id) on delete cascade,
  score numeric(4, 3) not null,
  status text not null default 'pending',
  created_at timestamptz not null default now()
);

create index jobs_search_idx on jobs using gin (
  to_tsvector(
    'portuguese',
    coalesce(title, '') || ' ' ||
    coalesce(company, '') || ' ' ||
    coalesce(description, '') || ' ' ||
    coalesce(area, '')
  )
);

create index jobs_filters_idx on jobs (city, state, modality, area, published_at);
create index favorites_user_idx on favorites (user_id);
create index alerts_user_idx on alerts (user_id);
