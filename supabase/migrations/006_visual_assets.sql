create table if not exists public.visual_assets (
  id uuid primary key,
  workspace_id uuid not null references public.workspaces(id),
  project_id uuid references public.video_projects(id),
  provider text not null,
  prompt text not null,
  mode text not null,
  style text not null,
  aspect_ratio text not null,
  storage_path text not null unique,
  mime_type text not null,
  format text not null,
  status text not null default 'completed',
  created_by uuid not null references auth.users(id),
  created_at timestamptz not null default now()
);

alter table public.visual_assets enable row level security;
grant select, insert on public.visual_assets to authenticated;

create policy "workspace members can read visual assets"
on public.visual_assets for select to authenticated
using (exists (select 1 from public.workspace_members wm where wm.workspace_id = visual_assets.workspace_id and wm.user_id = (select auth.uid())));

create policy "workspace editors can create visual assets"
on public.visual_assets for insert to authenticated
with check (created_by = (select auth.uid()) and exists (select 1 from public.workspace_members wm where wm.workspace_id = visual_assets.workspace_id and wm.user_id = (select auth.uid()) and wm.role in ('owner', 'admin', 'editor')));
