-- Banco do "Minhas finanças" (Supabase). Pode rodar de novo sem perder dados.
create table if not exists public.registros(
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  id text not null check(length(id) between 1 and 80),
  dados jsonb not null check(jsonb_typeof(dados)='object' and octet_length(dados::text)<=50000),
  primary key(user_id,id)
);
-- Cada pessoa lê e muda só as próprias linhas.
alter table public.registros enable row level security;
revoke all on public.registros from anon,authenticated;
grant select,insert,update,delete on public.registros to authenticated;
drop policy if exists "so os proprios dados" on public.registros;
create policy "so os proprios dados" on public.registros for all to authenticated
  using((select auth.uid())=user_id) with check((select auth.uid())=user_id);

-- Só cria conta quem tem o código de convite, guardado em interno.convite.
create schema if not exists interno;
revoke all on schema interno from public;
create table if not exists interno.convite(codigo text primary key);
alter table interno.convite enable row level security;
create or replace function interno.conferir_convite() returns trigger language plpgsql security definer set search_path='' as $$
begin
  if not exists(select 1 from interno.convite where codigo=upper(trim(new.raw_user_meta_data->>'convite'))) then
    raise exception 'convite invalido';
  end if;
  new.raw_user_meta_data=new.raw_user_meta_data-'convite';
  return new;
end $$;
revoke all on function interno.conferir_convite() from public;
drop trigger if exists conferir_convite on auth.users;
create trigger conferir_convite before insert on auth.users for each row execute function interno.conferir_convite();

-- A pessoa pode apagar a própria conta; os registros dela somem junto.
create or replace function public.excluir_minha_conta() returns void language sql security definer set search_path='' as $$
  delete from auth.users where id=(select auth.uid());
$$;
revoke all on function public.excluir_minha_conta() from public,anon;
grant execute on function public.excluir_minha_conta() to authenticated;
