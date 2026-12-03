/* =====================================================================
   Contenu du site : activités, documents, quiz et conseils.
   Pour modifier un texte, une question ou un conseil, c'est ici.
   Types de questions :
     { t: 'qcm', q, o: [bonne, fausse, ...], x }       → la première proposition est la bonne (mélangée à l'affichage)
     { t: 'vf',  q, a: true | false, x }
     { t: 'mot', q, a: ['réponse', 'autre forme acceptée'], x }
     img: 'img/....webp' (facultatif) affiche une figure au-dessus de la question
   ===================================================================== */

/* Lien vers le site d'entraînement du chapitre (laisser vide pour ne pas l'afficher) */
const SITE_ENTRAINEMENT = '';

const ACTIVITES = [
  {
    n: 1, couleur: '#D9542A',
    outil: { nom: 'Tectoglob3D', url: 'https://cosphilog.fr/tectoglob3d/' },
    titre: 'Où se produisent les séismes et les éruptions volcaniques ?',
    court: 'Séismes, volcans et plaques',
    resume: 'Avec Tectoglob3D, on repère les zones actives et les zones calmes du globe, puis on délimite les plaques.',
    docs: {
      activite: { pdf: 'docs/activite-1.pdf', pages: 3 },
      bilan: { pdf: 'docs/bilan-1.pdf', pages: 1 },
      correction: { pdf: 'docs/correction-1.pdf', pages: 2 }
    },
    tips: [
      { k: 'savoir', t: 'À savoir par cœur', c: 'Les séismes et les volcans ne sont pas répartis au hasard : ils dessinent des **zones actives** étroites, qui entourent de grandes **zones calmes**, les **plaques**. La surface de la Terre est découpée en une **douzaine** de plaques.' },
      { k: 'methode', t: 'Décrire une carte de répartition', c: '1. Dis **où il y a beaucoup de points**, en citant deux régions.\n2. Dis **où il n’y en a presque pas**, en citant deux régions.\n3. Dis **quelle forme** ils dessinent : des bandes étroites.\nUtilise toujours les noms des continents et des océans.' },
      { k: 'piege', t: 'Le piège classique', c: 'Les limites des plaques **ne suivent pas les côtes**. L’Afrique et la moitié est de l’Atlantique sont sur la même plaque : la limite passe **au milieu de l’océan**.' },
      { k: 'memo', t: 'Astuce pour retenir les plaques', c: 'En gros, il y a **une grande plaque par continent** (nord-américaine, sud-américaine, eurasiatique, africaine, indo-australienne, antarctique), plus l’immense **plaque Pacifique**, presque sans continent, et la petite **plaque Nazca** à l’ouest de l’Amérique du Sud.' },
      { k: 'carte', t: 'Une carte à compléter, c’est noté sur…', c: 'Des traits qui **suivent vraiment les points**, pas des traits au hasard. **Un symbole = une ligne de légende.** Un **titre** qui dit quoi et où : « Répartition des séismes et des volcans dans le monde ».' },
      { k: 'interro', t: 'Question type d’interro', q: 'La France métropolitaine risque-t-elle de grands séismes ? Justifie avec la carte.', c: 'Peu : la France est **au cœur de la plaque eurasiatique**, loin des limites de plaques où se concentrent les séismes. On y observe **peu de séismes forts** et **aucun volcan en éruption**.' }
    ],
    quiz: [
      { t: 'qcm', q: 'Comment les séismes sont-ils répartis à la surface de la Terre ?', o: ['Le long de bandes étroites', 'Au hasard, un peu partout', 'En grandes taches rondes', 'Uniquement au bord des continents'], x: 'Ils dessinent des alignements étroits : les zones actives.' },
      { t: 'mot', q: 'Comment appelle-t-on une région du globe où les séismes et les volcans sont nombreux ?', a: ['zone active', 'zones actives'], x: 'Une zone active est étroite et très riche en séismes et en volcans.' },
      { t: 'mot', q: 'Comment appelle-t-on une région du globe où il n’y a presque pas de séismes ni de volcans ?', a: ['zone calme', 'zones calmes'], x: 'Les grandes zones calmes sont entourées de zones actives : ce sont les plaques.' },
      { t: 'vf', q: 'Les volcans se trouvent en grande partie le long des mêmes bandes que les séismes.', a: true, x: 'Oui : par exemple tout autour du Pacifique, la « ceinture de feu ».' },
      { t: 'qcm', q: 'Une plaque tectonique (première définition), c’est…', o: ['une grande zone calme entourée de zones actives', 'une zone active très étroite', 'un continent', 'un océan'], x: 'Les zones actives dessinent les limites des plaques.' },
      { t: 'vf', q: 'Une même plaque peut porter à la fois un continent et un fond d’océan.', a: true, x: 'La plaque africaine porte l’Afrique et la moitié est de l’océan Atlantique.' },
      { t: 'qcm', q: 'En combien de plaques la surface de la Terre est-elle découpée ?', o: ['Une douzaine', 'Deux', 'Une centaine', 'Plus de mille'], x: 'Une douzaine de plaques, dont sept très grandes.' },
      { t: 'qcm', img: 'img/b1_plaques.webp', q: 'Sur cette carte, quelle plaque porte le numéro 5 ?', o: ['La plaque africaine', 'La plaque eurasiatique', 'La plaque sud-américaine', 'La plaque indo-australienne'], x: 'Le 5 est sur l’Afrique et l’est de l’Atlantique : la plaque africaine.' },
      { t: 'qcm', img: 'img/b1_plaques.webp', q: 'Sur cette carte, quelle plaque porte le numéro 1 ?', o: ['La plaque Pacifique', 'La plaque Nazca', 'La plaque nord-américaine', 'La plaque antarctique'], x: 'La plus grande plaque, presque sans continent : la plaque Pacifique.' },
      { t: 'qcm', img: 'img/b1_plaques.webp', q: 'Sur cette carte, quelle plaque porte le numéro 8 ?', o: ['La plaque Nazca', 'La plaque sud-américaine', 'La plaque Pacifique', 'La plaque antarctique'], x: 'La petite plaque à l’ouest de l’Amérique du Sud : la plaque Nazca.' },
      { t: 'vf', q: 'La France métropolitaine est située sur une limite de plaques.', a: false, x: 'Elle est au cœur de la plaque eurasiatique : peu de séismes forts, pas de volcan en éruption.' },
      { t: 'qcm', q: 'Où passe la limite de plaques dans l’océan Atlantique ?', o: ['Au milieu de l’océan', 'Le long des côtes africaines', 'Le long des côtes américaines', 'Il n’y en a pas'], x: 'Une zone active passe au milieu de l’Atlantique, du nord au sud.' },
      { t: 'qcm', q: 'Laquelle de ces régions est une zone très active ?', o: ['Le Japon', 'Le centre de l’Australie', 'Le Brésil', 'Le nord du Canada'], x: 'Le Japon est sur une limite de plaques : séismes et volcans nombreux.' },
      { t: 'qcm', q: 'Sur une carte, comment repère-t-on les limites des plaques ?', o: ['En suivant les alignements de séismes', 'En suivant les côtes des continents', 'En suivant les frontières des pays', 'En reliant les grandes villes'], x: 'Les alignements de séismes entourent les zones calmes.' },
      { t: 'mot', q: 'Quelle grande plaque porte presque tout l’océan Pacifique ?', a: ['pacifique', 'plaque pacifique'], x: 'La plaque Pacifique est la plus grande plaque du globe.' }
    ]
  },
  {
    n: 2, couleur: '#B9831F',
    titre: 'Jusqu’à quelle profondeur une plaque s’étend-elle ?',
    court: 'L’épaisseur des plaques',
    resume: 'La profondeur des séismes et la vitesse des ondes sismiques révèlent la lithosphère rigide, posée sur l’asthénosphère.',
    docs: {
      activite: { pdf: 'docs/activite-2.pdf', pages: 3 },
      bilan: { pdf: 'docs/bilan-2.pdf', pages: 1 },
      correction: { pdf: 'docs/correction-2.pdf', pages: 2 }
    },
    tips: [
      { k: 'savoir', t: 'À savoir par cœur', c: '**Lithosphère** : couche externe **rigide**, épaisse d’environ **100 km**, découpée en plaques.\n**Asthénosphère** : couche située dessous, faite de roches **solides mais moins rigides**, qui se déforment sans casser.' },
      { k: 'methode', t: 'Lire un graphique', c: '1. Lis le **titre** et les **axes**, avec leurs unités.\n2. Décris la courbe **morceau par morceau** (augmente, diminue, chute), en citant des **valeurs avec l’unité**.\n3. Termine par une **conclusion** qui commence par « donc… ».' },
      { k: 'piege', t: 'Le piège classique', c: 'L’asthénosphère **n’est pas liquide** ! Ses roches sont solides mais déformables, comme de la pâte à modeler tiède. Ne la confonds pas avec le magma.' },
      { k: 'memo', t: 'Astuce mémo', c: 'En grec, **lithos** veut dire « pierre » : la lithosphère est la couche **dure**. **Asthenês** veut dire « faible » : l’asthénosphère est la couche qui **se déforme**.' },
      { k: 'chiffres', t: 'Les chiffres à connaître', c: '**84 %** des séismes se produisent à moins de 100 km.\nUne plaque mesure environ **100 km** d’épaisseur.\nIl fait environ **1 300 °C** vers 100 km de profondeur.\nQuelques rares séismes se produisent jusqu’à **700 km**.' },
      { k: 'interro', t: 'Question type d’interro', q: 'Pourquoi n’y a-t-il presque plus de séismes au-delà de 100 km de profondeur ?', c: 'Au-delà de 100 km, les roches sont très chaudes (environ **1 300 °C**) : elles deviennent **moins rigides** et **se déforment sans casser**. Or un séisme est une **rupture brutale de roches rigides**.' }
    ],
    quiz: [
      { t: 'qcm', q: 'Quelle part des séismes se produit à moins de 100 km de profondeur ?', o: ['84 %', '16 %', '50 %', '100 %'], x: 'La grande majorité : 84 % des séismes.' },
      { t: 'qcm', q: 'Jusqu’à quelle profondeur trouve-t-on encore quelques séismes ?', o: ['700 km', '100 km', '30 km', '6 400 km'], x: 'Ces séismes très profonds sont rares (on les explique à l’activité 4).' },
      { t: 'vf', q: 'Un séisme ne peut se produire que dans des roches rigides.', a: true, x: 'Un séisme est une rupture brutale : il faut une roche qui casse.' },
      { t: 'qcm', q: 'Que font les ondes sismiques entre 100 et 130 km de profondeur ?', o: ['Elles ralentissent', 'Elles accélèrent', 'Elles s’arrêtent', 'Elles gardent la même vitesse'], x: 'Leur vitesse chute de 8,2 à 7,8 km/s : les roches sont moins rigides.' },
      { t: 'qcm', q: 'Plus une roche est rigide, plus les ondes sismiques la traversent…', o: ['vite', 'lentement', 'difficilement', 'rarement'], x: 'C’est la clé pour lire le graphique de la vitesse des ondes.' },
      { t: 'mot', q: 'Comment s’appelle la couche externe rigide de la Terre, épaisse d’environ 100 km ?', a: ['lithosphere'], x: 'La lithosphère est découpée en plaques.' },
      { t: 'mot', q: 'Comment s’appelle la couche située sous la lithosphère ?', a: ['asthenosphere'], x: 'Ses roches sont solides mais moins rigides.' },
      { t: 'qcm', q: 'Quelle est l’épaisseur d’une plaque tectonique ?', o: ['Environ 100 km', 'Environ 10 km', 'Environ 1 000 km', 'Environ 1 km'], x: 'C’est l’épaisseur de la lithosphère.' },
      { t: 'vf', q: 'Les roches de l’asthénosphère sont liquides.', a: false, x: 'Elles sont solides mais déformables, comme de la pâte à modeler tiède.' },
      { t: 'qcm', q: 'Pourquoi les roches deviennent-elles moins rigides en profondeur ?', o: ['Parce qu’il y fait très chaud', 'Parce qu’il y a de l’eau', 'Parce qu’il y fait très froid', 'Parce qu’elles sont entièrement fondues'], x: 'Vers 100 km, il fait environ 1 300 °C : les roches sont proches de leur fusion.' },
      { t: 'qcm', q: 'Quelle température règne vers 100 km de profondeur ?', o: ['Environ 1 300 °C', 'Environ 100 °C', 'Environ 20 °C', 'Environ 10 000 °C'], x: 'Les roches sont alors très proches de leur température de fusion.' },
      { t: 'qcm', img: 'img/web_b2.webp', q: 'Sur ce schéma, que désigne le numéro 3 ?', o: ['L’asthénosphère', 'La lithosphère', 'Les roches rigides', 'Les foyers des séismes'], x: 'Le 3 est sous la limite des 100 km : c’est l’asthénosphère.' },
      { t: 'qcm', q: 'Quelle est la définition complète d’une plaque tectonique ?', o: ['Un morceau de lithosphère rigide qui repose sur l’asthénosphère', 'Un morceau d’asthénosphère', 'Une couche de roche liquide', 'Un continent qui flotte sur l’océan'], x: 'Plaque = morceau de lithosphère rigide, épais d’environ 100 km.' },
      { t: 'vf', q: 'Une roche déformable, comme de la pâte à modeler tiède, peut produire un séisme.', a: false, x: 'Elle change de forme sans casser : pas de rupture brutale, donc pas de séisme.' },
      { t: 'qcm', q: 'Sur le graphique de l’activité, entre quelles profondeurs les ondes sont-elles les plus lentes (7,8 km/s) ?', o: ['Entre 130 et 200 km', 'Entre 10 et 100 km', 'Entre 250 et 300 km', 'Entre 50 et 100 km'], x: 'C’est la zone où les roches sont les moins rigides.' }
    ]
  },
  {
    n: 3, couleur: '#178C80',
    titre: 'Que se passe-t-il au niveau des dorsales océaniques ?',
    court: 'Les dorsales',
    resume: 'Comme Marie Tharp, on trace le profil du fond de l’Atlantique, puis on montre que les plaques s’écartent au niveau du rift.',
    docs: {
      activite: { pdf: 'docs/activite-3.pdf', pages: 3 },
      bilan: { pdf: 'docs/bilan-3.pdf', pages: 1 },
      correction: { pdf: 'docs/correction-3.pdf', pages: 2 }
    },
    tips: [
      { k: 'savoir', t: 'À savoir par cœur', c: '**Dorsale** : très longue chaîne de montagnes sous-marine.\n**Rift** : vallée étroite et profonde, au sommet de la dorsale.\n**Plaine abyssale** : fond plat et très profond de l’océan.\nAu rift, les plaques **s’écartent** (c’est la **divergence**) et du **magma** forme de la nouvelle lithosphère océanique (du **basalte**).' },
      { k: 'methode', t: 'Calculer une vitesse moyenne', c: 'Vitesse = **distance ÷ durée**. Écris le calcul, le résultat **et l’unité** :\n38 cm ÷ 20 ans = **1,9 cm par an**.' },
      { k: 'calcul', t: 'Le calcul du sonar', c: 'Le son fait un **aller-retour** : divise d’abord le temps par 2, puis multiplie par 1 500 m/s.\n4 s → 2 s → 2 × 1 500 = **3 000 m**.' },
      { k: 'piege', t: 'Le piège classique', c: 'Le rift est **un creux, pas un sommet** ! Sur le profil, c’est la petite vallée au sommet de la dorsale (– 3 500 m), entre deux crêtes (vers – 2 900 m).' },
      { k: 'graphique', t: 'Construire un graphique', c: 'Des **croix (+)** au crayon, reliées **à la règle**, dans l’ordre. Des **axes avec leurs unités**. Un **titre** qui dit quoi et où : « Profil du fond de l’océan Atlantique ». Et toutes les **légendes** : dorsale, rift, les deux plaines abyssales et, aux deux bouts, les **continents** (la distance part de la côte américaine).' },
      { k: 'interro', t: 'Question type d’interro', q: 'Explique comment se forme la nouvelle lithosphère au niveau d’une dorsale.', c: 'Les deux plaques **s’écartent** : c’est la divergence. Du **magma**, venu de l’asthénosphère, remonte dans le **rift**, refroidit au contact de l’eau froide et forme du **basalte** : c’est la nouvelle **lithosphère océanique**.' }
    ],
    quiz: [
      { t: 'mot', q: 'Comment s’appelle la très longue chaîne de montagnes sous-marine au milieu des océans ?', a: ['dorsale', 'dorsale oceanique', 'dorsales'], x: 'La dorsale de l’Atlantique court du nord au sud de l’océan.' },
      { t: 'mot', q: 'Comment s’appelle la vallée étroite et profonde au sommet de la dorsale ?', a: ['rift'], x: 'C’est là que les plaques s’écartent et que le magma remonte.' },
      { t: 'mot', q: 'Comment s’appelle le fond plat et très profond de l’océan ?', a: ['plaine abyssale', 'plaines abyssales'], x: 'Les plaines abyssales sont vers – 5 500 m dans l’Atlantique.' },
      { t: 'qcm', q: 'Qui a découvert, en 1952, la vallée au sommet de la dorsale de l’Atlantique ?', o: ['Marie Tharp', 'Alfred Wegener', 'Kiyoo Wadati', 'Bruce Heezen'], x: 'Marie Tharp ; son collègue Bruce Heezen a d’abord refusé de la croire.' },
      { t: 'qcm', q: 'Quel argument a fini par convaincre Bruce Heezen ?', o: ['Les séismes se placent exactement dans la vallée', 'Une photo prise par satellite', 'Un plongeur a vu la vallée', 'Un volcan est sorti de l’eau'], x: 'On a reporté les séismes de l’Atlantique sur sa carte : ils étaient pile dans le rift.' },
      { t: 'qcm', q: 'Un écho revient au navire 6 secondes après l’émission du son. Quelle est la profondeur ? (Le son parcourt 1 500 m par seconde.)', o: ['4 500 m', '9 000 m', '1 500 m', '3 000 m'], x: 'Aller-retour : 6 ÷ 2 = 3 s pour l’aller, puis 3 × 1 500 = 4 500 m.' },
      { t: 'qcm', q: 'Que mesure le sonar d’un navire ?', o: ['Le temps que met l’écho à revenir', 'La température de l’eau', 'La vitesse des courants', 'Le poids des roches du fond'], x: 'Plus le fond est loin, plus l’écho met de temps à revenir.' },
      { t: 'qcm', q: 'Deux stations GPS s’éloignent de 38 cm en 20 ans. Quelle est leur vitesse moyenne ?', o: ['1,9 cm par an', '38 cm par an', '0,5 cm par an', '19 cm par an'], x: '38 ÷ 20 = 1,9 cm par an.' },
      { t: 'mot', q: 'Comment appelle-t-on le mouvement de deux plaques qui s’écartent l’une de l’autre ?', a: ['divergence'], x: 'La divergence se produit au niveau des dorsales.' },
      { t: 'qcm', q: 'Qu’est-ce qui comble l’espace quand deux plaques s’écartent ?', o: ['Du magma qui refroidit et forme du basalte', 'De l’eau de mer', 'Du sable', 'Rien : un trou se forme'], x: 'Le magma remonte dans le rift et forme de la nouvelle lithosphère océanique.' },
      { t: 'mot', q: 'Quelle roche, formée par le magma qui refroidit dans le rift, constitue le fond des océans ?', a: ['basalte', 'le basalte'], x: 'Au contact de l’eau froide, la lave forme des « coussins » de basalte.' },
      { t: 'vf', q: 'Au niveau d’une dorsale, de la nouvelle lithosphère océanique se forme.', a: true, x: 'C’est pour cela qu’on dit que la lithosphère « naît » aux dorsales.' },
      { t: 'qcm', q: 'Dans quel pays la dorsale de l’Atlantique sort-elle de l’eau ?', o: ['L’Islande', 'L’Irlande', 'Le Portugal', 'Le Canada'], x: 'En Islande, on peut marcher dans le rift.' },
      { t: 'qcm', img: 'img/web_b3.webp', q: 'Sur ce schéma, que désigne le numéro 2 ?', o: ['Le rift', 'La dorsale', 'Le magma', 'La lithosphère océanique'], x: 'Le 2 montre la vallée au sommet de la dorsale : le rift.' },
      { t: 'qcm', img: 'img/web_profil.webp', q: 'Sur ce profil du fond de l’Atlantique, que désigne le numéro 3 ?', o: ['Une plaine abyssale', 'Le rift', 'La dorsale', 'Une fosse océanique'], x: 'Le 3 montre un fond plat et très profond : une plaine abyssale.' },
      { t: 'qcm', img: 'img/web_profil.webp', q: 'Sur ce profil, la distance est comptée depuis la côte américaine. Que désigne le numéro 6 ?', o: ['Le continent africain', 'Le continent nord-américain', 'Une plaine abyssale', 'La dorsale'], x: 'Le 6 est au bout du profil, à 6 300 km de la côte américaine : c’est l’Afrique.' },
      { t: 'vf', q: 'Au niveau d’une dorsale, les plaques s’écartent de plusieurs mètres par an.', a: false, x: 'Seulement de quelques centimètres par an (1,9 cm par an en Islande).' }
    ]
  },
  {
    n: 4, couleur: '#2A64A0',
    outil: { nom: 'Tectoglob3D', url: 'https://cosphilog.fr/tectoglob3d/' },
    titre: 'Où les plaques disparaissent-elles ?',
    court: 'La subduction',
    resume: 'Les séismes profonds dessinent un plan incliné sous les fosses océaniques : une plaque plonge dans l’asthénosphère.',
    docs: {
      activite: { pdf: 'docs/activite-4.pdf', pages: 3 },
      bilan: { pdf: 'docs/bilan-4.pdf', pages: 1 },
      correction: { pdf: 'docs/correction-4.pdf', pages: 2 }
    },
    tips: [
      { k: 'savoir', t: 'À savoir par cœur', c: '**Subduction** : une plaque océanique **plonge** sous une autre plaque, dans l’asthénosphère, au niveau d’une **fosse océanique**.\n**Convergence** : les deux plaques se rapprochent.\nLes foyers des séismes dessinent un **plan incliné** jusqu’à **700 km** de profondeur.' },
      { k: 'methode', t: 'Interpréter une coupe de séismes', c: '1. **Décris** : « les foyers sont de plus en plus profonds quand on s’éloigne de la fosse », avec **deux valeurs** (distance **et** profondeur).\n2. **Utilise ce que tu sais** : un séisme ne se produit que dans des roches rigides.\n3. **Conclus** : une plaque rigide plonge.' },
      { k: 'piege', t: 'Le piège classique', c: 'Ce n’est pas l’asthénosphère qui produit les séismes profonds : c’est **la plaque rigide qui s’y enfonce**. Les séismes suivent la plaque, comme des traces de pas.' },
      { k: 'memo', t: 'Astuce mémo', c: 'La lithosphère **naît à la dorsale** (les plaques s’écartent : divergence) et **meurt à la fosse** (les plaques se rapprochent : convergence).\nDorsale = divergence. Fosse = convergence.' },
      { k: 'volcans', t: 'Et les volcans ?', c: 'Au-dessus de la plaque qui plonge, du **magma** se forme : il alimente des **volcans explosifs**, sur la plaque qui ne plonge pas (les Andes, le Japon, les îles Tonga).' },
      { k: 'interro', t: 'Question type d’interro', q: 'Pourquoi trouve-t-on des séismes à 600 km de profondeur sous les îles Tonga ?', c: 'Un séisme ne se produit que dans des **roches rigides**. À 600 km, on est dans l’**asthénosphère**, qui n’est pas assez rigide : ces séismes se produisent donc dans une **plaque rigide qui plonge**. C’est la **subduction**.' }
    ],
    quiz: [
      { t: 'qcm', q: 'Pourquoi la lithosphère doit-elle disparaître quelque part ?', o: ['Il s’en forme aux dorsales et la surface de la Terre ne change pas', 'Elle fond au soleil', 'La Terre rétrécit', 'Elle s’use avec le temps'], x: 'Ce qui se forme aux dorsales doit disparaître ailleurs : dans les fosses.' },
      { t: 'qcm', q: 'Près de quel relief sous-marin trouve-t-on les séismes profonds ?', o: ['Les fosses océaniques', 'Les dorsales', 'Les plaines abyssales', 'Les plateaux continentaux'], x: 'Les séismes profonds sont toujours près des fosses, surtout autour du Pacifique.' },
      { t: 'mot', q: 'Comment s’appelle la vallée sous-marine très longue et très profonde, à la limite entre deux plaques ?', a: ['fosse', 'fosse oceanique', 'fosses oceaniques'], x: 'Une fosse peut atteindre 11 000 m de profondeur.' },
      { t: 'qcm', q: 'Jusqu’à quelle profondeur une fosse océanique peut-elle descendre ?', o: ['Environ 11 000 m', 'Environ 1 000 m', 'Environ 100 m', 'Environ 100 000 m'], x: 'La fosse des Mariannes atteint presque 11 000 m.' },
      { t: 'qcm', q: 'À la fosse des Tonga, quand on s’éloigne de la fosse, les foyers des séismes sont…', o: ['de plus en plus profonds', 'de moins en moins profonds', 'tous à la même profondeur', 'tous en surface'], x: 'Ils dessinent un plan incliné qui plonge sous les îles Tonga.' },
      { t: 'qcm', q: 'Comment appelle-t-on ce plan incliné de foyers sismiques ?', o: ['Le plan de Wadati-Benioff', 'Le plan de Marie Tharp', 'Le rift', 'La plaine abyssale'], x: 'Du nom de deux sismologues, Kiyoo Wadati et Hugo Benioff.' },
      { t: 'vf', q: 'Des séismes à 600 km de profondeur montrent qu’il y a des roches rigides à cette profondeur.', a: true, x: 'Ce sont les roches d’une plaque rigide qui plonge dans l’asthénosphère.' },
      { t: 'mot', q: 'Comment s’appelle la plongée d’une plaque océanique sous une autre plaque, dans l’asthénosphère ?', a: ['subduction'], x: 'La subduction se produit au niveau des fosses océaniques.' },
      { t: 'mot', q: 'Comment appelle-t-on le mouvement de deux plaques qui se rapprochent ?', a: ['convergence'], x: 'La convergence, c’est le contraire de la divergence.' },
      { t: 'qcm', q: 'Quelle plaque plonge sous l’Amérique du Sud, au niveau de la fosse du Pérou-Chili ?', o: ['La plaque Nazca', 'La plaque africaine', 'La plaque eurasiatique', 'La plaque nord-américaine'], x: 'La plaque Nazca plonge vers l’est, sous la plaque sud-américaine.' },
      { t: 'qcm', q: 'Où se trouvent les volcans dans une zone de subduction ?', o: ['Sur la plaque qui ne plonge pas, au-dessus de la plaque plongeante', 'Au fond de la fosse', 'Au milieu de l’océan', 'Sur la plaque qui plonge, avant la fosse'], x: 'Par exemple les volcans des Andes, à quelques centaines de km de la fosse.' },
      { t: 'qcm', q: 'Quel type de volcans trouve-t-on au-dessus d’une zone de subduction ?', o: ['Des volcans explosifs', 'Des volcans effusifs', 'Aucun volcan', 'Des volcans de boue'], x: 'Le magma qui s’y forme alimente des volcans explosifs, très dangereux.' },
      { t: 'qcm', img: 'img/web_b4.webp', q: 'Sur ce schéma, que désigne le numéro 1 ?', o: ['La fosse océanique', 'Le volcan explosif', 'Le magma', 'La plaque plongeante'], x: 'Le 1 est à l’endroit où la plaque commence à plonger : la fosse.' },
      { t: 'qcm', img: 'img/web_b4.webp', q: 'Sur ce schéma, que désigne le numéro 6 ?', o: ['Le magma', 'Les foyers des séismes', 'L’asthénosphère', 'La fosse océanique'], x: 'Le 6 montre les gouttes qui montent vers le volcan : le magma.' },
      { t: 'vf', q: 'Une plaque qui plonge s’arrête à 100 km de profondeur.', a: false, x: 'Les séismes la suivent jusqu’à environ 700 km.' },
      { t: 'qcm', q: 'Jusqu’à quelle profondeur trouve-t-on des foyers le long du plan incliné ?', o: ['Environ 700 km', 'Environ 100 km', 'Environ 10 km', 'Environ 3 000 km'], x: 'Jusqu’à environ 700 km : la plaque plonge très profondément.' }
    ]
  },
  {
    n: 5, couleur: '#9A4A2E',
    titre: 'Que se passe-t-il quand la plaque qui plonge porte un continent ?',
    court: 'La collision',
    resume: 'Avec du sable et des coquillettes, on modélise la rencontre de l’Inde et de l’Asie, et la naissance de l’Himalaya.',
    docs: {
      activite: { pdf: 'docs/activite-5.pdf', pages: 3 },
      annexe: { pdf: 'docs/activite-5-feuilles-modelisation.pdf', pages: 3, titre: 'Feuilles de modélisation' },
      bilan: { pdf: 'docs/bilan-5.pdf', pages: 1 },
      correction: { pdf: 'docs/correction-5.pdf', pages: 2 }
    },
    tips: [
      { k: 'savoir', t: 'À savoir par cœur', c: 'Quand la plaque qui plonge porte un continent, l’océan **se referme**. Le continent, **trop léger**, ne peut pas plonger : les deux continents s’affrontent, c’est la **collision**. Les roches sont **comprimées, plissées et empilées** : il se forme une **chaîne de montagnes**.' },
      { k: 'methode', t: 'Exploiter une modélisation', c: '1. Dis **ce que représente chaque élément** : feuille = plaque, sable = continent, coquillettes = fossiles marins.\n2. **Relie** ce que tu observes à la réalité.\n3. Cite des **limites** : la durée, la taille, les matériaux.' },
      { k: 'piege', t: 'Le piège classique', c: 'Les ammonites **ne vivaient pas en montagne** ! C’étaient des animaux marins : ce sont **les roches du fond de l’ancien océan** qui ont été soulevées, avec leurs fossiles.' },
      { k: 'memo', t: 'L’histoire en trois dates', c: '**Il y a 70 millions d’années** : un océan sépare l’Inde de l’Asie, sa lithosphère plonge (subduction).\n**Il y a 50 millions d’années** : l’océan a disparu, c’est la collision.\n**Aujourd’hui** : l’Inde avance encore de 4 à 5 cm par an, d’où les séismes au Népal.' },
      { k: 'chapitre', t: 'Le chapitre en une phrase', c: 'La lithosphère **naît aux dorsales**, **disparaît dans les fosses** (subduction), et quand deux continents se rencontrent, ils forment **des montagnes** (collision).' },
      { k: 'interro', t: 'Question type d’interro', q: 'Explique la présence de fossiles marins à plus de 3 500 m d’altitude dans l’Himalaya.', c: 'Ces animaux marins se sont fossilisés **au fond de l’océan** qui séparait l’Inde de l’Asie. Quand l’océan s’est refermé, les deux continents sont entrés en **collision** : les roches ont été **comprimées, plissées, empilées et soulevées**, avec les fossiles, jusqu’en altitude.' }
    ],
    quiz: [
      { t: 'qcm', q: 'Pourquoi est-il surprenant de trouver des ammonites dans l’Himalaya ?', o: ['Ce sont des animaux marins, fossilisés au fond de la mer', 'Elles vivaient en haute montagne', 'Elles sont trop récentes', 'Elles vivaient dans les déserts'], x: 'Trouver des fossiles marins en altitude montre que ces roches se sont formées sous la mer.' },
      { t: 'qcm', q: 'À quelle altitude ramasse-t-on des ammonites fossiles dans la vallée de la Kali Gandaki, au Népal ?', o: ['À plus de 3 500 m', 'À environ 35 m', 'À environ 350 m', 'À plus de 35 000 m'], x: 'En plein Himalaya, à plus de 3 500 m d’altitude.' },
      { t: 'vf', q: 'Le sommet de l’Everest est fait de calcaire, une roche formée au fond de la mer.', a: true, x: 'Même le plus haut sommet du monde est fait d’une roche marine.' },
      { t: 'qcm', q: 'Il y a 70 millions d’années, qu’est-ce qui séparait l’Inde de l’Asie ?', o: ['Un océan', 'Une chaîne de montagnes', 'Un désert', 'Rien du tout'], x: 'Portée par sa plaque, l’Inde remontait vers le nord.' },
      { t: 'qcm', q: 'Qu’est devenu l’océan qui séparait l’Inde de l’Asie ?', o: ['Il s’est refermé : sa lithosphère a plongé sous l’Eurasie', 'Il s’est asséché au soleil', 'Il s’est déplacé vers l’Afrique', 'Il existe toujours'], x: 'C’était une subduction : l’océan a disparu il y a environ 50 millions d’années.' },
      { t: 'qcm', q: 'Pourquoi le continent indien ne peut-il pas plonger dans l’asthénosphère ?', o: ['Il est fait de roches trop légères', 'Il est fait de roches trop lourdes', 'Il est trop chaud', 'Il est trop froid'], x: 'Un continent est trop léger pour plonger : il bute contre l’autre continent.' },
      { t: 'mot', q: 'Comment appelle-t-on l’affrontement de deux continents portés par deux plaques qui se rapprochent ?', a: ['collision'], x: 'La collision forme des chaînes de montagnes.' },
      { t: 'qcm', q: 'Que deviennent les roches lors d’une collision ?', o: ['Elles sont comprimées, plissées et empilées', 'Elles fondent entièrement', 'Elles se dissolvent dans l’eau', 'Elles s’enfoncent jusqu’au noyau'], x: 'C’est ainsi que se forme une chaîne de montagnes.' },
      { t: 'qcm', q: 'Quand la collision entre l’Inde et l’Asie a-t-elle commencé ?', o: ['Il y a environ 50 millions d’années', 'Il y a environ 5 000 ans', 'Il y a environ 500 millions d’années', 'L’an dernier'], x: 'Il y a environ 50 millions d’années, l’océan avait disparu.' },
      { t: 'vf', q: 'La collision entre l’Inde et l’Asie est terminée.', a: false, x: 'Elle continue : séismes au Népal et rapprochement mesuré par GPS.' },
      { t: 'qcm', q: 'Quel argument montre que la collision continue aujourd’hui ?', o: ['Des séismes, comme au Népal en 2015, et les mesures GPS', 'L’Everest ne grandit plus', 'Il n’y a plus de séisme dans l’Himalaya', 'L’Inde s’éloigne de l’Asie'], x: 'L’Inde et le Tibet se rapprochent encore d’environ 2 cm par an.' },
      { t: 'qcm', q: 'Dans la modélisation, que représentent les coquillettes ?', o: ['Les fossiles marins du fond de l’océan', 'Le continent indien', 'La chaîne de montagnes', 'Le magma'], x: 'Posées sur l’océan, elles finissent soulevées dans le tas de sable.' },
      { t: 'qcm', q: 'Dans la modélisation, que représente le sable posé sur l’Inde ?', o: ['Le continent indien', 'L’océan', 'La lithosphère océanique', 'Les fossiles'], x: 'Le sable posé au bord de l’Eurasie représente le continent eurasiatique.' },
      { t: 'qcm', q: 'Laquelle de ces différences entre la modélisation et la réalité est juste ?', o: ['La modélisation dure quelques minutes, la réalité 50 millions d’années', 'La modélisation dure plus longtemps que la réalité', 'Dans la réalité, il n’y a pas de continent', 'Il n’y a aucune différence'], x: 'Autres limites : la taille, et le sable qui s’écroule au lieu de se plisser.' },
      { t: 'mot', q: 'Quelle est la plus haute chaîne de montagnes du monde, née de la collision entre l’Inde et l’Asie ?', a: ['himalaya', 'l himalaya', 'chaine himalayenne'], x: 'Son point culminant, l’Everest, atteint 8 849 m.' },
      { t: 'qcm', img: 'img/web_b5.webp', q: 'Sur ce schéma, que désigne le numéro 4 ?', o: ['Les fossiles marins', 'Les séismes', 'La subduction', 'La collision'], x: 'Le 4 montre les ammonites soulevées en altitude.' },
      { t: 'qcm', q: 'Modéliser, c’est…', o: ['représenter un phénomène trop grand, trop lent ou inaccessible par une expérience simple', 'reproduire exactement la réalité', 'mesurer une distance', 'dessiner une carte'], x: 'Une modélisation aide à comprendre, mais elle a toujours des limites.' }
    ]
  }
];

