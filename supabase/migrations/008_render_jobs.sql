create table if not exists public.render_jobs (
  id uuid primary key,
  workspace_id uuid not null references public.workspaces(id),
  project_id uuid not null references public.video_projects(id) on delete cascade,
  status text not null default 'queued',
  progress integer not null default 0,
  manifest jsonb not null,
  output_path text,
  error_message text,
  claimed_at timestamptz,
  claimed_by text,
  attempts integer not null default 0,
  requested_by uuid not null references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.render_jobs enable row level security;
grant select, insert on public.render_jobs to authenticated;

create policy "workspace members can read render jobs" on public.render_jobs for select to authenticated using (exists (select 1 from public.workspace_members wm where wm.workspace_id = render_jobs.workspace_id and wm.user_id = (select auth.uid())));
create policy "workspace editors can create render jobs" on public.render_jobs for insert to authenticated with check (requested_by = (select auth.uid()) and exists (select 1 from public.workspace_members wm where wm.workspace_id = render_jobs.workspace_id and wm.user_id = (select auth.uid()) and wm.role in ('owner', 'admin', 'editor')));

create or replace function public.claim_next_render_job(worker_id text)
returns setof public.render_jobs
language plpgsql
security definer
set search_path = ''
as $$
declare
  claimed public.render_jobs;
begin
  update public.render_jobs
  set status = 'processing', claimed_at = now(), claimed_by = worker_id, attempts = attempts + 1, updated_at = now()
  where id = (
    select id from public.render_jobs
    where status = 'queued'
    order by created_at asc
    for update skip locked
    limit 1
  )
  returning * into claimed;
  if claimed.id is not null then return next claimed; end if;
  return;
end;
$$;

revoke all on function public.claim_next_render_job(text) from public;
grant execute on function public.claim_next_render_job(text) to service_role;
