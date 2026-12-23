/* SCHICGIRL — le dictionnaire d'ingrédients, partagé par le forum et le Studio.
   Une seule liste a tenir a jour, en francais et en anglais.

   Chaque ligne : [ noms reconnus, separes par | (sans accent, en minuscules),
                    avis, nom EN, nom FR, role EN, role FR, note EN, note FR,
                    note faible porosite EN, FR  (facultatif) ]
   Avis : avoid = a eviter · watch = a surveiller · good = bon · ok = neutre.

   Regle d'ecriture : on parle du cheveu et du confort, jamais de maladie, de
   traitement ni de promesse de pousse. */
(function (root) {
  'use strict';

  var LIST = [
    /* ── a eviter ── */
    ['alcohol denat|alcohol denat.|sd alcohol|sd alcohol 40|sd alcohol 40 b|denatured alcohol|alcool denature|ethanol|ethyl alcohol', 'avoid', 'Alcohol Denat', 'Alcool dénaturé', 'Drying alcohol', 'Alcool desséchant',
      'Evaporates fast and takes water with it. Avoid it in products you leave in, above all when it is near the top of the list.',
      'S\'évapore vite et emporte l\'eau avec lui. À éviter dans les produits sans rinçage, surtout s\'il est en haut de la liste.'],
    ['isopropyl alcohol|alcool isopropylique|isopropanol|propanol|propyl alcohol', 'avoid', 'Isopropyl Alcohol', 'Alcool isopropylique', 'Drying alcohol', 'Alcool desséchant',
      'Very drying on tight coils. Leave it on the shelf.',
      'Très desséchant sur les boucles serrées. Laisse-le en rayon.'],
    ['sodium lauryl sulfate|sls|sulfate|sulfates|laurylsulfate de sodium|ammonium lauryl sulfate|sodium coco sulfate|tea lauryl sulfate|sodium alkylbenzene sulfonate|sodium c14 16 olefin sulfonate', 'avoid', 'Strong sulfate', 'Sulfate fort', 'Strong cleanser', 'Lavant fort',
      'Washes very hard and leaves Type 4 hair rough. Not for every wash. Once in a while, to remove heavy build-up, is fine if you follow with a mask.',
      'Lave très fort et laisse les cheveux Type 4 rêches. Pas à chaque lavage. De temps en temps, pour enlever de gros dépôts, ça va, avec un masque juste après.'],
    ['sodium laureth sulfate|sles|laureth sulfate de sodium|ammonium laureth sulfate|sodium myreth sulfate|sodium trideceth sulfate', 'avoid', 'Sodium Laureth Sulfate', 'Laureth sulfate de sodium', 'Strong cleanser', 'Lavant fort',
      'A little softer than SLS, still too much for regular washes on dry coils. Keep it for a clarifying wash.',
      'Un peu plus doux que le SLS, mais encore trop fort pour laver souvent des cheveux secs. Garde-le pour un lavage clarifiant.'],
    ['dmdm hydantoin|quaternium 15|imidazolidinyl urea|diazolidinyl urea|bronopol|2 bromo 2 nitropropane 1 3 diol|formaldehyde|formaldehyde releasers|liberateurs de formaldehyde|formaldehyde|glyoxylic acid|methylene glycol', 'avoid', 'Formaldehyde releaser', 'Libérateur de formaldéhyde', 'Preservative / straightener', 'Conservateur / lissant',
      'Can irritate the scalp and skin. Easy to avoid: many products do without it. Be extra careful with "smoothing" treatments.',
      'Peut irriter le cuir chevelu et la peau. Facile à éviter : beaucoup de produits s\'en passent. Attention surtout aux soins « lissants ».'],
    ['methylisothiazolinone|methylchloroisothiazolinone|mi|mci', 'avoid', 'Methylisothiazolinone', 'Méthylisothiazolinone', 'Preservative', 'Conservateur',
      'A preservative known for causing skin reactions. Avoid it in anything you leave in.',
      'Conservateur connu pour provoquer des réactions de la peau. À éviter dans tout ce qui ne se rince pas.'],
    ['sodium hydroxide lye|guanidine hydroxide|guanidine carbonate|calcium hydroxide|ammonium thioglycolate|lithium hydroxide|ethanolamine thioglycolate', 'avoid', 'Relaxer ingredient', 'Ingrédient de défrisage', 'Chemical straightener', 'Défrisant',
      'This changes the curl for good. It is a relaxer or a perm, not a care product.',
      'Il transforme la boucle pour toujours. C\'est un défrisant ou une permanente, pas un soin.'],
    ['sodium chloride|sel|salt|sea salt|maris sal|sel de mer', 'watch', 'Salt', 'Sel', 'Thickener', 'Épaississant',
      'Used to thicken shampoo. Low on the list it is nothing to worry about. In a salt spray it dries coils.',
      'Sert à épaissir les shampoings. En bas de liste, pas de souci. En spray salé, il dessèche les boucles.'],

    /* ── a surveiller : silicones, filmogenes, petrole ── */
    ['dimethicone|dimeticone|dimethiconol', 'watch', 'Dimethicone', 'Diméthicone', 'Silicone (not water-soluble)', 'Silicone (non soluble)',
      'Gives slip and shine, then stays on the hair. Plan a clarifying wash from time to time.',
      'Donne du glissant et de la brillance, puis reste sur le cheveu. Prévois un lavage clarifiant de temps en temps.',
      'On low porosity it builds up fast and blocks water.', 'Sur faible porosité, il s\'accumule vite et bloque l\'eau.'],
    ['amodimethicone|bis aminopropyl dimethicone', 'watch', 'Amodimethicone', 'Amodiméthicone', 'Silicone', 'Silicone',
      'Sticks mostly to damaged areas and makes detangling easier. Needs a clarifying wash now and then.',
      'Se fixe surtout sur les zones abîmées et aide à démêler. Demande un lavage clarifiant de temps en temps.',
      'On low porosity, choose something lighter.', 'Sur faible porosité, choisis plus léger.'],
    ['cyclomethicone|cyclopentasiloxane|cyclotetrasiloxane|cyclohexasiloxane', 'watch', 'Cyclopentasiloxane', 'Cyclopentasiloxane', 'Light silicone', 'Silicone léger',
      'Evaporates and leaves little behind. It gives slip, not moisture.',
      'S\'évapore et laisse peu de traces. Il fait glisser, il n\'hydrate pas.'],
    ['peg 12 dimethicone|peg 8 dimethicone|dimethicone copolyol|peg ppg dimethicone', 'ok', 'Water-soluble silicone', 'Silicone soluble', 'Silicone (water-soluble)', 'Silicone (soluble)',
      'Rinses out with water and a gentle shampoo. Little build-up.',
      'Part à l\'eau avec un shampoing doux. Peu de dépôts.'],
    ['polyquaternium|polyquaternium 7|polyquaternium 10|polyquaternium 11|polyquaternium 37', 'watch', 'Polyquaternium', 'Polyquaternium', 'Film-former', 'Filmogène',
      'Coats the hair for slip and hold. Can build up over the weeks.',
      'Enrobe le cheveu pour le glissant et la tenue. Peut s\'accumuler au fil des semaines.'],
    ['mineral oil|paraffinum liquidum|huile minerale|paraffin|white mineral oil|huile de paraffine', 'watch', 'Mineral Oil', 'Huile minérale', 'Petroleum-based sealant', 'Scellant issu du pétrole',
      'Does not hydrate: it sits on top. Used on damp hair it slows water loss. On dry hair it locks the dryness in.',
      'N\'hydrate pas : elle reste en surface. Sur cheveux humides, elle ralentit la perte d\'eau. Sur cheveux secs, elle enferme la sécheresse.',
      'Too heavy for low porosity.', 'Trop lourd pour la faible porosité.'],
    ['petrolatum|vaseline|petroleum jelly|petrole', 'watch', 'Petrolatum', 'Vaseline', 'Petroleum-based sealant', 'Scellant issu du pétrole',
      'Same idea as mineral oil, thicker. Always on damp hair, in a small amount, and wash it out well.',
      'Comme l\'huile minérale, en plus épais. Toujours sur cheveux humides, en petite quantité, et bien laver ensuite.',
      'Too heavy for low porosity.', 'Trop lourd pour la faible porosité.'],
    ['microcrystalline wax|cera microcristallina|cire microcristalline|ozokerite|ceresin', 'watch', 'Mineral wax', 'Cire minérale', 'Wax', 'Cire',
      'Good hold, but hard to rinse out. Keep it off the scalp.',
      'Bonne tenue, mais difficile à rincer. Garde-la loin du cuir chevelu.'],
    ['beeswax|cera alba|cire d abeille|cire dabeille|candelilla wax|carnauba wax', 'watch', 'Wax', 'Cire', 'Hold and seal', 'Tenue et scellage',
      'Holds and seals, builds up if you use it often. Never on starter locs.',
      'Tient et scelle, s\'accumule si tu en mets souvent. Jamais sur des locks débutantes.'],
    ['lanolin|lanoline|lanolin alcohol|peg 75 lanolin', 'watch', 'Lanolin', 'Lanoline', 'Rich emollient', 'Émollient riche',
      'Very softening and heavy. Some people react to it: test on the inside of your arm first.',
      'Très adoucissante et lourde. Certaines personnes y réagissent : teste d\'abord à l\'intérieur du bras.'],
    ['fragrance|parfum|perfume|aroma', 'watch', 'Fragrance', 'Parfum', 'Scent', 'Odeur',
      'A mix whose content is not detailed. Nothing to fear for most people. If your scalp itches easily, choose fragrance-free.',
      'Un mélange dont le détail n\'est pas écrit. Sans souci pour la plupart. Si ton cuir chevelu gratte vite, choisis « sans parfum ».'],
    ['limonene|linalool|citronellol|geraniol|citral|coumarin|eugenol|hexyl cinnamal|benzyl salicylate|butylphenyl methylpropional|alpha isomethyl ionone|hydroxycitronellal|benzyl benzoate|farnesol|cinnamal', 'watch', 'Scent component', 'Composant du parfum', 'Scent', 'Odeur',
      'Part of the perfume. Listed because some people react to it. Usually a tiny amount.',
      'Fait partie du parfum. Il est écrit parce que certaines personnes y réagissent. En général, en très petite quantité.'],
    ['cetrimonium chloride|cetrimonium bromide|chlorure de cetrimonium', 'watch', 'Cetrimonium Chloride', 'Chlorure de cétrimonium', 'Detangler', 'Démêlant',
      'Good slip for detangling. In a rinse-out product, no problem.',
      'Bon glissant pour démêler. Dans un produit à rincer, pas de souci.'],
    ['behentrimonium chloride|chlorure de behentrimonium|stearalkonium chloride|quaternium 87|distearyldimonium chloride', 'watch', 'Behentrimonium Chloride', 'Chlorure de béhentrimonium', 'Detangler', 'Démêlant',
      'Very good slip. Can leave a film if you never clarify.',
      'Très bon glissant. Peut laisser un film si tu ne clarifies jamais.'],
    ['propylene glycol|propylene glycol', 'watch', 'Propylene Glycol', 'Propylène glycol', 'Solvent and humectant', 'Solvant et humectant',
      'Draws water and thins the formula. Sensitive scalps do not always like it.',
      'Attire l\'eau et fluidifie la formule. Les cuirs chevelus sensibles ne l\'aiment pas toujours.'],
    ['methylparaben|propylparaben|butylparaben|ethylparaben|paraben|parabens|parabenes', 'watch', 'Parabens', 'Parabènes', 'Preservative', 'Conservateur',
      'Keeps the product from spoiling. It does nothing bad to the hair itself. Some people prefer to avoid it: that is a personal choice.',
      'Empêche le produit de tourner. Il n\'abîme pas le cheveu. Certaines personnes préfèrent l\'éviter : c\'est un choix personnel.'],
    ['baking soda|sodium bicarbonate|bicarbonate|bicarbonate de soude|bicarbonate de sodium', 'avoid', 'Baking Soda', 'Bicarbonate de soude', 'Very alkaline powder', 'Poudre très basique',
      'Lifts the cuticle and leaves hair rough. Not on your hair, even in home recipes.',
      'Ouvre la cuticule et rend le cheveu rêche. Pas sur tes cheveux, même dans une recette maison.'],
    ['lemon|lemon juice|citron|jus de citron|lime juice|jus de citron vert', 'watch', 'Lemon Juice', 'Jus de citron', 'Acid', 'Acide',
      'Very acidic, and it does not mix with the sun. If you like an acid rinse, diluted apple cider vinegar is gentler.',
      'Très acide, et il ne va pas avec le soleil. Pour un rinçage acide, le vinaigre de cidre bien dilué est plus doux.'],
    ['tea tree oil|tea tree|melaleuca alternifolia|melaleuca|arbre a the|huile d arbre a the', 'watch', 'Tea Tree Oil', 'Arbre à thé (tea tree)', 'Essential oil', 'Huile essentielle',
      'Gives a fresh, clean feeling. Always diluted, never pure. If your scalp really bothers you, see a dermatologist rather than adding oil.',
      'Donne une sensation de propre et de frais. Toujours dilué, jamais pur. Si ton cuir chevelu te gêne vraiment, vois un dermatologue plutôt que d\'ajouter de l\'huile.'],
    ['peppermint oil|mentha piperita|peppermint|menthol|menthe poivree|huile essentielle de menthe poivree|menthe', 'watch', 'Peppermint', 'Menthe poivrée', 'Essential oil', 'Huile essentielle',
      'Cooling feeling. Always diluted. Not for young children, and ask your doctor if you are pregnant.',
      'Sensation de froid. Toujours diluée. Pas pour les jeunes enfants, et demande à ton médecin si tu es enceinte.'],
    ['rosemary essential oil|rosemary oil|huile essentielle de romarin|he de romarin|rosmarinus officinalis leaf oil', 'watch', 'Rosemary Essential Oil', 'Huile essentielle de romarin', 'Essential oil', 'Huile essentielle',
      'Popular for scalp massage. Always diluted in an oil (a few drops per tablespoon). Ask your doctor if you are pregnant.',
      'Très aimée pour le massage du cuir chevelu. Toujours diluée dans une huile (quelques gouttes par cuillère à soupe). Demande à ton médecin si tu es enceinte.'],

    /* ── bons : eau et humectants ── */
    ['water|aqua|eau|purified water|distilled water|eau distillee|aqua purificata|deionized water', 'good', 'Water', 'Eau', 'Real moisture', 'La vraie hydratation',
      'The only thing that truly hydrates. In a leave-in or a cream, it should be the first ingredient.',
      'La seule chose qui hydrate vraiment. Dans un leave-in ou une crème, elle doit être le premier ingrédient.'],
    ['glycerin|glycerine|glycerol|vegetable glycerin|glycerine vegetale', 'good', 'Glycerin', 'Glycérine', 'Humectant', 'Humectant',
      'Attracts water. Great when the air is mild. In very dry air (harmattan, heating), seal it with an oil or a butter.',
      'Attire l\'eau. Super quand l\'air est doux. Par air très sec (harmattan, chauffage), scelle avec une huile ou un beurre.'],
    ['aloe vera|aloe barbadensis|aloe barbadensis leaf juice|aloe|aloe vera gel|jus d aloe vera|gel d aloe vera|gel aloe vera|aloes', 'good', 'Aloe Vera', 'Aloe vera', 'Light hydration', 'Hydratation légère',
      'Light, gives slip, a good first layer under a cream.',
      'Léger, il fait glisser, bonne première couche sous une crème.'],
    ['honey|mel|miel|honey extract', 'good', 'Honey', 'Miel', 'Humectant', 'Humectant',
      'Attracts water and softens. Perfect in a mask, to be rinsed well.',
      'Attire l\'eau et adoucit. Parfait en masque, à bien rincer.'],
    ['panthenol|d panthenol|provitamin b5|pro vitamin b5|vitamine b5|provitamine b5|pantolactone', 'good', 'Panthenol', 'Panthénol (provitamine B5)', 'Humectant', 'Humectant',
      'Holds water and makes hair softer and shinier.',
      'Retient l\'eau et rend le cheveu plus souple et plus brillant.'],
    ['hyaluronic acid|sodium hyaluronate|acide hyaluronique|sodium pca|betaine|sorbitol|propanediol|butylene glycol|pentylene glycol|trehalose|inulin|agave|agave nectar|sirop d agave', 'good', 'Humectant', 'Humectant', 'Humectant', 'Humectant',
      'Attracts and holds water. Seal it afterwards.',
      'Attire et retient l\'eau. Pense à sceller après.'],
    ['flaxseed|linum usitatissimum|flaxseed gel|flax seed|graines de lin|gel de lin|lin|flaxseed extract', 'good', 'Flaxseed', 'Graines de lin', 'Natural hold', 'Tenue naturelle',
      'Makes a soft gel that defines without hard flakes. Homemade: one week in the fridge, no more.',
      'Donne un gel souple qui définit sans croûte. Fait maison : une semaine au frigo, pas plus.'],
    ['okra|gombo|abelmoschus esculentus|hibiscus esculentus|marshmallow root|althaea officinalis|racine de guimauve|guimauve|slippery elm|ulmus fulva|orme rouge', 'good', 'Mucilage plant', 'Plante à mucilage', 'Natural slip', 'Glissant naturel',
      'Gives a lot of slip for detangling.',
      'Donne beaucoup de glissant pour démêler.'],
    ['rose water|rosa damascena flower water|eau de rose|hydrolat|floral water|lavender water|hamamelis virginiana water|eau florale', 'good', 'Floral water', 'Eau florale', 'Light water phase', 'Phase aqueuse légère',
      'Water with a light scent. Nice in a mist.',
      'De l\'eau légèrement parfumée. Agréable en brume.'],

    /* ── bons : riz et proteines ── */
    ['rice water|eau de riz|rice gel|gel de riz|rice|riz|oryza sativa|rice starch|amidon de riz|oryza sativa starch|fermented rice water|eau de riz fermentee|rice extract|creme de riz|rice cream|oryza sativa extract', 'good', 'Rice (water or gel)', 'Riz (eau ou gel)', 'Firmness and hold', 'Fermeté et tenue',
      'The starch leaves a light film: hair feels firmer and more defined. Not every week. If hair turns stiff, stop and do a moisturising mask.',
      'L\'amidon laisse un film léger : le cheveu paraît plus ferme et mieux défini. Pas chaque semaine. S\'il devient raide, arrête et fais un masque hydratant.',
      'On low porosity: once a month is plenty, rinse very well.', 'Sur faible porosité : une fois par mois suffit, et rince très bien.'],
    ['hydrolyzed protein|hydrolyzed wheat protein|hydrolyzed silk|hydrolyzed keratin|hydrolyzed rice protein|hydrolyzed soy protein|hydrolyzed collagen|hydrolyzed oat protein|keratin|keratine|silk amino acids|proteines de soie|proteine de ble hydrolysee|keratine hydrolysee|collagen|collagene|hydrolyzed quinoa|proteines hydrolysees|proteine', 'good', 'Protein', 'Protéines', 'Strength', 'Force',
      'Gives strength to soft, stretchy hair. If your hair is stiff and snaps, take a break and hydrate.',
      'Redonne de la tenue aux cheveux mous qui s\'étirent trop. S\'ils sont raides et cassent, fais une pause et hydrate.',
      'Low porosity needs little: once a month at most.', 'La faible porosité en demande peu : une fois par mois maximum.'],
    ['amino acids|arginine|cysteine|cystine|serine|glutamic acid|acides amines|biotin|biotine|niacinamide|caffeine|cafeine', 'ok', 'Small active', 'Petit actif', 'Added active', 'Actif ajouté',
      'Fine to have, often in a small amount. Do not choose a product just for it.',
      'Bien, souvent en petite quantité. Ne choisis pas un produit juste pour lui.'],
    ['yogurt|yaourt|yoghurt|egg|oeuf|jaune d oeuf|egg yolk|mayonnaise|milk|lait|coconut milk|lait de coco|rice milk|lait de riz|cocos nucifera milk', 'good', 'Kitchen softener', 'Soin de cuisine', 'Homemade mask', 'Masque maison',
      'Softens in a homemade mask. Use it fresh, rinse with lukewarm water, never hot with egg.',
      'Adoucit dans un masque maison. À utiliser frais, à rincer à l\'eau tiède, jamais chaude avec de l\'œuf.'],

    /* ── bons : huiles et beurres ── */
    ['shea butter|butyrospermum parkii|butyrospermum parkii butter|beurre de karite|karite|vitellaria paradoxa', 'good', 'Shea Butter', 'Beurre de karité', 'Sealant', 'Scellant',
      'Seals water in and protects the ends. A small amount, on damp hair.',
      'Scelle l\'eau et protège les pointes. Une petite quantité, sur cheveux humides.',
      'Heavy for low porosity: only on the ends.', 'Lourd pour la faible porosité : seulement sur les pointes.'],
    ['mango butter|mangifera indica|mangifera indica seed butter|beurre de mangue|cocoa butter|theobroma cacao|theobroma cacao seed butter|beurre de cacao|cupuacu butter|murumuru butter|astrocaryum murumuru|illipe butter|kokum butter', 'good', 'Plant butter', 'Beurre végétal', 'Sealant', 'Scellant',
      'Seals and softens. Mango is lighter than shea, cocoa is harder.',
      'Scelle et adoucit. La mangue est plus légère que le karité, le cacao est plus dur.',
      'Heavy for low porosity: a tiny amount.', 'Lourd pour la faible porosité : très peu.'],
    ['castor oil|ricinus communis|ricinus communis seed oil|huile de ricin|ricin|jbco|jamaican black castor oil|huile de ricin noire|carapate|huile de carapate', 'good', 'Castor Oil', 'Huile de ricin', 'Thick sealant', 'Scellant épais',
      'Very thick, seals the ends well. Mix it with a lighter oil so it spreads and washes out.',
      'Très épaisse, elle scelle bien les pointes. Mélange-la à une huile plus légère pour l\'étaler et la rincer.',
      'Too thick alone for low porosity.', 'Trop épaisse seule pour la faible porosité.'],
    ['coconut oil|cocos nucifera|cocos nucifera oil|huile de coco|coco|coprah|huile de coprah|fractionated coconut oil', 'good', 'Coconut Oil', 'Huile de coco', 'Before-wash oil', 'Huile d\'avant-lavage',
      'Enters the hair and limits protein loss at wash time. Best before shampoo. Some heads find it stiffening: test.',
      'Entre dans le cheveu et limite la perte de protéines au lavage. Idéale avant le shampoing. Certaines têtes la trouvent raidissante : teste.',
      'On low porosity, only before washing.', 'Sur faible porosité, seulement avant le lavage.'],
    ['olive oil|olea europaea|olea europaea fruit oil|huile d olive|olive|avocado oil|persea gratissima|persea gratissima oil|huile d avocat|avocat|avocado', 'good', 'Olive / avocado oil', 'Huile d\'olive / avocat', 'Nourishing oil', 'Huile nourrissante',
      'Softens and partly enters the hair. Good before washing or in a mask.',
      'Assouplit et entre en partie dans le cheveu. Bien avant le lavage ou dans un masque.'],
    ['argan oil|argania spinosa|argania spinosa kernel oil|huile d argan|argan|jojoba oil|jojoba|simmondsia chinensis|simmondsia chinensis seed oil|huile de jojoba|grapeseed oil|vitis vinifera seed oil|huile de pepins de raisin|sweet almond oil|prunus amygdalus dulcis oil|huile d amande douce|amande douce|sunflower oil|helianthus annuus seed oil|helianthus annuus|huile de tournesol|squalane|apricot kernel oil|huile de noyau d abricot|abyssinian oil|camellia oil|baobab oil|adansonia digitata|huile de baobab|moringa oil|moringa oleifera|huile de moringa|marula oil|sclerocarya birrea|safflower oil|carthamus tinctorius|hemp seed oil|huile de chanvre|broccoli seed oil', 'good', 'Light oil', 'Huile légère', 'Light sealant', 'Scellant léger',
      'Light enough to seal without weighing down. It does not replace water: put it on after.',
      'Assez légère pour sceller sans alourdir. Elle ne remplace pas l\'eau : mets-la après.'],
    ['black seed oil|nigella sativa|huile de nigelle|nigelle|neem oil|melia azadirachta|huile de neem|neem|palm oil|elaeis guineensis|huile de palme|palm kernel oil|huile de palmiste|sesame oil|sesamum indicum|huile de sesame|soybean oil|glycine soja oil|huile de soja|canola oil|wheat germ oil|huile de germe de ble|huile de chebe', 'good', 'Rich oil', 'Huile riche', 'Sealant', 'Scellant',
      'Seals and gives shine. Strong smell for some of them. Small amount, on damp hair.',
      'Scelle et fait briller. Certaines sentent fort. Petite quantité, sur cheveux humides.',
      'On low porosity, prefer a light oil.', 'Sur faible porosité, préfère une huile légère.'],

    /* ── bons : alcools gras, demelants doux, lavants doux ── */
    ['cetearyl alcohol|cetyl alcohol|stearyl alcohol|behenyl alcohol|alcool cetearylique|alcool cetylique|alcool stearylique|cetostearyl alcohol|myristyl alcohol|lauryl alcohol|arachidyl alcohol|isostearyl alcohol|octyldodecanol alcohol', 'good', 'Fatty alcohol', 'Alcool gras', 'Softener', 'Adoucissant',
      'Not a drying alcohol, despite the name. It gives cream and softness. Do not avoid it.',
      'Ce n\'est pas un alcool qui dessèche, malgré son nom. Il donne la texture crème et la douceur. Ne l\'évite pas.'],
    ['behentrimonium methosulfate|methosulfate de behentrimonium|btms|behenamidopropyl dimethylamine|stearamidopropyl dimethylamine|brassicyl isoleucinate esylate', 'good', 'Gentle detangler', 'Démêlant doux', 'Slip', 'Glissant',
      'Very good slip for detangling. It is not a sulfate, despite the name.',
      'Très bon glissant pour démêler. Ce n\'est pas un sulfate, malgré son nom.'],
    ['cocamidopropyl betaine|coco betaine|decyl glucoside|coco glucoside|lauryl glucoside|sodium cocoyl isethionate|sodium lauroyl methyl isethionate|sodium cocoyl glutamate|disodium cocoyl glutamate|sodium lauroyl sarcosinate|disodium laureth sulfosuccinate|sodium cocoamphoacetate|disodium cocoamphodiacetate|caprylyl capryl glucoside|sodium lauryl sulfoacetate|saponified oils|savon noir|african black soap|castile soap', 'good', 'Gentle cleanser', 'Lavant doux', 'Gentle cleanser', 'Lavant doux',
      'Washes without stripping as much as a sulfate. A good choice for regular washes.',
      'Lave sans décaper autant qu\'un sulfate. Bon choix pour les lavages réguliers.'],

    /* ── plantes, argiles, cuisine ── */
    ['rosemary|rosmarinus officinalis|romarin|rosmarinus officinalis leaf extract|green tea|camellia sinensis|the vert|nettle|urtica dioica|ortie|hibiscus|hibiscus sabdariffa|bissap|horsetail|equisetum arvense|prele|chamomile|chamomilla recutita|camomille|calendula|calendula officinalis|fenugreek|trigonella foenum graecum|fenugrec|amla|emblica officinalis|phyllanthus emblica|brahmi|shikakai|bhringraj|eclipta alba|ginseng|ginger|gingembre|zingiber officinale|cloves|clou de girofle|girofle|onion|oignon|allium cepa|chebe|chebe powder|poudre de chebe|croton zambesicus|moringa', 'good', 'Plant', 'Plante', 'Plant care', 'Soin végétal',
      'Loved in infusions, masks and rinses. Expect softer, shinier hair, not a miracle. Test on a small area first.',
      'Aimée en infusion, en masque et en rinçage. Attends-toi à des cheveux plus doux et brillants, pas à un miracle. Teste d\'abord sur une petite zone.'],
    ['bentonite|bentonite clay|kaolin|rhassoul|rhassoul clay|ghassoul|moroccan lava clay|argile|clay|argile verte|charcoal|charbon', 'good', 'Clay', 'Argile', 'Gentle clarifier', 'Clarifiant doux',
      'Lifts build-up without a strong shampoo. Never let it dry on the hair.',
      'Enlève les dépôts sans shampoing fort. Ne la laisse jamais sécher sur les cheveux.'],
    ['apple cider vinegar|acv|vinaigre de cidre|vinegar|vinaigre|acetum|pyrus malus vinegar', 'good', 'Apple Cider Vinegar', 'Vinaigre de cidre', 'Acid rinse', 'Rinçage acide',
      'Smooths and removes light build-up. Always diluted (1 tablespoon in 2 cups of water), once a month.',
      'Lisse et enlève les petits dépôts. Toujours dilué (1 cuillère à soupe dans 2 tasses d\'eau), une fois par mois.'],
    ['henna|lawsonia inermis|henne|cassia obovata|cassia|indigo|indigofera tinctoria', 'watch', 'Henna and plant colours', 'Henné et plantes colorantes', 'Plant colour', 'Coloration végétale',
      'Colours or coats the hair and may dry it a little: plan a mask. Choose pure powder. Avoid "black henna".',
      'Colore ou gaine le cheveu et peut le dessécher un peu : prévois un masque. Prends une poudre pure. Évite le « henné noir ».'],
    ['banana|banane|musa sapientum|papaya|papaye|carica papaya|mango|mangue|pumpkin|potiron', 'good', 'Fruit', 'Fruit', 'Homemade mask', 'Masque maison',
      'Softens in a mask. Blend very smooth and strain, or the bits stay in your coils.',
      'Adoucit en masque. Mixe très lisse et filtre, sinon les morceaux restent dans les cheveux.'],

    /* ── neutres ── */
    ['citric acid|acide citrique|lactic acid|acide lactique|sodium hydroxide|hydroxyde de sodium|soude|potassium hydroxide|sodium citrate|triethanolamine|aminomethyl propanol|malic acid|tartaric acid|glycolic acid|ammonium hydroxide', 'ok', 'pH adjuster', 'Ajusteur de pH', 'pH', 'pH',
      'A tiny amount to set the pH of the product. Nothing to worry about in a finished product.',
      'Une toute petite quantité pour régler le pH du produit. Rien à craindre dans un produit fini.'],
    ['phenoxyethanol|ethylhexylglycerin|sodium benzoate|benzoate de sodium|potassium sorbate|sorbate de potassium|benzyl alcohol|alcool benzylique|dehydroacetic acid|sorbic acid|caprylyl glycol|benzoic acid|chlorphenesin|sodium dehydroacetate|gluconolactone|iodopropynyl butylcarbamate|leuconostoc radish root ferment filtrate|sodium anisate|sodium levulinate|1 2 hexanediol|chlorhexidine digluconate|salicylic acid|acide salicylique', 'ok', 'Preservative', 'Conservateur', 'Preservative', 'Conservateur',
      'Keeps the product clean after you open it. Any product with water needs one.',
      'Garde le produit propre après ouverture. Tout produit qui contient de l\'eau en a besoin.'],
    ['disodium edta|tetrasodium edta|edta|trisodium ethylenediamine disuccinate|sodium phytate|phytic acid|tetrasodium glutamate diacetate', 'ok', 'Chelator', 'Chélateur', 'Hard water helper', 'Contre le calcaire',
      'Traps the minerals of hard water. Useful in a clarifying shampoo.',
      'Piège les minéraux de l\'eau dure. Utile dans un shampoing clarifiant.'],
    ['xanthan gum|gomme xanthane|guar gum|gomme de guar|guar hydroxypropyltrimonium chloride|hydroxyethylcellulose|carbomer|carbomere|acacia senegal gum|cellulose gum|hydroxypropyl methylcellulose|acrylates c10 30 alkyl acrylate crosspolymer|hydroxypropyl guar|sclerotium gum|pectin|agar|carrageenan|cornstarch|corn starch|zea mays starch|maizena|amidon de mais|tapioca starch|gelatin|gelatine|sodium polyacrylate|acrylates copolymer', 'ok', 'Thickener', 'Épaississant', 'Texture', 'Texture',
      'Gives the gel or cream its texture. Neither good nor bad for your hair.',
      'Donne sa texture au gel ou à la crème. Ni bon ni mauvais pour tes cheveux.'],
    ['pvp|polyvinylpyrrolidone|pvp va copolymer|vp va copolymer|polyvinyl alcohol|acrylamide|styling polymer', 'watch', 'Styling polymer', 'Polymère coiffant', 'Hold', 'Tenue',
      'Gives hold to gels. Can flake or stiffen: apply on soaking-wet hair and wash it out.',
      'Donne la tenue des gels. Peut faire des résidus ou raidir : applique sur cheveux trempés et lave bien ensuite.'],
    ['glyceryl stearate|glyceryl stearate se|peg 100 stearate|polysorbate 20|polysorbate 60|polysorbate 80|ceteareth 20|ceteareth 25|cetearyl glucoside|sorbitan stearate|sorbitan oleate|sorbitan monostearate|stearic acid|acide stearique|lecithin|lecithine|peg 40 hydrogenated castor oil|peg 7 glyceryl cocoate|laureth 4|steareth 20|steareth 2|emulsifying wax|cire emulsifiante|glycol distearate|cocamide mea|cocamide dea|glyceryl oleate|ceteth 20|sodium lauroyl lactylate|sodium stearoyl lactylate', 'ok', 'Emulsifier', 'Émulsifiant', 'Binder', 'Liant',
      'Helps water and oil stay together. Neutral for the hair.',
      'Aide l\'eau et l\'huile à rester mélangées. Neutre pour le cheveu.'],
    ['isopropyl myristate|isopropyl palmitate|caprylic capric triglyceride|ethylhexyl palmitate|cetyl esters|cetyl palmitate|c12 15 alkyl benzoate|coco caprylate|isohexadecane|isododecane|octyldodecanol|dicaprylyl ether|triglycerides|ethylhexyl stearate', 'ok', 'Light emollient', 'Émollient léger', 'Softness', 'Douceur',
      'Makes the product glide. Light on the hair. Isopropyl here is not the drying alcohol.',
      'Fait glisser le produit. Léger sur le cheveu. « Isopropyl » n\'est pas ici l\'alcool qui dessèche.'],
    ['tocopherol|tocopheryl acetate|vitamin e|vitamine e|ascorbic acid|vitamin c|vitamine c|retinyl palmitate|bht|bha|rosmarinus extract antioxidant|citrus grandis seed extract', 'ok', 'Antioxidant', 'Antioxydant', 'Protects the oils', 'Protège les huiles',
      'Slows down the ageing of the oils in the product. It does not preserve water-based mixes.',
      'Ralentit le vieillissement des huiles du produit. Ne conserve pas les mélanges avec de l\'eau.'],
    ['caramel|mica|titanium dioxide|iron oxides|yellow 5|yellow 6|red 40|red 33|blue 1|fd c|d c|colorant|annatto', 'ok', 'Colouring', 'Colorant', 'Product colour', 'Couleur du produit',
      'Colours the product, not your hair.',
      'Colore le produit, pas tes cheveux.'],
    ['sulfur|soufre|zinc pyrithione|piroctone olamine|ketoconazole|coal tar|minoxidil|selenium sulfide|clobetasol|hydrocortisone', 'watch', 'Active to discuss with a professional', 'Actif à voir avec un professionnel', 'Special use', 'Usage particulier',
      'This is more than a cosmetic ingredient. Follow the leaflet and ask a pharmacist or a dermatologist.',
      'C\'est plus qu\'un ingrédient de beauté. Suis la notice et demande à un pharmacien ou un dermatologue.']
  ];

  /* Familles reconnues a la terminaison, quand le nom exact n'est pas dans la liste. */
  function fam(level, en, fr, ren, rfr, nen, nfr) { return { level: level, en: en, fr: fr, role_en: ren, role_fr: rfr, note_en: nen, note_fr: nfr, family: true }; }
  var FAMILIES = [
    [/^(ci|c i) ?\d{5}/, 'mica'],
    [/paraben/, 'paraben'],
    [/polyquaternium|quaternium/, 'polyquaternium'],
    [/peg.*(dimethicone|siloxane)/, 'peg 12 dimethicone'],
    [/(cone|conol|siloxane|silane)( |$)/, 'dimethicone'],
    [/hydroly[sz]ed|hydrolys|(proteine?s?|keratine?|collagene?)( |$)/, 'hydrolyzed protein'],
    [/(lauryl|laureth|myreth|coco) ?sulfate/, 'sodium lauryl sulfate'],
    [/glucoside|isethionate|sarcosinate|glutamate|sulfosuccinate|betaine/, 'coco betaine'],
    [/essential oil|huile essentielle|^he de /, fam('watch', 'Essential oil', 'Huile essentielle', 'Essential oil', 'Huile essentielle',
      'Always diluted, never pure. Not for young children or during pregnancy without medical advice.',
      'Toujours diluée, jamais pure. Pas pour les jeunes enfants ni pendant la grossesse sans avis médical.')],
    [/(^| )(butter|beurre)( |$)/, 'mango butter'],
    [/(^| )(oil|huile|oleum)( |$)/, fam('good', 'Plant oil', 'Huile végétale', 'Sealant', 'Scellant',
      'An oil seals water in. It does not hydrate by itself: put it on damp hair.',
      'Une huile scelle l\'eau. Elle n\'hydrate pas toute seule : mets-la sur cheveux humides.')],
    [/(^| )(wax|cire|cera)( |$)/, 'beeswax'],
    [/(^| )(clay|argile)( |$)/, 'clay'],
    [/(^| )(gum|gomme|starch|amidon|crosspolymer|copolymer)( |$)/, 'xanthan gum'],
    [/^(peg|ppg|laureth|ceteareth|steareth|polysorbate|sorbitan|polyglyceryl)( |$)/, 'polysorbate 20'],
    [/(^| )(glycol|hexanediol)( |$)/, 'betaine'],
    [/(^| )(extract|extrait|ferment|filtrate|leaf|root|flower|feuille|racine|fleur|poudre|powder|juice|jus)( |$)/, fam('ok', 'Plant extract', 'Extrait de plante', 'Plant extract', 'Extrait de plante',
      'Often in a small amount. Pleasant, but not what makes the product work.',
      'Souvent en petite quantité. Agréable, mais ce n\'est pas lui qui fait le travail.')]
  ];

  function norm(s) {
    s = String(s == null ? '' : s).toLowerCase();
    if (s.normalize) s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    return s.replace(/œ/g, 'oe').replace(/[^a-z0-9]+/g, ' ').replace(/ +/g, ' ').trim();
  }

  var ITEMS = [], INDEX = {}, KEYS = [];
  LIST.forEach(function (r) {
    var it = { names: r[0].split('|').map(norm), level: r[1], en: r[2], fr: r[3], role_en: r[4], role_fr: r[5],
      note_en: r[6], note_fr: r[7], low_en: r[8] || '', low_fr: r[9] || '' };
    ITEMS.push(it);
    it.names.concat([norm(it.en), norm(it.fr)]).forEach(function (n) { if (n && !INDEX[n]) INDEX[n] = it; });
  });
  /* « Alcohol » tout seul sur une etiquette = l'alcool qui desseche. Nom exact
     seulement : « isostearyl alcohol » n'en est pas un. */
  INDEX.alcohol = INDEX.alcool = INDEX['alcohol denat'];
  KEYS = Object.keys(INDEX).filter(function (k) { return k.length > 3 && k !== 'alcohol' && k !== 'alcool'; }).sort(function (a, b) { return b.length - a.length; });

  function lookupOne(n) {
    if (!n) return null;
    if (INDEX[n]) return INDEX[n];
    var padded = ' ' + n + ' ', i;
    /* un nom compose (« organic shea butter ») : le plus long nom connu dedans */
    for (i = 0; i < KEYS.length; i++) if (padded.indexOf(' ' + KEYS[i] + ' ') >= 0) {
      /* « x extract » et « x oil » : la famille parle mieux qu'un mot isole */
      return INDEX[KEYS[i]];
    }
    for (i = 0; i < FAMILIES.length; i++) if (FAMILIES[i][0].test(n)) {
      var f = FAMILIES[i][1];
      return typeof f === 'string' ? INDEX[f] : f;
    }
    return null;
  }

  /* « Butyrospermum Parkii (Shea) Butter », « Water/Aqua/Eau » : on essaie le
     nom entier, puis sans la parenthese, puis chaque morceau. */
  function lookup(raw) {
    var s = String(raw || ''), tries = [s, s.replace(/\([^)]*\)/g, ' ')];
    (s.match(/\(([^)]*)\)/g) || []).forEach(function (p) { tries.push(p); });
    s.replace(/\([^)]*\)/g, ' ').split('/').forEach(function (p) { tries.push(p); });
    for (var i = 0; i < tries.length; i++) { var r = INDEX[norm(tries[i])]; if (r) return r; }
    for (var j = 0; j < tries.length; j++) { var q = lookupOne(norm(tries[j])); if (q) return q; }
    return null;
  }

  function split(text) {
    var s = String(text || '').slice(0, 6000).replace(/^\s*(ingredients?|ingrédients?|composition|inci)\s*[:\-–]\s*/i, '');
    var out = [], depth = 0, cur = '';
    for (var i = 0; i < s.length; i++) {
      var c = s.charAt(i), nx = s.charAt(i + 1), pv = s.charAt(i - 1);
      if (c === '(' || c === '[') depth++;
      if (c === ')' || c === ']') depth = Math.max(0, depth - 1);
      var cut = c === '\n' || c === ';' || c === '•' || c === '·' || c === '|' ||
        (c === ',' && depth === 0 && !(/\d/.test(pv) && /\d/.test(nx))) ||
        (c === '.' && depth === 0 && (nx === '' || /\s/.test(nx)) && !/denat$/i.test(cur));
      if (cut) { out.push(cur); cur = ''; if (c === '\n') depth = 0; } else cur += c;
    }
    out.push(cur);
    return out.map(function (x) { return x.replace(/[*†]/g, '').replace(/\s+/g, ' ').trim(); })
      .filter(function (x) { return norm(x).length > 1; }).slice(0, 80);
  }

  function analyze(text) {
    var rows = split(text).map(function (raw) { return { raw: raw, item: lookup(raw) }; });
    var n = { avoid: 0, watch: 0, good: 0, ok: 0, unknown: 0 };
    rows.forEach(function (r) { n[r.item ? r.item.level : 'unknown']++; });
    var water = INDEX.water, pos = -1;
    rows.forEach(function (r, i) { if (pos < 0 && r.item === water) pos = i; });
    return { rows: rows, count: n, waterAt: pos };
  }

  function search(q) {
    q = norm(q);
    if (!q) return ITEMS.slice();
    return ITEMS.filter(function (it) {
      return (it.names.join('|') + '|' + norm([it.en, it.fr, it.role_en, it.role_fr].join('|'))).indexOf(q) >= 0;
    });
  }

  root.SGIngredients = { items: ITEMS, lookup: lookup, analyze: analyze, search: search, norm: norm };
})(typeof window !== 'undefined' ? window : globalThis);
