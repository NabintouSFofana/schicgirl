# -*- coding: utf-8 -*-
"""Per-page bilingual config for the pre-render engine.
A page is treated as a product (Product+Offer schema) iff it has an "ebook" block.
Otherwise it is a content page (WebPage schema)."""

def _ebook(img_fr, img_en, url_fr, url_en, pf, pe, cfa, cta_fr, cta_en, af, ae, slug, cf="EUR", ce="USD"):
    return {"img_fr": img_fr, "img_en": img_en, "url_fr": url_fr, "url_en": url_en,
            "price_fr": pf, "price_en": pe, "price_cfa": cfa, "cta_fr": cta_fr, "cta_en": cta_en,
            "amount_fr": af, "cur_fr": cf, "amount_en": ae, "cur_en": ce, "preview_slug": slug}

PAGES = [
  {"src": "pellicules.html", "slug_fr": "pellicules", "slug_en": "dandruff",
   "ebook": _ebook("assets/pellicules.webp", "assets/dandruff.webp", "https://schicgirl.gumroad.com/l/goodbye-dandruff", "https://schicgirl.gumroad.com/l/goodbye-dandruff",
                   "9 $", "$9", "≈ 5 500 FCFA", "Retrouver un cuir chevelu sain →", "Get a healthy scalp →", "8.00", "9.00", "pellicules"),
   "name_fr": "Adieu Pellicules", "name_en": "Goodbye Dandruff", "cat_fr": "Ebooks", "cat_en": "Ebooks",
   "title_fr": "Adieu Pellicules — Guide Cuir Chevelu Cheveux Crépus Type 4 | Schicgirl",
   "title_en": "Goodbye Dandruff — Type 4 Coily Hair Scalp Guide | Schicgirl",
   "desc_fr": "Comprends et élimine les pellicules sur cheveux crépus Type 4 : les 6 types, diagnostic, routines, ingrédients actifs, recettes DIY et défi 30 jours.",
   "desc_en": "Understand and clear dandruff on Type 4 coily hair: the 6 types, diagnosis, routines, active ingredients, DIY recipes and a 30-day challenge."},

  {"src": "hydratee.html", "slug_fr": "hydratation-cheveux-crepus", "slug_en": "hydrate-type-4-hair",
   "ebook": _ebook("assets/hydratee.webp", "assets/hydrated.webp", "https://schicgirl.gumroad.com/l/hydrated", "https://schicgirl.gumroad.com/l/hydrated",
                   "19 $", "$19", "≈ 11 500 FCFA", "Obtenir Hydratée →", "Get Hydrated →", "17.00", "18.00", "hydratee"),
   "name_fr": "Hydratée", "name_en": "Hydrated", "cat_fr": "Ebooks", "cat_en": "Ebooks",
   "title_fr": "Hydratée — Guide Hydratation Cheveux Crépus Type 4 (4A 4B 4C) | Schicgirl",
   "title_en": "Hydrated — The Type 4 Coily Hair Moisture Guide (4A 4B 4C) | Schicgirl",
   "desc_fr": "Le système complet pour hydrater durablement les cheveux crépus Type 4 (4A 4B 4C) : méthode LOC/LCO, porosité, recettes et routine.",
   "desc_en": "The complete system to deeply hydrate Type 4 coily hair (4A 4B 4C): the LOC/LCO method, porosity, recipes and a lasting routine."},

  # (coiffures.html : produit retire, la page est une redirection — sept. 2026)
  # (stop-cheveux-secs.html : produit retire, la page est une redirection — sept. 2026)
  {"src": "transition.html", "slug_fr": "transition-capillaire", "slug_en": "hair-transition",
   "ebook": _ebook("assets/transition-fr.webp", "assets/transition-en.webp", "https://schicgirl.gumroad.com/l/transitioning", "https://schicgirl.gumroad.com/l/transitioning",
                   "8 $", "$8", "≈ 5 000 FCFA", "Réussir ma transition →", "Nail my transition →", "7.00", "7.00", "transition"),
   "name_fr": "Cheveux en Transition", "name_en": "Hair in Transition", "cat_fr": "Ebooks", "cat_en": "Ebooks",
   "title_fr": "Transition Capillaire — Du Défrisé au Naturel Sans Casse | Schicgirl",
   "title_en": "Hair Transition — From Relaxed to Natural Without Breakage | Schicgirl",
   "desc_fr": "Réussir sa transition du défrisé au naturel sans big chop forcé : gérer deux textures, éviter la casse, plan 90 jours et coupes.",
   "desc_en": "Go from relaxed to natural without a forced big chop: manage two textures, avoid breakage, a 90-day plan and trims."},

  # (planner.html : produit retire, la page est une redirection — sept. 2026)
  {"src": "why-nothing-works.html", "slug_fr": "pourquoi-rien-ne-fonctionne", "slug_en": "why-nothing-works",
   "ebook": _ebook("assets/why-nothing-works-fr.webp", "assets/why-nothing-works-en.webp", "https://schicgirl.gumroad.com/l/why-nothing-is-working", "https://schicgirl.gumroad.com/l/why-nothing-is-working",
                   "13 $", "$13", "≈ 8 000 FCFA", "Obtenir le guide →", "Get the guide →", "12.00", "13.00", "why-nothing-works"),
   "name_fr": "Pourquoi Rien Ne Fonctionne", "name_en": "Why Nothing Works", "cat_fr": "Ebooks", "cat_en": "Ebooks",
   "title_fr": "Pourquoi Rien Ne Fonctionne — Le Système Diagnostic Cheveux Crépus Type 4 | Schicgirl",
   "title_en": "Why Nothing Works — The Diagnosis-First System for Type 4 Coily Hair | Schicgirl",
   "desc_fr": "Arrête d'acheter au hasard : le système diagnostic-first pour cheveux crépus Type 4 (4A 4B 4C). Porosité, densité, cuir chevelu, playbooks 4A/4B/4C, plan 90 jours.",
   "desc_en": "Stop buying at random: the diagnosis-first system for Type 4 coily hair (4A 4B 4C). Porosity, density, scalp, 4A/4B/4C playbooks, a 90-day plan."},

  {"src": "creer-ma-routine.html", "slug_fr": "creer-ma-routine-capillaire", "slug_en": "build-my-hair-routine",
   "ebook": _ebook("assets/creer-ma-routine-fr.webp", "assets/creer-ma-routine-en.webp", "https://schicgirl.gumroad.com/l/build-my-routine", "https://schicgirl.gumroad.com/l/build-my-routine",
                   "21 $", "$21", "≈ 13 000 FCFA", "Créer ma routine →", "Build my routine →", "19.00", "20.00", "creer-ma-routine"),
   "name_fr": "Comment créer ma routine capillaire", "name_en": "How to Build My Hair Routine", "cat_fr": "Ebooks", "cat_en": "Ebooks",
   "title_fr": "Comment Créer Ma Routine Capillaire — Guide Routine Cheveux Crépus Type 4 | Schicgirl",
   "title_en": "How to Build My Hair Routine — The Type 4 Coily Hair Routine Guide | Schicgirl",
   "desc_fr": "Crée étape par étape la routine cheveux crépus Type 4 qui marche pour toi : nettoyage, hydratation, scellage, wash day, semaine et routine de nuit.",
   "desc_en": "Build, step by step, the Type 4 coily hair routine that works for you: cleanse, moisturize, seal, wash day, weekly rhythm and night routine."},

  {"src": "recettes.html", "slug_fr": "recettes-cheveux-crepus", "slug_en": "type-4-hair-recipes",
   "ebook": _ebook("assets/recettes-fr.webp", "assets/recettes-en.webp", "https://schicgirl.gumroad.com/l/type4-recipes", "https://schicgirl.gumroad.com/l/type4-recipes",
                   "10 $", "$10", "≈ 6 000 FCFA", "Obtenir mes recettes →", "Get my recipes →", "9.00", "10.00", "recettes"),
   "name_fr": "Mes Recettes Type 4", "name_en": "My Type 4 Recipe Book", "cat_fr": "Ebooks", "cat_en": "Ebooks",
   "title_fr": "Mes Recettes Type 4 — 17 Soins Maison Cheveux Crépus | Schicgirl",
   "title_en": "My Type 4 Recipe Book — 17 Homemade Treatments for Coily Hair | Schicgirl",
   "desc_fr": "17 recettes maison pour cheveux crépus Type 4 : masques profonds, spritz hydratant, pré-poo, rhassoul — quantités exactes et adaptations porosité.",
   "desc_en": "17 homemade recipes for Type 4 coily hair: deep masks, hydrating spritz, pre-poo, rhassoul — exact amounts and porosity adaptations."},

  {"src": "natural-hair-planner.html", "slug_fr": "planificateur-cheveux-naturels", "slug_en": "natural-hair-planner",
   "ebook": _ebook("assets/natural-hair-planner-fr.webp", "assets/natural-hair-planner-en.webp", "https://schicgirl.gumroad.com/l/natural-hair-planner", "https://schicgirl.gumroad.com/l/natural-hair-planner",
                   "10 $", "$10", "≈ 6 000 FCFA", "Obtenir mon carnet →", "Get my planner →", "9.00", "10.00", "natural-hair-planner"),
   "name_fr": "Planificateur Cheveux Naturels", "name_en": "Natural Hair Planner", "cat_fr": "Ebooks", "cat_en": "Ebooks",
   "title_fr": "Planificateur Cheveux Naturels — Ton Carnet de Suivi Type 4 | Schicgirl",
   "title_en": "Natural Hair Planner — Your Type 4 Tracking Workbook | Schicgirl",
   "desc_fr": "Le carnet qui suit tout ce que tes cheveux essaient de te dire : objectifs, jour de lavage, hydratation quotidienne, produits, coiffures protectrices, longueur. 180 pages pour 13 semaines, à imprimer ou à remplir sur tablette.",
   "desc_en": "The planner that tracks everything your hair is trying to tell you: goals, wash day, daily moisture, products, protective styles, length. 180 pages for 13 weeks — print it or fill it in on a tablet."},

  {"src": "le-studio-premium.html", "slug_fr": "le-studio-premium", "slug_en": "premium-studio",
   "ebook": _ebook("assets/studio-premium-fr.webp", "assets/studio-premium-en.webp", "/fr/le-cercle/", "/en/the-circle/",
                   "12€/mois", "$13/mo", "≈ 8 000 FCFA/mois", "Rejoindre Le Cercle →", "Join The Circle →", "12.00", "13.00", "studio-premium"),
   "name_fr": "Le Studio Premium", "name_en": "The Premium Studio", "cat_fr": "Ebooks", "cat_en": "Ebooks",
   "title_fr": "Le Studio Premium — L'App Type 4 + 3 Guides Complets en Cours | Schicgirl",
   "title_en": "The Premium Studio — The Type 4 App + 3 Full Guides as Courses | Schicgirl",
   "desc_fr": "L'app interactive Type 4 + les 3 guides Schicgirl en cours interactifs : 76 leçons FR/EN, progression validée leçon par leçon, sauvegarde cloud, accès à vie.",
   "desc_en": "The interactive Type 4 app + the 3 Schicgirl guides as interactive courses: 76 lessons FR/EN, lesson-by-lesson validation, cloud backup, lifetime access."},

  {"src": "le-cercle.html", "slug_fr": "le-cercle", "slug_en": "the-circle",
   "ebook": _ebook("assets/le-cercle-fr.webp", "assets/le-cercle-en.webp", "https://schicgirl.gumroad.com/l/le-cercle", "https://schicgirl.gumroad.com/l/le-cercle",
                   "12€/mois", "$13/mo", "≈ 8 000 FCFA/mois", "Rejoindre Le Cercle →", "Join The Circle →", "12.00", "13.00", "le-cercle"),
   "name_fr": "Le Cercle", "name_en": "The Circle", "cat_fr": "Abonnement", "cat_en": "Membership",
   "title_fr": "Le Cercle Schicgirl — Abonnement Mensuel Type 4 | Schicgirl",
   "title_en": "The Schicgirl Circle — Monthly Type 4 Membership | Schicgirl",
   "desc_fr": "Abonnement mensuel Schicgirl : le Studio Premium inclus, le forum privé des membres, et un contenu exclusif chaque mois. Paiement par carte, résiliable à tout moment.",
   "desc_en": "Schicgirl's monthly membership: Studio Premium included, the private members' forum, and exclusive content every month. Pay by card, cancel anytime."},

  {"src": "about.html", "slug_fr": "a-propos", "slug_en": "about",
   "name_fr": "À Propos", "name_en": "About", "cat_fr": "À Propos", "cat_en": "About",
   "title_fr": "À Propos de Schicgirl — Cheveux Crépus Type 4 Simplifiés | Schicgirl",
   "title_en": "About Schicgirl — Type 4 Natural Hair Made Simple | Schicgirl",
   "desc_fr": "Schicgirl aide les femmes aux cheveux crépus Type 4 à comprendre la sécheresse, construire une routine simple et choisir des produits fiables.",
   "desc_en": "Schicgirl helps women with curly, coily and kinky Type 4 hair understand dryness, build a simple routine and choose trusted products."},

  {"src": "blog.html", "slug_fr": "blog", "slug_en": "blog",
   "name_fr": "Blog", "name_en": "Blog", "cat_fr": "Blog", "cat_en": "Blog",
   "title_fr": "Blog Schicgirl — Conseils Cheveux Crépus Type 4 | Schicgirl",
   "title_en": "Schicgirl Blog — Natural Hair Tips for Type 4 Curls & Coils | Schicgirl",
   "desc_fr": "Des conseils experts et clairs pour cheveux crépus Type 4 : pourquoi ils sont secs, la porosité, le wash day parfait, les routines.",
   "desc_en": "Clear, expert natural hair advice for Type 4 curls and coils: why coily hair is dry, porosity, the perfect wash day and routines."},

  {"src": "contact.html", "slug_fr": "contact", "slug_en": "contact",
   "name_fr": "Contact", "name_en": "Contact", "cat_fr": "Contact", "cat_en": "Contact",
   "title_fr": "Contact Schicgirl — Questions, Collabs & Support | Schicgirl",
   "title_en": "Contact Schicgirl — Questions, Collabs & Support | Schicgirl",
   "desc_fr": "Contacte Schicgirl — questions sur ta routine cheveux naturels, les guides, collaborations ou support. WhatsApp, email et Facebook.",
   "desc_en": "Get in touch with Schicgirl — questions about your natural hair routine, the guides, collaborations or support. WhatsApp, email and Facebook."},

  {"src": "privacy-policy.html", "slug_fr": "confidentialite", "slug_en": "privacy-policy",
   "name_fr": "Politique de Confidentialité", "name_en": "Privacy Policy", "cat_fr": "Légal", "cat_en": "Legal",
   "title_fr": "Politique de Confidentialité — Schicgirl",
   "title_en": "Privacy Policy — Schicgirl",
   "desc_fr": "Comment Schicgirl collecte, utilise et protège tes données : cookies, publicité Google AdSense, analytics, inscriptions email et tes droits.",
   "desc_en": "How Schicgirl collects, uses and protects your data: cookies, Google AdSense advertising, analytics, email signups and your rights."},

  {"src": "terms.html", "slug_fr": "conditions", "slug_en": "terms",
   "name_fr": "Conditions d'Utilisation", "name_en": "Terms of Service", "cat_fr": "Légal", "cat_en": "Legal",
   "title_fr": "Conditions d'Utilisation — Schicgirl",
   "title_en": "Terms of Service — Schicgirl",
   "desc_fr": "Les conditions d'utilisation de Schicgirl : produits numériques et ebooks, remboursements, propriété intellectuelle, affiliation et avertissement santé.",
   "desc_en": "The terms for using Schicgirl: digital products and ebooks, refunds, intellectual property, affiliate disclosure and the health disclaimer."},

  # keep_attrs: these pages keep an in-place language toggle + JS-rendered lists,
  # so both data-fr/data-en attributes are retained (visible text is still baked per language).
  {"src": "products.html", "slug_fr": "produits", "slug_en": "products", "keep_attrs": True,
   "name_fr": "Produits", "name_en": "Products", "cat_fr": "Produits", "cat_en": "Products",
   "title_fr": "Produits Cheveux Naturels par Porosité — Sélection Amazon | Schicgirl",
   "title_en": "Natural Hair Products by Porosity — Amazon Finds | Schicgirl",
   "desc_fr": "La sélection Amazon de Schicgirl pour cheveux crépus Type 4, triée par porosité, avec une bibliothèque d'ingrédients DIY et un quiz de porosité.",
   "desc_en": "Schicgirl's curated Amazon picks for Type 4 coily hair, sorted by porosity, with a DIY ingredient library and a 60-second porosity quiz."},

  {"src": "toolkit-landing.html", "slug_fr": "kit-gratuit", "slug_en": "free-kit", "keep_attrs": True,
   "name_fr": "Le Kit Type 4 (Gratuit)", "name_en": "The Free Type 4 Kit", "cat_fr": "Gratuit", "cat_en": "Free",
   "title_fr": "Le Kit Type 4 Gratuit — 4 Guides Cheveux Crépus | Schicgirl",
   "title_en": "The Free Type 4 Kit — 4 Coily Hair Guides | Schicgirl",
   "desc_fr": "Recevez gratuitement le Kit Type 4 : 4 guides pour comprendre pourquoi vos cheveux crépus sont secs, votre porosité et votre jour de lavage.",
   "desc_en": "Get the free Type 4 Kit: 4 guides to understand why your coily hair is dry, your porosity and your wash day — step by step."},
]
