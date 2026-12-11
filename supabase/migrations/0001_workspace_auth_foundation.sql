-- BUILD 002 draft migration. Review before applying to any Supabase project.
create table if not exists public.workspaces (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  owner_id uuid not null references auth.users(id),
  created_at timestamptz not null default now()
);

create table if not exists public.workspace_members (
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('owner', 'admin', 'editor', 'viewer')),
  created_at timestamptz not null default now(),
  primary key (workspace_id, user_id)
);

alter table public.workspaces enable row level security;
alter table public.workspace_members enable row level security;

create policy "members can read their workspaces" on public.workspaces
  for select using (exists (select 1 from public.workspace_members m where m.workspace_id = public.workspaces.id and m.user_id = auth.uid()));

create policy "members can read workspace membership" on public.workspace_members
  for select using (user_id = auth.uid() or exists (select 1 from public.workspace_members m where m.workspace_id = public.workspace_members.workspace_id and m.user_id = auth.uid()));
