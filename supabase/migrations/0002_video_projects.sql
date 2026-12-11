-- BUILD 003 draft migration. Review and apply only after workspace migration.
create table if not exists public.video_projects (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  title text not null,
  video_type text not null check (video_type in ('Faceless', 'AI Avatar', 'Mixed')),
  automation_mode text not null default 'Semi-automatic' check (automation_mode in ('Semi-automatic', 'Full-automatic')),
  status text not null default 'Draft' check (status in ('Draft', 'Dalam proses', 'Menunggu review', 'Selesai')),
  created_by uuid not null references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.video_projects enable row level security;

create policy "workspace members can read projects" on public.video_projects
  for select using (exists (select 1 from public.workspace_members m where m.workspace_id = public.video_projects.workspace_id and m.user_id = auth.uid()));

create policy "workspace editors can create projects" on public.video_projects
  for insert with check (exists (select 1 from public.workspace_members m where m.workspace_id = public.video_projects.workspace_id and m.user_id = auth.uid() and m.role in ('owner', 'admin', 'editor')));
