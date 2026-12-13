-- Meitheal fundraising workspace.
-- Local development can run on the file store in fundraising/.data.
-- Apply this migration on the Supabase free tier when you are ready to share data.
-- Theme embeddings are nullable until a later job fills them. Matching uses theme tokens until then.

create extension if not exists pgcrypto;
create extension if not exists vector;

create table if not exists public.charities (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references auth.users (id) on delete cascade,
  name text not null default '',
  website_url text not null default '',
  rcn text not null default '',
  chy text not null default '',
  sample boolean not null default false,
  brand_kit jsonb not null default '{}'::jsonb,
  year_label text not null default '',
  annual_expenditure numeric,
  direct_users_count integer,
  clinical_interactions_count integer,
  statutory_income numeric,
  unrestricted_income numeric,
  total_income numeric,
  services jsonb not null default '[]'::jsonb,
  team jsonb not null default '[]'::jsonb,
  proof jsonb not null default '[]'::jsonb,
  awards jsonb not null default '[]'::jsonb,
  capacity jsonb not null default '{}'::jsonb,
  scrape_notes text,
  pdf_notes text,
  truth_verified_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.irish_funders (
  id text primary key,
  name text not null,
  kind text not null check (kind in ('grant', 'foundation', 'corporate')),
  sector text not null,
  archetype text not null,
  decision_route text not null check (decision_route in ('direct_csr', 'foundation', 'portal', 'medical_affairs', 'staff_vote_poll')),
  priority text not null,
  ireland_confidence text not null,
  website_url text,
  last_http_status integer,
  themes text[] not null default '{}',
  counties text[] not null default '{}',
  footprint text not null default '',
  footprint_url text,
  recent_hook text,
  recent_hook_url text,
  co_funding_plain text not null,
  deadline date,
  deadline_note text not null default '',
  budget_note text not null default '',
  occupied_by text[] not null default '{}',
  default_include boolean not null default true,
  notes text not null default '',
  theme_embedding vector(384),
  updated_at timestamptz not null default now()
);

create table if not exists public.funder_contacts (
  id text primary key,
  funder_id text not null references public.irish_funders (id) on delete cascade,
  name text,
  title text,
  email text,
  confidence text not null check (confidence in ('VERIFIED_EMAIL', 'VERIFIED_INBOX_OR_PORTAL', 'NAME_VERIFIED_NEEDS_INTRO')),
  source_url text,
  linkedin_query text,
  switchboard text,
  note text,
  constraint funder_contacts_email_requires_verified check (
    email is null or confidence = 'VERIFIED_EMAIL'
  )
);

create table if not exists public.occupied_doors (
  id bigint generated always as identity primary key,
  corporate_id text not null references public.irish_funders (id) on delete cascade,
  locked_with text not null,
  detail text not null,
  source_url text not null,
  last_http_status integer not null
);

create table if not exists public.funder_overrides (
  charity_id uuid not null references public.charities (id) on delete cascade,
  funder_id text not null references public.irish_funders (id) on delete cascade,
  force_include boolean not null default false,
  primary key (charity_id, funder_id)
);

create table if not exists public.proposals (
  id uuid primary key default gen_random_uuid(),
  charity_id uuid not null references public.charities (id) on delete cascade,
  funder_id text not null references public.irish_funders (id),
  stage text not null default 'identified' check (stage in ('identified', 'warm_intro', 'sent', 'call', 'funded', 'stewardship')),
  selected_tier integer not null default 1 check (selected_tier in (1, 2, 3)),
  seasonal boolean not null default false,
  email_html text not null default '',
  proposal_html text not null default '',
  internal_html text not null default '',
  funded_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (charity_id, funder_id)
);

create table if not exists public.donor_obligations (
  id uuid primary key default gen_random_uuid(),
  proposal_id uuid not null references public.proposals (id) on delete cascade,
  title text not null,
  detail text not null default '',
  due_on date not null,
  status text not null default 'open' check (status in ('open', 'done'))
);

alter table public.charities enable row level security;
alter table public.proposals enable row level security;
alter table public.donor_obligations enable row level security;
alter table public.funder_overrides enable row level security;
alter table public.irish_funders enable row level security;
alter table public.funder_contacts enable row level security;
alter table public.occupied_doors enable row level security;

create policy "owners read charities" on public.charities for select using (auth.uid() = owner_id);
create policy "owners write charities" on public.charities for insert with check (auth.uid() = owner_id);
create policy "owners update charities" on public.charities for update using (auth.uid() = owner_id);
create policy "owners delete charities" on public.charities for delete using (auth.uid() = owner_id);

create policy "owners read proposals" on public.proposals for select using (
  exists (select 1 from public.charities c where c.id = charity_id and c.owner_id = auth.uid())
);
create policy "owners write proposals" on public.proposals for all using (
  exists (select 1 from public.charities c where c.id = charity_id and c.owner_id = auth.uid())
) with check (
  exists (select 1 from public.charities c where c.id = charity_id and c.owner_id = auth.uid())
);

create policy "owners read obligations" on public.donor_obligations for select using (
  exists (
    select 1 from public.proposals p
    join public.charities c on c.id = p.charity_id
    where p.id = proposal_id and c.owner_id = auth.uid()
  )
);
create policy "owners write obligations" on public.donor_obligations for all using (
  exists (
    select 1 from public.proposals p
    join public.charities c on c.id = p.charity_id
    where p.id = proposal_id and c.owner_id = auth.uid()
  )
) with check (
  exists (
    select 1 from public.proposals p
    join public.charities c on c.id = p.charity_id
    where p.id = proposal_id and c.owner_id = auth.uid()
  )
);

create policy "owners read overrides" on public.funder_overrides for select using (
  exists (select 1 from public.charities c where c.id = charity_id and c.owner_id = auth.uid())
);
create policy "owners write overrides" on public.funder_overrides for all using (
  exists (select 1 from public.charities c where c.id = charity_id and c.owner_id = auth.uid())
) with check (
  exists (select 1 from public.charities c where c.id = charity_id and c.owner_id = auth.uid())
);

create policy "authenticated read funders" on public.irish_funders for select to authenticated using (true);
create policy "authenticated read contacts" on public.funder_contacts for select to authenticated using (true);
create policy "authenticated read doors" on public.occupied_doors for select to authenticated using (true);
