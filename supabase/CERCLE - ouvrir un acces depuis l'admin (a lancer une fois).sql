-- ═════════════════════════════════════════════════════════════════
-- SCHICGIRL — Le Cercle : ouvrir un accès depuis l'admin du forum
--
-- À lancer UNE FOIS dans Supabase (projet ouwzbqmmtbxqtffghncg) :
-- SQL Editor > New query > colle tout > Run.
--
-- CE QUE ÇA FAIT
-- Un panneau « Ouvrir un accès » dans l'admin du forum : tu tapes l'email
-- de la cliente (celui de son paiement Selar), tu cliques, et son accès
-- s'ouvre pour 30 jours. Plus de commande à taper.
--
-- Si la cliente n'a PAS ENCORE de compte (elle a payé avant de le créer),
-- l'accès est mis « en attente » : il s'applique tout seul à la minute où
-- elle crée son compte, avec la bonne date de fin.
--
-- CE QUE ÇA NE TOUCHE PAS
-- Aucune donnée existante n'est modifiée ni supprimée. Il ajoute :
--   1 table  access_pending         (les accès en attente, invisible du site)
--   3 fonctions  admin_open_access, admin_pending_access, apply_pending_access
--   1 déclencheur  trg_apply_pending_access (sur la création d'un profil)
-- Seul un compte dont le role est « admin » peut ouvrir un accès.
-- ═════════════════════════════════════════════════════════════════

-- 1. les accès en attente (personne ne peut la lire depuis le site)
create table if not exists public.access_pending (
  id          bigserial primary key,
  email       text        not null,
  until       date        not null,
  created_at  timestamptz not null default now(),
  applied_at  timestamptz
);
alter table public.access_pending enable row level security;
revoke all on public.access_pending from anon, authenticated;

-- 2. ouvrir (ou prolonger) un accès. Réservé aux admins.
create or replace function public.admin_open_access(p_email text, p_days int default 30)
returns jsonb
language plpgsql security definer set search_path = public, auth
as $fn$
declare
  v_email text := lower(btrim(coalesce(p_email, '')));
  v_uid   uuid;
  v_cur   date;
  v_name  text;
  v_until date;
begin
  if auth.uid() is null
     or not exists (select 1 from public.profiles where id = auth.uid() and role = 'admin') then
    raise exception 'admin seulement';
  end if;
  if v_email !~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$' then
    raise exception 'email invalide';
  end if;
  if p_days is null or p_days < 1 or p_days > 400 then
    raise exception 'duree invalide';
  end if;

  select id into v_uid from auth.users where lower(email) = v_email limit 1;

  if v_uid is not null then
    select access_until, btrim(coalesce(first_name, '') || ' ' || coalesce(last_name, ''))
      into v_cur, v_name
      from public.profiles where id = v_uid;
    if found then
      -- on repart de la fin de l'accès en cours, ou d'aujourd'hui : aucun jour perdu
      v_until := greatest(coalesce(v_cur, current_date), current_date) + p_days;
      update public.profiles set access_until = v_until where id = v_uid;
      return jsonb_build_object('status', 'opened', 'until', v_until, 'name', v_name);
    end if;
  end if;

  -- pas de compte (ou pas encore de profil) : en attente, la date part d'aujourd'hui
  v_until := current_date + p_days;
  insert into public.access_pending (email, until) values (v_email, v_until);
  return jsonb_build_object('status', 'pending', 'until', v_until);
end
$fn$;

-- 3. la liste des accès en attente, pour l'afficher dans le panneau
create or replace function public.admin_pending_access()
returns table (email text, until date)
language sql stable security definer set search_path = public
as $fn$
  select p.email, p.until
    from public.access_pending p
   where p.applied_at is null
     and p.until >= current_date
     and exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
   order by p.created_at desc;
$fn$;

-- 4. à la création d'un profil : appliquer l'accès en attente
create or replace function public.apply_pending_access()
returns trigger
language plpgsql security definer set search_path = public, auth
as $fn$
declare
  v_email text;
  v_until date;
begin
  select lower(email) into v_email from auth.users where id = new.id;
  if v_email is null then return new; end if;
  select max(until) into v_until
    from public.access_pending where lower(email) = v_email and applied_at is null;
  if v_until is not null then
    if v_until >= current_date then
      new.access_until := greatest(coalesce(new.access_until, v_until), v_until);
    end if;
    update public.access_pending set applied_at = now()
     where lower(email) = v_email and applied_at is null;
  end if;
  return new;
end
$fn$;

drop trigger if exists trg_apply_pending_access on public.profiles;
create trigger trg_apply_pending_access
  before insert on public.profiles
  for each row execute function public.apply_pending_access();

-- 5. qui peut appeler quoi
revoke execute on function public.admin_open_access(text, int)  from public, anon;
revoke execute on function public.admin_pending_access()        from public, anon;
revoke execute on function public.apply_pending_access()        from public, anon, authenticated;
grant  execute on function public.admin_open_access(text, int)  to authenticated;
grant  execute on function public.admin_pending_access()        to authenticated;

notify pgrst, 'reload schema';

-- ═════════════════════════════════════════════════════════════════
-- VÉRIFICATION — 3 lignes, toutes en OK
-- ═════════════════════════════════════════════════════════════════
select 'table access_pending' as verification,
       case when to_regclass('public.access_pending') is not null then 'OK' else 'MANQUANTE' end as resultat
union all
select 'fonction admin_open_access',
       case when exists (select 1 from pg_proc where proname = 'admin_open_access') then 'OK' else 'MANQUANTE' end
union all
select 'declencheur trg_apply_pending_access',
       case when exists (select 1 from pg_trigger where tgname = 'trg_apply_pending_access') then 'OK' else 'MANQUANT' end;
