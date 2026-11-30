import { recipe } from './dsl'

/** Lot 4 de desserts : pâtisserie française, express, chocolat, fruits de saison, airfryer. */
export const DESSERTS_4 = [
  // ---------------------------------------------------------------- pâtisserie
  recipe(
    'Profiteroles au chocolat',
    '🍫 dessert 60 difficile 2 four,casserole 6',
    'Farine 75, Beurre 60, Œuf 3, Sucre 5, Glace 500, Chocolat noir 120, Crème liquide 100, Sel',
    `Préchauffer le four à 180 °C. Couvrir une plaque de papier cuisson.
     Pâte à choux : dans une casserole, porter à ébullition 12 cl d'eau avec les 60 g de beurre en morceaux, les 5 g de sucre et une pincée de sel.
     Hors du feu, verser les 75 g de farine d'un coup et mélanger vivement à la spatule. Remettre sur feu moyen 1 minute en remuant pour dessécher la pâte : elle doit former une boule qui se détache des parois.
     Verser dans un saladier et laisser tiédir 2 minutes, puis incorporer les 3 œufs un à un en mélangeant bien entre chaque : la pâte doit être lisse et brillante, et retomber en ruban de la spatule.
     Avec une poche à douille (ou deux cuillères), former 18 petites boules de 3 cm sur la plaque, espacées de 4 cm.
     Cuire 25 minutes sans jamais ouvrir le four : ils retomberaient. Ils doivent être bien dorés et sonner creux. Laisser refroidir.
     Sauce : chauffer les 100 ml de crème jusqu'à frémissement, la verser sur les 120 g de chocolat en morceaux, attendre 1 minute et mélanger jusqu'à ce que ce soit lisse.
     Couper les choux en deux, garnir d'une petite boule de glace (500 g au total), refermer et napper de sauce chocolat chaude.`,
  ),
  recipe(
    'Paris-brest express à la crème de noisette',
    '🥨 dessert 70 difficile 2 four,casserole 6',
    'Farine 75, Beurre 160, Œuf 5, Sucre 100, Lait 300, Maïzena 25, Noisettes 80, Amandes effilées 20, Sel',
    `Préchauffer le four à 180 °C. Tracer un cercle de 20 cm au crayon sur une feuille de papier cuisson, puis la retourner sur une plaque.
     Pâte à choux : porter à ébullition 12 cl d'eau avec 60 g de beurre et une pincée de sel. Hors du feu, verser les 75 g de farine d'un coup, mélanger, puis dessécher 1 minute sur le feu. Laisser tiédir et incorporer 3 œufs un à un.
     Pocher la pâte en couronne épaisse sur le cercle (ou déposer des cuillerées qui se touchent), parsemer des 20 g d'amandes effilées.
     Cuire 30 minutes sans ouvrir le four : la couronne doit être bien dorée. Laisser refroidir.
     Crème : chauffer les 300 ml de lait. Fouetter les 2 derniers œufs avec les 100 g de sucre et les 25 g de maïzena, verser le lait chaud dessus, remettre sur le feu et fouetter jusqu'à épaississement. Filmer au contact et laisser refroidir.
     Griller les 80 g de noisettes 5 minutes à sec dans une poêle, puis les mixer longuement en pâte.
     Fouetter les 100 g de beurre restant bien mou avec la pâte de noisette, puis incorporer la crème refroidie petit à petit : elle devient légère et mousseuse.
     Couper la couronne en deux dans l'épaisseur, garnir généreusement de crème et refermer. Réfrigérer 1 heure.`,
  ),
  recipe(
    'Tarte bourdaloue aux poires',
    '🍐 dessert 60 moyen 2 four 8',
    'Pâte sablée 1, Poire 4, Poudre d\'amande 100, Beurre 100, Sucre 100, Œuf 2, Amandes effilées 20',
    `Préchauffer le four à 180 °C.
     Dérouler la pâte sablée dans un moule à tarte avec son papier et la piquer à la fourchette.
     Crème d'amande : mélanger les 100 g de beurre mou et les 100 g de sucre jusqu'à une crème, puis ajouter les 100 g de poudre d'amande et les 2 œufs. Mélanger jusqu'à ce que ce soit lisse.
     L'étaler sur la pâte.
     Éplucher les 4 poires, les couper en deux et retirer le cœur. Trancher chaque demi-poire en fines lamelles en gardant la forme, puis l'aplatir légèrement en éventail.
     Disposer les demi-poires en rosace sur la crème, pointe vers le centre.
     Parsemer des 20 g d'amandes effilées.
     Cuire 40 minutes : la crème d'amande doit gonfler autour des poires et dorer. Servir tiède ou froide.`,
  ),
  recipe(
    'Tarte normande aux pommes',
    '🍏 dessert 55 facile 1 four 8',
    'Pâte brisée 1, Pomme 4, Œuf 2, Crème fraîche 150, Sucre 80, Sucre vanillé 1, Cannelle',
    `Préchauffer le four à 180 °C.
     Dérouler la pâte brisée dans un moule à tarte avec son papier et la piquer à la fourchette.
     Éplucher les 4 pommes, les couper en 8 quartiers et retirer le cœur.
     Les disposer en rosace serrée sur la pâte.
     Cuire 15 minutes : les pommes commencent à s'attendrir.
     Pendant ce temps, battre les 2 œufs avec les 150 g de crème fraîche, les 80 g de sucre et le sachet de sucre vanillé.
     Verser sur les pommes et saupoudrer de cannelle.
     Poursuivre 25 minutes : la crème doit être prise et dorée. Servir tiède.`,
  ),
  recipe(
    'Fraisier simplifié',
    '🍓 dessert 90 difficile 3 four,casserole 8',
    'Œuf 7, Sucre 200, Farine 100, Lait 400, Maïzena 40, Beurre 150, Fraise 600, Extrait de vanille, Sucre glace 20',
    `Préchauffer le four à 180 °C. Beurrer et fariner un moule de 22 cm.
     Génoise : dans un saladier posé sur une casserole d'eau frémissante, fouetter 4 œufs avec 100 g de sucre au batteur 8 minutes : le mélange doit tripler de volume et devenir tiède. Hors du feu, fouetter encore 3 minutes jusqu'à ce qu'il refroidisse.
     Incorporer les 100 g de farine en pluie, délicatement à la spatule, sans faire retomber la mousse. Verser dans le moule et cuire 25 minutes. Démouler et laisser refroidir.
     Crème : chauffer les 400 ml de lait avec 1 c. à c. de vanille. Fouetter les 3 jaunes des œufs restants avec 80 g de sucre et les 40 g de maïzena, verser le lait chaud, remettre sur le feu et fouetter jusqu'à épaississement. Filmer au contact et laisser refroidir complètement.
     Fouetter les 150 g de beurre bien mou, puis ajouter la crème froide petit à petit en fouettant : elle devient lisse et ferme.
     Sirop : dissoudre les 20 g de sucre restants dans 5 cl d'eau chaude.
     Couper la génoise en deux disques. Poser le premier dans un cercle (ou le moule chemisé de film), l'imbiber de sirop au pinceau.
     Laver et équeuter les 600 g de fraises. Couper les plus belles en deux et les plaquer contre la paroi, face coupée vers l'extérieur. Couvrir de crème, de fraises entières, puis du reste de crème, et poser le second disque imbibé. Réfrigérer au moins 4 heures et saupoudrer de 20 g de sucre glace.`,
  ),
  recipe(
    'Éclairs au chocolat',
    '🍫 dessert 75 difficile 2 four,casserole 8',
    'Farine 75, Beurre 60, Œuf 5, Sucre 80, Lait 400, Maïzena 30, Chocolat noir 120, Crème liquide 50, Sel',
    `Préchauffer le four à 180 °C. Couvrir une plaque de papier cuisson.
     Pâte à choux : porter à ébullition 12 cl d'eau avec les 60 g de beurre et une pincée de sel. Hors du feu, verser les 75 g de farine d'un coup, mélanger, puis dessécher 1 minute sur le feu. Laisser tiédir et incorporer 3 œufs un à un : la pâte doit être lisse et brillante.
     Pocher des boudins de 12 cm à la poche à douille (environ 8), espacés de 5 cm.
     Cuire 30 minutes sans ouvrir le four : ils doivent être bien dorés. Laisser refroidir.
     Crème pâtissière : chauffer les 400 ml de lait. Fouetter les 2 derniers œufs avec les 80 g de sucre et les 30 g de maïzena, verser le lait chaud, remettre sur le feu et fouetter jusqu'à épaississement. Hors du feu, ajouter 60 g de chocolat en morceaux et mélanger. Filmer et refroidir.
     Percer 2 petits trous sous chaque éclair et les garnir de crème à la poche à douille, jusqu'à ce qu'ils soient lourds.
     Glaçage : faire fondre les 60 g de chocolat restants avec les 50 ml de crème liquide.
     Tremper le dessus de chaque éclair dans le glaçage, lisser au doigt et laisser figer au frais 30 minutes.`,
  ),
  recipe(
    'Mille-feuille express',
    '🥮 dessert 50 moyen 2 four,casserole 6',
    'Pâte feuilletée 1, Lait 500, Œuf 3, Sucre 100, Maïzena 45, Extrait de vanille, Sucre glace 60',
    `Préchauffer le four à 190 °C.
     Dérouler la pâte feuilletée sur une plaque couverte de papier cuisson, la piquer partout à la fourchette, la couvrir d'une autre feuille de papier et d'une seconde plaque : elle cuira plate.
     Cuire 20 minutes, retirer la plaque du dessus et cuire encore 5 minutes : elle doit être bien dorée. Laisser refroidir.
     Crème pâtissière ferme : chauffer les 500 ml de lait avec 1 c. à c. de vanille. Fouetter les 3 œufs avec les 100 g de sucre et les 45 g de maïzena, verser le lait chaud, remettre sur le feu et fouetter 3 minutes jusqu'à ce qu'elle soit très épaisse. Filmer au contact et réfrigérer jusqu'à ce qu'elle soit bien froide.
     Couper la pâte en 3 bandes égales dans la longueur avec un couteau-scie.
     Étaler la moitié de la crème sur la première bande, poser la deuxième, étaler le reste de crème et finir par la troisième bande, face lisse vers le haut.
     Saupoudrer généreusement des 60 g de sucre glace.
     Réfrigérer 1 heure, puis trancher au couteau-scie en appuyant doucement.`,
  ),
  recipe(
    'Gâteau breton au beurre',
    '🧈 dessert 60 moyen 1 four 8',
    'Farine 250, Beurre 200, Sucre 200, Œuf 4, Sel',
    `Préchauffer le four à 180 °C. Beurrer un moule de 22 cm.
     Sortir les 200 g de beurre à l'avance pour qu'il soit très mou.
     Mélanger le beurre et les 200 g de sucre à la spatule jusqu'à une crème.
     Ajouter 3 œufs et le jaune du quatrième (garder le blanc), un à un.
     Incorporer les 250 g de farine et une pincée de sel : la pâte est épaisse et collante.
     L'étaler dans le moule avec une spatule mouillée.
     Badigeonner le dessus du blanc battu et tracer des croisillons à la fourchette.
     Cuire 40 minutes : le dessus doit être bien doré et l'intérieur encore dense et fondant. Laisser refroidir avant de démouler.`,
  ),
  recipe(
    'Moelleux aux noisettes',
    '🌰 dessert 40 facile 2 four 6',
    'Noisettes 100, Beurre 100, Sucre 100, Œuf 3, Farine 50',
    `Préchauffer le four à 180 °C. Beurrer un moule de 20 cm.
     Étaler les 100 g de noisettes sur une plaque et les griller 8 minutes au four : elles doivent embaumer. Les frotter dans un torchon pour retirer une partie de la peau, puis les mixer en poudre.
     Faire fondre les 100 g de beurre.
     Dans un saladier, fouetter les 3 œufs avec les 100 g de sucre, puis ajouter le beurre fondu, la poudre de noisette et les 50 g de farine.
     Verser dans le moule.
     Cuire 25 minutes : le gâteau doit être doré et la lame ressortir presque sèche.
     Laisser tiédir avant de démouler.`,
  ),
  recipe(
    'Cannelés bordelais',
    '🍮 dessert 75 moyen 1 four,casserole 6',
    'Lait 500, Beurre 50, Farine 100, Sucre 200, Œuf 3, Extrait de vanille',
    `La veille : chauffer les 500 ml de lait avec les 50 g de beurre et 1 c. à c. de vanille jusqu'à ce que le beurre fonde.
     Dans un saladier, mélanger les 100 g de farine et les 200 g de sucre, puis ajouter les 3 œufs battus.
     Verser le lait chaud en filet en mélangeant doucement : la pâte doit être liquide comme une pâte à crêpes. Ne pas fouetter fort, ça ferait gonfler les cannelés.
     Couvrir et réfrigérer au moins 12 heures : ce repos est indispensable.
     Le jour même, préchauffer le four à 250 °C. Beurrer très soigneusement les moules à cannelés.
     Mélanger la pâte et remplir les moules aux trois quarts.
     Cuire 10 minutes à 250 °C, puis baisser à 180 °C et cuire encore 50 minutes : la croûte doit être brun foncé.
     Démouler tiède : croûte caramélisée, cœur moelleux.`,
  ),

  // ---------------------------------------------------------------- chocolat
  recipe(
    'Fondant chocolat-caramel au beurre salé',
    '🍫 dessert 40 moyen 2 four,casserole 8',
    'Chocolat noir 200, Beurre 160, Sucre 180, Œuf 4, Farine 50, Crème liquide 100, Sel',
    `Préchauffer le four à 180 °C. Beurrer un moule de 22 cm.
     Caramel : dans une petite casserole, chauffer 80 g de sucre à feu moyen sans remuer, en secouant la casserole, jusqu'à ce qu'il soit ambré.
     Hors du feu, ajouter les 100 ml de crème chaude en fouettant (attention aux projections), puis 20 g de beurre et une pincée de sel. Laisser tiédir.
     Faire fondre les 200 g de chocolat avec les 140 g de beurre restants au bain-marie ou au micro-ondes.
     Ajouter les 100 g de sucre restants, puis les 4 œufs un à un, les 50 g de farine et la moitié du caramel.
     Verser dans le moule.
     Cuire 22 minutes : le centre doit rester tremblotant.
     Laisser tiédir, démouler et napper du reste de caramel.`,
  ),
  recipe(
    'Truffes au chocolat',
    '🍫 dessert 30 facile 2 casserole 6',
    'Chocolat noir 200, Crème liquide 100, Beurre 30, Cacao en poudre 30',
    `Hacher finement les 200 g de chocolat et le mettre dans un saladier.
     Dans une petite casserole, porter les 100 ml de crème à ébullition.
     La verser sur le chocolat, attendre 1 minute, puis mélanger du centre vers l'extérieur jusqu'à une ganache lisse.
     Ajouter les 30 g de beurre en morceaux et mélanger jusqu'à ce qu'il fonde.
     Couvrir et réfrigérer 2 heures : la ganache doit être ferme mais encore malléable.
     Prélever des petites portions à la cuillère et les rouler rapidement entre les paumes en boules de 2 cm (les mains froides aident).
     Les rouler aussitôt dans les 30 g de cacao.
     Les garder au frais dans une boîte, et les sortir 10 minutes avant de servir.`,
  ),
  recipe(
    'Mousse au chocolat blanc & framboises',
    '🍫 dessert 25 facile 2 casserole 4',
    'Chocolat blanc 150, Crème liquide 250, Framboise 150',
    `Hacher les 150 g de chocolat blanc. Chauffer 50 ml de crème dans une petite casserole jusqu'à frémissement, la verser sur le chocolat et mélanger jusqu'à ce qu'il fonde. Laisser tiédir à température ambiante.
     Fouetter les 200 ml de crème restants, bien froids, au batteur jusqu'à une chantilly ferme.
     Incorporer la chantilly au chocolat blanc tiède en trois fois, délicatement à la spatule.
     Répartir une couche de framboises au fond de 4 verres, puis de la mousse, puis le reste des framboises et de la mousse (150 g de framboises au total).
     Réfrigérer au moins 3 heures : la mousse se raffermit.`,
  ),
  recipe(
    'Cookies géants au chocolat à l\'airfryer',
    '🍪 dessert 20 facile 1 airfryer 4',
    'Beurre 60, Sucre roux 60, Œuf 1, Farine 120, Levure chimique 0.5, Pépites de chocolat 80',
    `Sortir les 60 g de beurre à l'avance pour qu'il soit mou.
     Mélanger le beurre et les 60 g de sucre roux à la spatule jusqu'à une crème, puis ajouter l'œuf.
     Incorporer les 120 g de farine et la demi-cuillère de levure, puis les 80 g de pépites de chocolat.
     Découper un disque de papier cuisson à la taille du panier de l'airfryer.
     Former 4 grosses boules et les poser sur le papier en les aplatissant légèrement, espacées (en deux fournées si besoin).
     Cuire 9 minutes à 160 °C : les bords doivent être dorés et le centre encore mou.
     Laisser refroidir 10 minutes dans le panier : ils durcissent en refroidissant.`,
  ),
  recipe(
    'Gâteau au chocolat sans farine',
    '🍫 dessert 45 facile 2 four 8',
    'Chocolat noir 250, Beurre 150, Sucre 120, Œuf 5, Poudre d\'amande 50',
    `Préchauffer le four à 170 °C. Beurrer un moule de 22 cm et le tapisser de papier cuisson.
     Faire fondre les 250 g de chocolat avec les 150 g de beurre au bain-marie ou au micro-ondes.
     Séparer les blancs des jaunes des 5 œufs.
     Ajouter au chocolat les 120 g de sucre, puis les jaunes un à un, puis les 50 g de poudre d'amande.
     Monter les blancs en neige ferme.
     Incorporer un tiers des blancs vivement pour détendre le chocolat, puis le reste délicatement à la spatule.
     Verser dans le moule et cuire 30 minutes : le dessus doit être craquelé et le centre encore souple.
     Laisser refroidir complètement : il se tient en refroidissant, avec une texture fondante.`,
  ),
  recipe(
    'Cheesecake au chocolat',
    '🍫 dessert 75 moyen 2 four 8',
    'Spéculoos 200, Beurre 60, Fromage frais 500, Chocolat noir 150, Sucre 100, Œuf 3, Crème liquide 100',
    `Préchauffer le four à 160 °C. Tapisser le fond d'un moule à charnière de 22 cm de papier cuisson.
     Mixer les 200 g de spéculoos, les mélanger avec les 60 g de beurre fondu et tasser au fond du moule avec le dos d'une cuillère.
     Faire fondre les 150 g de chocolat au bain-marie ou au micro-ondes et le laisser tiédir.
     Fouetter les 500 g de fromage frais avec les 100 g de sucre jusqu'à ce que ce soit lisse.
     Ajouter les 3 œufs un à un, puis les 100 ml de crème et le chocolat tiède, en fouettant doucement (trop d'air le ferait fendre).
     Verser sur le biscuit et cuire 50 minutes : les bords doivent être pris et le centre encore tremblotant.
     Éteindre le four et laisser refroidir dedans, porte entrouverte, 1 heure.
     Réfrigérer une nuit avant de démouler.`,
  ),
  recipe(
    'Rochers noisettes & chocolat',
    '🌰 dessert 25 facile 2 casserole 6',
    'Chocolat noir 150, Noisettes 120, Amandes effilées 30',
    `Dans une casserole à sec (ou une poêle), torréfier les 120 g de noisettes et les 30 g d'amandes effilées 5 minutes à feu moyen en remuant : elles doivent dorer et embaumer.
     Concasser grossièrement les noisettes au couteau.
     Faire fondre les 150 g de chocolat au bain-marie ou au micro-ondes, en remuant jusqu'à ce qu'il soit lisse.
     Ajouter les noisettes et les amandes et mélanger pour bien les enrober.
     Déposer des petits tas à la cuillère sur une plaque couverte de papier cuisson.
     Laisser durcir 1 heure au frais.
     Les garder dans une boîte au frais.`,
  ),

  // ---------------------------------------------------------------- express
  recipe(
    'Yaourt glacé aux fruits rouges',
    '🍓 dessert 10 facile 1 sans-cuisson 4',
    'Fruits rouges surgelés 300, Yaourt grec 300, Miel 40',
    `Sortir les 300 g de fruits rouges du congélateur 5 minutes avant : ils doivent rester durs, mais pouvoir se mixer.
     Les mettre dans le bol du mixeur avec les 300 g de yaourt grec et les 40 g de miel.
     Mixer par à-coups, en raclant les parois avec une spatule entre chaque, jusqu'à obtenir une texture lisse et épaisse, comme une glace à l'italienne.
     Servir aussitôt.
     Pour une texture plus ferme, mettre 30 minutes au congélateur avant de servir.`,
  ),
  recipe(
    'Banana split maison',
    '🍌 dessert 10 facile 1 casserole 2',
    'Banane 2, Glace 300, Chocolat noir 60, Crème liquide 80, Amandes effilées 20',
    `Faire fondre les 60 g de chocolat avec 30 g de crème dans une petite casserole à feu doux, en remuant jusqu'à ce que ce soit lisse.
     Fouetter les 50 g de crème restants, bien froids, en chantilly ferme.
     Griller les 20 g d'amandes effilées 2 minutes à sec dans une poêle.
     Éplucher les 2 bananes et les couper en deux dans la longueur.
     Dans deux coupes allongées, poser les deux moitiés de banane de chaque côté.
     Ajouter 3 boules de glace au centre (300 g au total).
     Napper de sauce chocolat, ajouter la chantilly et parsemer d'amandes.`,
  ),
  recipe(
    'Verrines spéculoos, pommes & mascarpone',
    '🍏 dessert 20 facile 1 poele 4',
    'Pomme 3, Beurre 15, Sucre roux 30, Cannelle, Mascarpone 200, Crème liquide 100, Spéculoos 80',
    `Éplucher les 3 pommes, retirer le cœur et les couper en petits dés d'1 cm.
     Faire fondre les 15 g de beurre dans une poêle à feu moyen, ajouter les pommes, les 30 g de sucre roux et une pincée de cannelle.
     Cuire 8 minutes en remuant : les pommes doivent être caramélisées et fondantes mais garder leur forme. Laisser refroidir.
     Fouetter les 200 g de mascarpone avec les 100 ml de crème bien froide jusqu'à une crème ferme.
     Émietter les 80 g de spéculoos à la main.
     Dans 4 verres, alterner spéculoos, pommes et crème, deux fois.
     Finir par quelques miettes de spéculoos et réfrigérer au moins 30 minutes.`,
  ),
  recipe(
    'Crêpes Suzette',
    '🍊 dessert 30 moyen 2 poele 4',
    'Farine 125, Œuf 2, Lait 250, Beurre 80, Sucre 80, Orange 3',
    `Pâte : mélanger les 125 g de farine, creuser un puits, ajouter les 2 œufs, puis les 250 ml de lait petit à petit en fouettant. Faire fondre 20 g de beurre et l'incorporer. Laisser reposer 15 minutes.
     Cuire 8 crêpes fines dans une poêle légèrement beurrée, 1 minute d'un côté et 30 secondes de l'autre. Les empiler.
     Laver les oranges, râper le zeste d'une orange et presser le jus des 3.
     Sauce : dans la poêle, faire fondre les 60 g de beurre restants avec les 80 g de sucre à feu moyen, jusqu'à ce que le mélange soit doré.
     Ajouter le jus et le zeste d'orange (attention aux projections) et laisser réduire 4 minutes : la sauce doit devenir sirupeuse.
     Plier chaque crêpe en quatre et la poser dans la sauce.
     Les arroser de sauce 1 minute pour les réchauffer et les imbiber, puis servir aussitôt.`,
  ),
  recipe(
    'Pain de mie caramélisé au sucre & fraises',
    '🧇 dessert 20 facile 1 poele 2',
    'Pain de mie 4, Beurre 30, Sucre 30, Cannelle, Fraise 150',
    `Laver les 150 g de fraises, les équeuter et les couper en deux.
     Beurrer une face de chaque tranche de pain de mie (30 g de beurre au total).
     Mélanger les 30 g de sucre avec une pincée de cannelle et en saupoudrer la face beurrée.
     Chauffer une poêle à feu moyen, sans matière grasse.
     Y poser les tranches côté sucré contre la poêle et cuire 2 à 3 minutes : le sucre doit fondre et caraméliser. Surveiller, il brûle vite.
     Retourner 1 minute pour dorer l'autre face.
     Servir aussitôt avec les fraises, côté caramélisé vers le haut.`,
  ),
  recipe(
    'Salade de fruits exotiques au citron vert',
    '🥭 dessert 15 facile 1 sans-cuisson 4',
    'Mangue 1, Ananas 0.5, Kiwi 2, Banane 1, Citron vert 1, Menthe 1, Sucre 15',
    `Éplucher la mangue au couteau et couper la chair en dés d'1,5 cm autour du noyau.
     Retirer l'écorce du demi-ananas, enlever le cœur dur et le couper en dés.
     Éplucher les 2 kiwis et la banane et les couper en rondelles.
     Laver le citron vert, râper son zeste et presser son jus. Les mélanger avec les 15 g de sucre jusqu'à ce qu'il fonde.
     Arroser les fruits de ce mélange et parsemer de menthe ciselée.
     Réserver au frais 30 minutes avant de servir.`,
  ),

  // ---------------------------------------------------------------- fruits de saison
  recipe(
    'Tarte aux abricots & amandes',
    '🍑 dessert 50 facile 2 four 8',
    'Pâte sablée 1, Abricot 12, Poudre d\'amande 80, Beurre 60, Sucre 80, Œuf 1',
    `Préchauffer le four à 180 °C.
     Dérouler la pâte sablée dans un moule à tarte avec son papier et la piquer à la fourchette.
     Crème d'amande : mélanger les 60 g de beurre mou et les 80 g de sucre, puis ajouter les 80 g de poudre d'amande et l'œuf.
     L'étaler sur la pâte.
     Laver les 12 abricots, les couper en deux et retirer le noyau.
     Les disposer serrés sur la crème, face bombée vers le bas : leur jus reste dans le creux et caramélise.
     Cuire 35 minutes : la crème doit gonfler entre les fruits et dorer.
     Servir tiède ou froide.`,
  ),
  recipe(
    'Clafoutis aux framboises',
    '🍓 dessert 40 facile 2 four 6',
    'Framboise 300, Œuf 3, Sucre 80, Farine 60, Lait 250, Crème liquide 100, Beurre 10',
    `Préchauffer le four à 180 °C. Beurrer un plat à gratin avec les 10 g de beurre.
     Répartir les 300 g de framboises dans le plat.
     Dans un saladier, fouetter les 3 œufs avec les 80 g de sucre jusqu'à ce que le mélange blanchisse.
     Ajouter les 60 g de farine et fouetter jusqu'à ce que ce soit lisse.
     Verser les 250 ml de lait et les 100 ml de crème petit à petit en fouettant.
     Verser la pâte sur les framboises.
     Cuire 30 minutes : le clafoutis doit être gonflé, doré et pris au centre.
     Servir tiède.`,
  ),
  recipe(
    'Crumble rhubarbe-fraise',
    '🌿 dessert 45 facile 1 four 4',
    'Rhubarbe 400, Fraise 200, Sucre 60, Farine 100, Beurre 80, Sucre roux 70',
    `Préchauffer le four à 180 °C.
     Éplucher les tiges de rhubarbe (tirer les fils avec un couteau) et les couper en tronçons de 2 cm.
     Laver et équeuter les 200 g de fraises, et les couper en deux.
     Dans un plat à gratin, mélanger la rhubarbe, les fraises et les 60 g de sucre : la rhubarbe est très acide.
     Couper les 80 g de beurre bien froid en dés. Mélanger les 100 g de farine et les 70 g de sucre roux, ajouter le beurre et sabler du bout des doigts jusqu'à obtenir de grosses miettes.
     Répartir sur les fruits sans tasser.
     Cuire 35 minutes : le dessus doit être doré et le jus bouillonner sur les bords. Servir tiède.`,
  ),
  recipe(
    'Pêches rôties au romarin & miel',
    '🍑 dessert 20 facile 1 four,airfryer 4',
    'Pêche 4, Miel 30, Romarin, Beurre 15, Yaourt grec 150',
    `Préchauffer le four à 200 °C (ou l'airfryer).
     Laver les 4 pêches, les couper en deux et retirer le noyau.
     Les poser dans un plat, face coupée vers le haut.
     Arroser des 30 g de miel, poser une petite noisette de beurre dans chaque creux (15 g au total) et quelques aiguilles de romarin.
     Rôtir 15 minutes au four (10 minutes à l'airfryer) : les pêches doivent être tendres et caramélisées sur les bords.
     Servir tièdes avec les 150 g de yaourt grec, arrosées du jus du plat.`,
  ),
  recipe(
    'Gratin de fruits rouges au sabayon',
    '🍓 dessert 20 moyen 2 casserole,four 4',
    'Fruits rouges surgelés 400, Œuf 4, Sucre 60, Jus de fruits 60',
    `Faire décongeler les 400 g de fruits rouges dans une passoire (pour qu'ils perdent leur jus), puis les répartir dans 4 plats individuels allant au four.
     Allumer le gril du four.
     Séparer les œufs et garder les 4 jaunes.
     Dans un saladier posé sur une casserole d'eau frémissante (sans que le fond touche l'eau), fouetter les jaunes avec les 60 g de sucre et les 60 ml de jus de fruits.
     Fouetter sans arrêt 6 à 8 minutes : le sabayon doit tripler de volume, devenir mousseux et épais, et former un ruban quand on soulève le fouet.
     Napper les fruits de sabayon.
     Passer 2 minutes sous le gril très chaud, en surveillant : le dessus doit dorer légèrement.
     Servir aussitôt.`,
  ),
  recipe(
    'Poires au vin rouge & cannelle',
    '🍷 dessert 40 facile 1 casserole 4',
    'Poire 4, Vin rouge 500, Sucre 100, Cannelle, Badiane, Orange 1',
    `Laver l'orange et prélever le zeste en larges rubans à l'économe.
     Dans une casserole juste assez grande pour les 4 poires, mettre les 500 ml de vin rouge, les 100 g de sucre, un bâton (ou une pincée) de cannelle, une étoile de badiane et le zeste.
     Porter à frémissement en remuant jusqu'à ce que le sucre fonde.
     Éplucher les poires en gardant la queue, et couper une fine tranche à la base pour qu'elles tiennent debout.
     Les plonger dans le vin et les pocher 25 minutes à petits frémissements, en les retournant de temps en temps pour qu'elles se colorent uniformément.
     Sortir les poires et faire réduire le sirop 10 minutes à feu vif : il doit devenir sirupeux.
     Remettre les poires dans le sirop et laisser refroidir.
     Servir froides ou tièdes, nappées de sirop.`,
  ),
  recipe(
    'Tarte aux myrtilles',
    '🫐 dessert 50 facile 2 four 8',
    'Pâte sablée 1, Myrtille 400, Œuf 2, Crème fraîche 100, Sucre 70, Poudre d\'amande 40',
    `Préchauffer le four à 180 °C.
     Dérouler la pâte sablée dans un moule à tarte avec son papier et la piquer à la fourchette.
     Saupoudrer le fond des 40 g de poudre d'amande : elle absorbe le jus des myrtilles et évite que la pâte détrempe.
     Répartir les 400 g de myrtilles.
     Battre les 2 œufs avec les 100 g de crème fraîche et les 70 g de sucre.
     Verser sur les myrtilles.
     Cuire 35 minutes : la crème doit être prise et la pâte dorée.
     Laisser tiédir avant de démouler.`,
  ),
  recipe(
    'Pommes caramélisées & glace vanille',
    '🍎 dessert 15 facile 1 poele 4',
    'Pomme 4, Beurre 30, Sucre roux 50, Cannelle, Glace 400',
    `Éplucher les 4 pommes, les couper en 8 quartiers et retirer le cœur.
     Faire fondre les 30 g de beurre dans une grande poêle à feu moyen.
     Ajouter les pommes et les 50 g de sucre roux.
     Cuire 10 minutes en les retournant délicatement : elles doivent être caramélisées et tendres, sans se défaire.
     Ajouter une pincée de cannelle en fin de cuisson.
     Servir aussitôt, chaudes, avec une boule de glace (400 g au total) : le contraste chaud-froid fait tout.`,
  ),

  // ---------------------------------------------------------------- airfryer
  recipe(
    'Churros à l\'airfryer',
    '🥨 dessert 30 moyen 1 airfryer,casserole 4',
    'Farine 125, Beurre 40, Sucre 60, Œuf 1, Cannelle, Chocolat noir 80, Crème liquide 50, Sel',
    `Dans une casserole, porter à ébullition 25 cl d'eau avec 30 g de beurre et une pincée de sel.
     Hors du feu, verser les 125 g de farine d'un coup et mélanger vivement. Remettre sur feu moyen 1 minute en remuant pour dessécher la pâte.
     Laisser tiédir 2 minutes et incorporer l'œuf : la pâte doit être épaisse et lisse.
     La mettre dans une poche à douille cannelée et pocher des boudins de 10 cm sur du papier cuisson découpé à la taille du panier.
     Les badigeonner du reste de beurre fondu (10 g) et les cuire 10 minutes à 190 °C : ils doivent être dorés.
     Mélanger les 60 g de sucre avec 1 c. à c. de cannelle et y rouler les churros encore chauds.
     Sauce : chauffer les 50 ml de crème, la verser sur les 80 g de chocolat en morceaux et mélanger jusqu'à ce que ce soit lisse. Servir les churros avec la sauce pour les tremper.`,
  ),
  recipe(
    'Crumble individuel aux pommes à l\'airfryer',
    '🍏 dessert 20 facile 1 airfryer 2',
    'Pomme 2, Farine 40, Beurre 30, Sucre roux 30, Cannelle',
    `Éplucher les 2 pommes, retirer le cœur et les couper en dés d'1,5 cm.
     Les répartir dans 2 ramequins allant à l'airfryer et saupoudrer d'une pincée de cannelle.
     Couper les 30 g de beurre froid en petits dés. Mélanger les 40 g de farine et les 30 g de sucre roux, ajouter le beurre et sabler du bout des doigts jusqu'à obtenir des miettes.
     Répartir sur les pommes sans tasser.
     Cuire 14 minutes à 170 °C : le dessus doit être doré et croustillant.
     Laisser tiédir 5 minutes avant de servir.`,
  ),
  recipe(
    'Brioche perdue à l\'airfryer',
    '🍞 dessert 15 facile 1 airfryer 2',
    'Pain de mie 4, Œuf 2, Lait 120, Sucre 20, Cannelle, Fruits rouges surgelés 100',
    `Faire décongeler les 100 g de fruits rouges dans un bol.
     Dans une assiette creuse, battre les 2 œufs avec les 120 ml de lait, les 20 g de sucre et une pincée de cannelle.
     Tremper chaque tranche de pain 5 secondes de chaque côté : elle doit être imbibée sans se défaire.
     Découper un papier cuisson à la taille du panier de l'airfryer et y poser les tranches.
     Cuire 8 minutes à 180 °C en retournant à mi-cuisson : elles doivent être dorées et gonflées.
     Servir aussitôt avec les fruits rouges et leur jus.`,
  ),
  recipe(
    'Mug cake au chocolat à l\'airfryer',
    '🍫 dessert 15 facile 1 airfryer 2',
    'Chocolat noir 50, Beurre 30, Sucre 30, Œuf 1, Farine 25',
    `Faire fondre les 50 g de chocolat avec les 30 g de beurre au micro-ondes, 40 secondes, en remuant à mi-temps.
     Ajouter les 30 g de sucre et mélanger, puis l'œuf, puis les 25 g de farine.
     Mélanger juste ce qu'il faut pour qu'il n'y ait plus de farine sèche.
     Répartir dans 2 ramequins beurrés allant à l'airfryer.
     Cuire 8 minutes à 170 °C : le dessus doit être pris et le centre encore légèrement fondant.
     Servir tiède dans le ramequin.`,
  ),
]