/* Quiz « rappels de 5e et de 4e » (d’après le Plickers d’introduction) */
const QUIZ_RAPPELS = [
  { t: 'qcm', q: 'Quels sont les deux grands types d’éruptions volcaniques ?', o: ['Effusive et explosive', 'Interne et externe', 'Sismique et volcanique', 'Liquide et solide'], x: 'Effusive (coulées de lave) et explosive (nuées ardentes).' },
  { t: 'qcm', q: 'Qu’observe-t-on lors d’une éruption effusive ?', o: ['Des coulées de lave fluide', 'Une nuée ardente', 'Un énorme panache de cendres', 'L’explosion du sommet du volcan'], x: 'La lave fluide s’écoule en coulées.' },
  { t: 'qcm', q: 'Qu’observe-t-on lors d’une éruption explosive ?', o: ['Une nuée ardente', 'De longues coulées de lave fluide', 'Un lac de lave calme', 'Une rivière de lave'], x: 'La nuée ardente est un nuage brûlant de gaz et de cendres.' },
  { t: 'qcm', q: 'Qu’est-ce qu’une nuée ardente ?', o: ['Un nuage brûlant de gaz et de cendres qui dévale les pentes', 'Une coulée de lave très fluide', 'Un nuage de pluie au-dessus du volcan', 'De la vapeur d’eau sans danger'], x: 'Elle est très rapide et très dangereuse.' },
  { t: 'qcm', q: 'Qu’est-ce qui explique qu’une éruption soit effusive ou explosive ?', o: ['La viscosité du magma', 'L’altitude du volcan', 'L’âge du volcan', 'La météo'], x: 'Et aussi la quantité de gaz dans le magma.' },
  { t: 'qcm', q: 'Un magma très visqueux coule…', o: ['difficilement', 'très facilement', 'aussi vite que de l’eau', 'seulement sous la mer'], x: 'Plus un liquide est visqueux, moins il coule facilement.' },
  { t: 'qcm', q: 'Un magma fluide donne plutôt une éruption…', o: ['effusive', 'explosive', 'sans lave', 'sous forme de nuée ardente'], x: 'Les gaz s’échappent facilement : la lave coule.' },
  { t: 'qcm', q: 'Qu’est-ce qu’un séisme ?', o: ['Une rupture brutale des roches en profondeur', 'Une explosion de gaz dans un volcan', 'Un lent glissement de terrain', 'Une vague géante'], x: 'La rupture produit des ondes sismiques.' },
  { t: 'qcm', q: 'Qu’est-ce qui fait casser les roches lors d’un séisme ?', o: ['Les contraintes (forces) qui s’exercent sur elles', 'La chaleur du Soleil', 'Le poids des bâtiments', 'Les marées'], x: 'Quand les contraintes sont trop fortes, la roche rigide casse.' },
  { t: 'qcm', q: 'Comment les ondes sismiques se propagent-elles à partir du lieu de la rupture ?', o: ['Dans toutes les directions', 'Uniquement vers le haut', 'Uniquement vers la ville la plus proche', 'Elles restent sur place'], x: 'Elles partent du foyer dans toutes les directions.' },
  { t: 'qcm', q: 'Dans quelles roches un séisme peut-il se produire ?', o: ['Des roches rigides, qui cassent brutalement', 'Des roches molles, qui se déforment sans casser', 'Des roches fondues', 'N’importe quelle roche'], x: 'Cette idée sert dans tout le chapitre !' },
  { t: 'vf', q: 'Une roche qui se déforme sans casser, comme de la pâte à modeler, peut provoquer un séisme.', a: false, x: 'Sans rupture brutale, pas de séisme.' }
];
