-- ═══════════════════════════════════════════════════════════════════════════
-- SCHICGIRL — La BD : épisodes 3 à 6 réservés au Cercle
--
-- À lancer dans le projet Supabase du forum (ouwzbqmmtbxqtffghncg).
-- Onglet SQL vide, colle tout, ne sélectionne rien, Run.
-- Le relancer ne casse rien.
--
-- POURQUOI
-- Le dépôt GitHub du site est PUBLIC : tout fichier mis dans le site peut
-- être téléchargé par n'importe qui qui connaît (ou devine) l'adresse.
-- Les épisodes 3 à 6 ne sont donc PAS dans le site. Ils vivent dans un
-- espace de stockage PRIVÉ de Supabase, « bd-cercle ».
--
-- COMMENT ÇA PROTÈGE
-- Supabase ne donne un fichier de « bd-cercle » qu'à une personne
-- connectée pour qui has_forum_access() répond oui — la même règle que le
-- forum et le Studio (access_until dans profiles). La page demande alors un
-- lien temporaire (1 heure) pour chaque planche et chaque PDF.
-- Une visiteuse non membre, ou une inscrite gratuite, reçoit un refus.
--
-- APRÈS CE SCRIPT
-- Storage → bucket « bd-cercle » → glisse les dossiers ep3, ep4, ep5, ep6
-- depuis « BD\A ENVOYER SUR SUPABASE - bd-cercle ».
-- ═══════════════════════════════════════════════════════════════════════════

-- 1. l'espace de stockage, privé (public = false), 50 Mo max par fichier
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('bd-cercle', 'bd-cercle', false, 52428800,
        array['image/jpeg', 'image/png', 'image/webp', 'application/pdf'])
on conflict (id) do update
  set public = false,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

-- 2. qui peut lire : seulement les membres du Cercle (accès en cours)
drop policy if exists "bd-cercle : lecture membres" on storage.objects;
create policy "bd-cercle : lecture membres"
  on storage.objects for select
  to authenticated
  using (bucket_id = 'bd-cercle' and public.has_forum_access());

-- Aucune autre règle : personne ne peut ajouter, modifier ou supprimer un
-- fichier depuis le site. Toi, depuis le tableau de bord Supabase, tu le peux.

-- 3. vérification (doit afficher bd-cercle | false)
select id, public from storage.buckets where id = 'bd-cercle';
