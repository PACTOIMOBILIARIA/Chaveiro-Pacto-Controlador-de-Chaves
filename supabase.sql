create extension if not exists pgcrypto;

create table if not exists public.key_movements (
  id uuid primary key default gen_random_uuid(),
  broker text not null,
  property_address text not null,
  status text not null check (status in ('Em visita', 'Retirado', 'Devolvido', 'Agendado', 'Entregue')),
  customer_name text not null,
  operation_date date not null default current_date,
  operation_time time not null default current_time,
  phone text,
  document_note text,
  interested_address text,
  returned_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.property_catalog (
  id uuid primary key default gen_random_uuid(),
  sheet_name text not null check (sheet_name in ('APARTAMENTOS', 'CASASeSOBRADOS', 'SALASeBARRACOES')),
  tipo_imovel text check (tipo_imovel in ('APARTAMENTO', 'CASA', 'SALA')),
  placa text,
  valor text,
  bairro text,
  referencia text,
  chaveiro text,
  endereco text not null,
  proprietario text,
  taxas text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.key_locations (
  id uuid primary key default gen_random_uuid(),
  categoria text,
  gaveta text not null,
  coluna text not null check (coluna in ('A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I')),
  quantidade integer not null default 1,
  enderecos text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.team_members (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

insert into public.team_members (name)
values ('Jackson'), ('Caio'), ('Kim'), ('Cleiton'), ('Kaue'), ('Matheus'), ('Outro')
on conflict (name) do nothing;

create index if not exists key_movements_status_idx on public.key_movements (status);
create index if not exists key_movements_created_at_idx on public.key_movements (created_at desc);
create index if not exists property_catalog_sheet_name_idx on public.property_catalog (sheet_name);
create index if not exists property_catalog_chaveiro_idx on public.property_catalog (chaveiro);
create index if not exists key_locations_gaveta_coluna_idx on public.key_locations (gaveta, coluna);
create index if not exists team_members_name_idx on public.team_members (name);

alter table public.property_catalog
add column if not exists tipo_imovel text;

alter table public.property_catalog
drop constraint if exists property_catalog_tipo_imovel_check;

alter table public.property_catalog
add constraint property_catalog_tipo_imovel_check
check (tipo_imovel in ('APARTAMENTO', 'CASA', 'SALA'));

alter table public.key_movements
drop constraint if exists key_movements_status_check;

alter table public.key_movements
add constraint key_movements_status_check
check (status in ('Em visita', 'Retirado', 'Devolvido', 'Agendado', 'Entregue'));

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create or replace function public.cleanup_returned_key_movements()
returns bigint
language plpgsql
security definer
set search_path = public
as $$
declare
  deleted_count bigint;
begin
  delete from public.key_movements
  where status = 'Devolvido'
    and coalesce(returned_at, updated_at, created_at) <= now() - interval '24 hours';

  get diagnostics deleted_count = row_count;
  return deleted_count;
end;
$$;

revoke all on function public.cleanup_returned_key_movements() from public, anon, authenticated;

drop trigger if exists set_key_movements_updated_at on public.key_movements;
create trigger set_key_movements_updated_at
before update on public.key_movements
for each row
execute function public.set_updated_at();

drop trigger if exists set_property_catalog_updated_at on public.property_catalog;
create trigger set_property_catalog_updated_at
before update on public.property_catalog
for each row
execute function public.set_updated_at();

drop trigger if exists set_key_locations_updated_at on public.key_locations;
create trigger set_key_locations_updated_at
before update on public.key_locations
for each row
execute function public.set_updated_at();

drop trigger if exists set_team_members_updated_at on public.team_members;
create trigger set_team_members_updated_at
before update on public.team_members
for each row
execute function public.set_updated_at();

alter table public.key_movements enable row level security;
alter table public.property_catalog enable row level security;
alter table public.key_locations enable row level security;
alter table public.team_members enable row level security;

drop policy if exists "Permitir leitura anonima das chaves" on public.key_movements;
create policy "Permitir leitura anonima das chaves"
on public.key_movements for select
to anon
using (true);

drop policy if exists "Permitir inserir movimentacoes anonimas" on public.key_movements;
create policy "Permitir inserir movimentacoes anonimas"
on public.key_movements for insert
to anon
with check (true);

drop policy if exists "Permitir atualizar movimentacoes anonimas" on public.key_movements;
create policy "Permitir atualizar movimentacoes anonimas"
on public.key_movements for update
to anon
using (true)
with check (true);

drop policy if exists "Permitir excluir movimentacoes devolvidas anonimas" on public.key_movements;
create policy "Permitir excluir movimentacoes devolvidas anonimas"
on public.key_movements for delete
to anon
using (status = 'Devolvido');

drop policy if exists "Permitir leitura anonima dos imoveis" on public.property_catalog;
create policy "Permitir leitura anonima dos imoveis"
on public.property_catalog for select
to anon
using (true);

drop policy if exists "Permitir inserir imoveis anonimos" on public.property_catalog;
create policy "Permitir inserir imoveis anonimos"
on public.property_catalog for insert
to anon
with check (true);

drop policy if exists "Permitir atualizar imoveis anonimos" on public.property_catalog;
create policy "Permitir atualizar imoveis anonimos"
on public.property_catalog for update
to anon
using (true)
with check (true);

drop policy if exists "Permitir excluir imoveis anonimos" on public.property_catalog;
create policy "Permitir excluir imoveis anonimos"
on public.property_catalog for delete
to anon
using (true);

drop policy if exists "Permitir leitura anonima do chaveiro" on public.key_locations;
create policy "Permitir leitura anonima do chaveiro"
on public.key_locations for select
to anon
using (true);

drop policy if exists "Permitir inserir chaveiro anonimo" on public.key_locations;
create policy "Permitir inserir chaveiro anonimo"
on public.key_locations for insert
to anon
with check (true);

drop policy if exists "Permitir atualizar chaveiro anonimo" on public.key_locations;
create policy "Permitir atualizar chaveiro anonimo"
on public.key_locations for update
to anon
using (true)
with check (true);

drop policy if exists "Permitir excluir chaveiro anonimo" on public.key_locations;
create policy "Permitir excluir chaveiro anonimo"
on public.key_locations for delete
to anon
using (true);

drop policy if exists "Permitir leitura anonima da equipe" on public.team_members;
create policy "Permitir leitura anonima da equipe"
on public.team_members for select
to anon
using (true);

drop policy if exists "Permitir inserir equipe anonima" on public.team_members;
create policy "Permitir inserir equipe anonima"
on public.team_members for insert
to anon
with check (true);

drop policy if exists "Permitir atualizar equipe anonima" on public.team_members;
create policy "Permitir atualizar equipe anonima"
on public.team_members for update
to anon
using (true)
with check (true);

drop policy if exists "Permitir excluir equipe anonima" on public.team_members;
create policy "Permitir excluir equipe anonima"
on public.team_members for delete
to anon
using (true);

do $$
begin
  alter publication supabase_realtime add table public.key_movements;
exception
  when duplicate_object then null;
end;
$$;

do $$
begin
  alter publication supabase_realtime add table public.property_catalog;
exception
  when duplicate_object then null;
end;
$$;

do $$
begin
  alter publication supabase_realtime add table public.key_locations;
exception
  when duplicate_object then null;
end;
$$;

do $$
begin
  alter publication supabase_realtime add table public.team_members;
exception
  when duplicate_object then null;
end;
$$;
