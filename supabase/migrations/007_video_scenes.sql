create table if not exists public.video_scenes (
  id uuid primary key,
  workspace_id uuid not null references public.workspaces(id),
  project_id uuid not null references public.video_projects(id) on delete cascade,
  scene_order integer not null default 0,
  title text not null,
  duration_seconds integer not null default 5,
  visual_type text not null default 'image',
  narration text not null default '',
  notes text not null default '',
  created_by uuid not null references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.video_scenes enable row level security;
grant select, insert, update on public.video_scenes to authenticated;

create policy "workspace members can read video scenes"
on public.video_scenes for select to authenticated
using (exists (select 1 from public.workspace_members wm where wm.workspace_id = video_scenes.workspace_id and wm.user_id = (select auth.uid())));

create policy "workspace editors can create video scenes"
on public.video_scenes for insert to authenticated
with check (created_by = (select auth.uid()) and exists (select 1 from public.workspace_members wm where wm.workspace_id = video_scenes.workspace_id and wm.user_id = (select auth.uid()) and wm.role in ('owner', 'admin', 'editor')));

create policy "workspace editors can update video scenes"
on public.video_scenes for update to authenticated
using (exists (select 1 from public.workspace_members wm where wm.workspace_id = video_scenes.workspace_id and wm.user_id = (select auth.uid()) and wm.role in ('owner', 'admin', 'editor')))
with check (exists (select 1 from public.workspace_members wm where wm.workspace_id = video_scenes.workspace_id and wm.user_id = (select auth.uid()) and wm.role in ('owner', 'admin', 'editor')));
