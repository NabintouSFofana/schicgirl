-- ═════════════════════════════════════════════════════════════════
-- SCHICGIRL — Le Cercle : essai de 7 jours, sans carte, une fois par compte
--
-- À lancer UNE FOIS dans Supabase (SQL Editor > New query > Run).
-- À lancer APRÈS « CERCLE - ouvrir un acces depuis l'admin ».
--
-- CE QUE ÇA FAIT
-- Une cliente connectée peut demander 7 jours d'accès, UNE SEULE FOIS par
-- compte. Au bout de 7 jours l'accès s'arrête tout seul. Rien n'est prélevé :
-- aucune carte n'est demandée.
-- Elle ne peut pas demander l'essai si elle a déjà un accès en cours
-- (abonnée) ou si elle a déjà fait son essai.
--
-- CE QUE ÇA NE TOUCHE PAS
-- Aucune donnée existante n'est modifiée ou supprimée. Il ajoute :
--   1 colonne  profiles.trial_started_at  (vide pour tout le monde au départ)
--   2 fonctions  start_trial, trial_status
-- ═════════════════════════════════════════════════════════════════

alter table public.profiles add column if not exists trial_started_at timestamptz;

-- 1. démarrer l'essai (la cliente connectée, pour elle seule)
create or replace function public.start_trial()
returns jsonb
language plpgsql security definer set search_path = public
as $fn$
declare
  v_uid   uuid := auth.uid();
  v_cur   date;
  v_used  timestamptz;
  v_until date;
begin
  if v_uid is null then raise exception 'connexion requise'; end if;
  select access_until, trial_started_at into v_cur, v_used
    from public.profiles where id = v_uid for update;
  if not found then raise exception 'profil introuvable'; end if;
  if v_used is not null then
    return jsonb_build_object('status', 'already_used');
  end if;
  if v_cur is not null and v_cur >= current_date then
    return jsonb_build_object('status', 'already_member', 'until', v_cur);
  end if;
  v_until := current_date + 7;
  update public.profiles
     set access_until = v_until, trial_started_at = now()
   where id = v_uid;
  return jsonb_build_object('status', 'started', 'until', v_until);
end
$fn$;

-- 2. où en est mon essai ? (pour afficher le bon écran)
create or replace function public.trial_status()
returns jsonb
language sql stable security definer set search_path = public
as $fn$
  select jsonb_build_object(
           'used',  trial_started_at is not null,
           'until', access_until)
    from public.profiles where id = auth.uid();
$fn$;

revoke execute on function public.start_trial()  from public, anon;
revoke execute on function public.trial_status() from public, anon;
grant  execute on function public.start_trial()  to authenticated;
grant  execute on function public.trial_status() to authenticated;
notify pgrst, 'reload schema';

-- VÉRIFICATION : 3 lignes, toutes en OK
select 'colonne trial_started_at' as verification,
       case when exists (select 1 from information_schema.columns
         where table_name='profiles' and column_name='trial_started_at') then 'OK' else 'MANQUANTE' end as resultat
union all
select 'fonction start_trial',
       case when exists (select 1 from pg_proc where proname='start_trial') then 'OK' else 'MANQUANTE' end
union all
select 'fonction trial_status',
       case when exists (select 1 from pg_proc where proname='trial_status') then 'OK' else 'MANQUANTE' end;
