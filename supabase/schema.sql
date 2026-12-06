-- Trilha do Direito: tabela de progresso, uma linha por usuário.
-- Cole este arquivo inteiro no SQL Editor do Supabase e clique em Run.

create table if not exists public.progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

-- Segurança: cada pessoa só enxerga e altera a própria linha.
alter table public.progress enable row level security;

drop policy if exists "ler o proprio progresso" on public.progress;
drop policy if exists "criar o proprio progresso" on public.progress;
drop policy if exists "atualizar o proprio progresso" on public.progress;
drop policy if exists "apagar o proprio progresso" on public.progress;

create policy "ler o proprio progresso" on public.progress
  for select to authenticated using (auth.uid() = user_id);
create policy "criar o proprio progresso" on public.progress
  for insert to authenticated with check (auth.uid() = user_id);
create policy "atualizar o proprio progresso" on public.progress
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "apagar o proprio progresso" on public.progress
  for delete to authenticated using (auth.uid() = user_id);
