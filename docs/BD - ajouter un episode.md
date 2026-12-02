# La BD — ajouter un épisode sur schicgirl.me/bd/

La page : `bd/index.html`. Tous les épisodes sont dans la liste `EPISODES`
du script, en bas de la page. Une entrée par épisode.

## Épisode réservé au Cercle (le cas normal à partir de l'épisode 3)

Les fichiers ne vont **jamais** dans le site (le dépôt GitHub est public).

1. **Les images** : 8 planches FR + 8 planches EN (JPG, 1500 px de large),
   et un PDF FR + un PDF EN. Range-les comme ceci :

   ```
   ep7/fr/00-couverture.jpg … 07-dos.jpg
   ep7/en/00-cover.jpg … 07-back.jpg
   ep7/Schicgirl_BD_Ep7_<Titre>_FR.pdf
   ep7/Schicgirl_BD_Ep7_<Title>_EN.pdf
   ```

2. **Supabase** → Storage → bucket `bd-cercle` → glisse le dossier `ep7`.

3. **La vitrine publique** : la couverture seule, en petit (640 px), dans
   `assets/bd/ep7-couverture-fr.jpg` et `assets/bd/ep7-couverture-en.jpg`.

4. **La page** : copie l'entrée de l'épisode 6 dans `EPISODES`, change le
   numéro, les titres, la leçon, le poids du PDF et les noms de fichiers.
   Garde `cercle: true`.

5. Vérifie en local, puis publie (commit + push).

Claude peut faire les étapes 1, 3 et 4 à partir des dossiers `BD\N - EPISODE …`
(le script de préparation redimensionne les planches et fabrique des PDF
légers d'environ 3,5 Mo à partir des « Pages Facebook »). L'étape 2 (Supabase), c'est toi.

## Épisode offert

Fichiers dans `guides/50ed1d151e/` (public), entrée avec `cercle: false`,
comme les épisodes 1 et 2. Les planches sont lisibles avec un compte gratuit.

## Ce que la protection vaut, honnêtement

- Une visiteuse ou une inscrite gratuite **ne peut pas** ouvrir les épisodes
  du Cercle : Supabase refuse le fichier, même avec la bonne adresse.
- Une membre reçoit des liens valables **1 heure**. Pendant cette heure,
  elle pourrait partager un lien, et elle peut bien sûr transférer le PDF
  qu'elle a téléchargé. Aucun site ne peut empêcher ça.
- Quand l'accès d'une membre expire (`access_until`), elle ne peut plus
  ouvrir les épisodes.

## Le livre papier sur Amazon (Tome 1)

La section « Le livre papier » est en bas de la page `bd/index.html`.
Elle reste **cachée** tant qu'aucun lien n'est rempli.

Quand KDP valide un livre, copie son lien Amazon (la page du livre, du type
`https://www.amazon.fr/dp/XXXXXXXXXX`) dans la liste `LIVRE` du script :

```
var LIVRE = {
  fr: [ { pays: "amazon.fr", url: "https://www.amazon.fr/dp/..." }, ... ],
  en: [ { pays: "amazon.com", url: "https://www.amazon.com/dp/..." }, ... ]
};
```

- `fr` = le livre français, `en` = le livre anglais. Un bouton par lien rempli.
- Les liens laissés vides n'affichent rien. Si un seul livre est validé,
  la carte annonce que l'autre version « arrive bientôt ».
- Couvertures : `assets/bd/tome1-couverture-fr.jpg` et `-en.jpg`. Elles viennent
  des PDF de `BD\8 - TOME 1 - Livre KDP`. Si la couverture change, il faut les refaire.
