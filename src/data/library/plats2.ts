import { recipe } from './dsl'

/**
 * Lot 2 : airfryer, « juste une poêle », cuisines du monde, mijotés et plats de saison.
 * Proportions et cuissons des classiques, formulations à nous.
 */
export const PLATS_2 = [
  // ---------------------------------------------------------------- airfryer
  recipe(
    'Butternut rôtie au miel & à l\'ail, chèvre & lardons',
    '🎃 plat viande 45 facile 1 airfryer 2',
    'Courge butternut 1, Miel 40, Ail 1, Huile d\'olive 45, Graines de sésame 10, Lardons fumés 75, Bûche de chèvre 100, Sel',
    `Couper les deux extrémités de la butternut, l'éplucher à l'économe, la couper en deux dans la longueur et retirer les graines à la cuillère. La rincer rapidement.
     Couper la chair en cubes d'environ 1 cm (il en faut 650 g).
     Dans un saladier, mélanger 2 c. à s. de miel (40 g), 3 c. à s. d'huile d'olive et une pincée de sel, et y enrober les cubes.
     Éplucher la gousse d'ail, la râper finement et l'ajouter avec les 10 g de graines de sésame. Mélanger à nouveau.
     Cuire 20 à 25 minutes à 180 °C à l'airfryer (mode frites).
     À mi-cuisson, mélanger les cubes et ajouter les 75 g de lardons.
     En fin de cuisson, les cubes doivent être tendres et caramélisés. Émietter la demi-bûche de chèvre (100 g) par-dessus et laisser 2 minutes dans la cuve éteinte pour qu'il fonde légèrement.`,
  ),
  recipe(
    'Ailes de poulet barbecue & coleslaw',
    '🍗 plat volaille 35 facile 1 airfryer 2',
    'Pilon de poulet 8, Sauce barbecue 80, Paprika, Chou vert 0.25, Carotte 1, Mayonnaise, Vinaigre de cidre, Sucre, Sel',
    `Saupoudrer les 8 pilons de 1 c. à c. de paprika et de sel, et les frotter pour bien répartir.
     Les cuire 22 minutes à 200 °C à l'airfryer en les retournant à mi-cuisson : la peau doit être dorée.
     Pendant ce temps, préparer le coleslaw : couper le quart de chou en lanières très fines (2 mm) au couteau. Éplucher la carotte et la râper.
     Mélanger 3 c. à s. de mayonnaise avec 1 c. à c. de vinaigre de cidre, une pincée de sucre et une pincée de sel, et y enrober le chou et la carotte. Réserver au frais : il s'attendrit en attendant.
     Badigeonner les pilons de 80 g de sauce barbecue au pinceau ou à la cuillère.
     Poursuivre 4 minutes à 200 °C : la sauce doit caraméliser et laquer la peau.
     Servir les pilons avec le coleslaw bien frais.`,
  ),
  recipe(
    'Saucisses & pommes de terre grenaille à l\'airfryer',
    '🌭 plat viande 30 facile 1 airfryer 2',
    'Saucisse 4, Pomme de terre 500, Oignon rouge 1, Romarin, Moutarde, Huile d\'olive, Sel',
    `Laver les 500 g de pommes de terre et les couper en deux, sans les éplucher.
     Éplucher l'oignon rouge et le couper en 8 quartiers.
     Dans un saladier, enrober pommes de terre et oignon d'1 c. à s. d'huile d'olive, d'une c. à c. de romarin et de sel.
     Cuire 15 minutes à 200 °C à l'airfryer.
     Piquer les 4 saucisses à la fourchette pour qu'elles n'éclatent pas.
     Les poser sur les pommes de terre et poursuivre 12 minutes en secouant à mi-cuisson : les saucisses doivent être dorées et les pommes de terre tendres.
     Servir avec de la moutarde.`,
  ),
  recipe(
    'Courgettes panées à l\'airfryer & sauce au yaourt',
    '🥒 plat vege 25 facile 1 airfryer 2',
    'Courgette 2, Œuf 1, Chapelure 60, Parmesan 30, Yaourt grec 120, Ail 1, Menthe 1, Citron 0.5, Huile d\'olive, Sel',
    `Couper les bouts des 2 courgettes, puis les tailler en bâtonnets de 8 cm sur 1,5 cm. Les saler et les laisser dégorger 10 minutes sur de l'essuie-tout, puis les éponger.
     Battre l'œuf dans une assiette creuse. Dans une autre, mélanger 60 g de chapelure et 30 g de parmesan râpé.
     Passer chaque bâtonnet dans l'œuf, puis dans la chapelure en appuyant.
     Les déposer dans le panier sans qu'ils se chevauchent, les vaporiser d'un peu d'huile d'olive et les cuire 12 minutes à 200 °C en les retournant à mi-cuisson : ils doivent être dorés et croustillants.
     Sauce : éplucher la gousse d'ail et la râper très finement. Ciseler la menthe. Mélanger avec les 120 g de yaourt grec, le jus du demi-citron et une pincée de sel.
     Servir les courgettes bien chaudes avec la sauce pour les tremper.`,
  ),
  recipe(
    'Aubergines rôties à l\'airfryer, feta & menthe',
    '🍆 plat vege 30 facile 1 airfryer 2',
    'Aubergine 2, Feta 100, Menthe 1, Miel 15, Citron 0.5, Pain pita 2, Cumin, Huile d\'olive, Sel',
    `Couper les 2 aubergines en cubes de 3 cm.
     Les enrober généreusement de 3 c. à s. d'huile d'olive, 1 c. à c. de cumin et du sel : l'aubergine boit beaucoup d'huile, c'est ce qui la rend fondante.
     Cuire 18 minutes à 200 °C à l'airfryer en secouant deux fois : les cubes doivent être dorés dehors et fondants dedans.
     Les verser dans un plat, arroser de 15 g de miel et du jus du demi-citron, et mélanger délicatement.
     Émietter les 100 g de feta par-dessus et parsemer de feuilles de menthe ciselées.
     Réchauffer les 2 pitas 1 minute à l'airfryer et servir à côté.`,
  ),
  recipe(
    'Cordon bleu maison à l\'airfryer',
    '🧀 plat volaille 30 facile 1 airfryer,casserole 2',
    'Escalope de dinde 2, Jambon blanc 2, Comté 60, Œuf 1, Farine 30, Chapelure 60, Haricots verts surgelés 300, Beurre 10, Sel',
    `Poser les 2 escalopes de dinde entre deux feuilles de papier cuisson et les aplatir avec le fond d'une casserole jusqu'à 5 mm d'épaisseur.
     Couper les 60 g de comté en fines lamelles.
     Sur une moitié de chaque escalope, poser une tranche de jambon pliée et la moitié du comté, en laissant 1 cm de bord. Refermer l'escalope en portefeuille et presser les bords pour les souder.
     Préparer trois assiettes : 30 g de farine, l'œuf battu avec une pincée de sel, 60 g de chapelure.
     Passer chaque cordon bleu dans la farine, l'œuf puis la chapelure, en appuyant pour bien sceller les bords.
     Les vaporiser d'un peu d'huile et les cuire 15 minutes à 190 °C à l'airfryer, en les retournant délicatement à mi-cuisson : ils doivent être dorés et le fromage fondu.
     Pendant ce temps, cuire les 300 g de haricots verts 8 minutes dans une casserole d'eau bouillante salée, les égoutter et les mélanger avec 10 g de beurre.
     Servir les cordons bleus avec les haricots.`,
  ),
  recipe(
    'Galettes de pommes de terre au comté',
    '🥔 plat vege 30 facile 1 airfryer,poele 2',
    'Pomme de terre 500, Comté 80, Œuf 1, Farine 20, Ciboulette 1, Salade verte 0.5, Huile d\'olive, Sel, Poivre',
    `Éplucher les 500 g de pommes de terre et les râper avec la grosse grille.
     Les mettre dans un torchon propre et les presser très fort au-dessus de l'évier pour retirer le maximum d'eau : c'est ce qui rend les galettes croustillantes.
     Râper les 80 g de comté. Ciseler la ciboulette.
     Mélanger les pommes de terre avec le comté, l'œuf, 20 g de farine, la ciboulette, du sel et du poivre.
     Former 6 galettes fines (1 cm) de 8 cm de diamètre en les tassant dans les mains.
     Les badigeonner d'huile des deux côtés et les cuire 15 minutes à 200 °C à l'airfryer, en les retournant à mi-cuisson (ou 4 minutes par face à la poêle à feu moyen dans 3 c. à s. d'huile) : elles doivent être bien dorées.
     Servir avec la demi-salade assaisonnée.`,
  ),
  recipe(
    'Brochettes de poulet citron & origan',
    '🍢 plat volaille 30 facile 2 airfryer 2',
    'Blanc de poulet 2, Citron 1, Origan, Ail 1, Poivron 1, Oignon rouge 1, Yaourt grec 100, Semoule 120, Huile d\'olive, Sel',
    `Couper les 2 blancs de poulet en cubes de 3 cm.
     Râper le zeste du citron et presser son jus. Éplucher la gousse d'ail et la râper.
     Mélanger le poulet avec le zeste, la moitié du jus, l'ail, 1 c. à c. d'origan, 1 c. à s. d'huile d'olive et du sel. Laisser mariner 10 minutes.
     Pendant ce temps, épépiner le poivron et le couper en carrés de 3 cm. Éplucher l'oignon rouge, le couper en quartiers et séparer les couches.
     Enfiler sur les piques, en alternant, le poulet, le poivron et l'oignon.
     Cuire 14 minutes à 200 °C à l'airfryer en retournant à mi-cuisson : le poulet doit être doré.
     Pendant ce temps, verser les 120 g de semoule dans un saladier avec une pincée de sel et un filet d'huile, couvrir de 120 ml d'eau bouillante, couvrir 5 minutes et égrener.
     Mélanger les 100 g de yaourt grec avec le reste du jus de citron et une pincée de sel, et servir avec les brochettes et la semoule.`,
  ),
  recipe(
    'Camembert rôti & pommes de terre',
    '🧀 plat vege 30 facile 2 airfryer,four 2',
    'Camembert 1, Pomme de terre 500, Ail 1, Romarin, Salade verte 0.5, Cornichons 30, Huile d\'olive, Sel',
    `Laver les 500 g de pommes de terre et les couper en quartiers de 3 cm. Les enrober d'1 c. à s. d'huile d'olive, de romarin et de sel.
     Les cuire 20 minutes à 200 °C à l'airfryer en secouant à mi-cuisson : elles doivent être dorées et tendres. Les garder au chaud.
     Retirer l'emballage plastique du camembert et le remettre dans sa boîte en bois (sans le couvercle).
     Éplucher la gousse d'ail et la couper en fines lamelles. Entailler le dessus du fromage en croisillons sur 5 mm de profondeur et y piquer l'ail.
     Cuire 8 minutes à 180 °C à l'airfryer (15 minutes au four à 200 °C) : le cœur doit être coulant.
     Servir aussitôt : tremper les pommes de terre dans le fromage, avec la salade et les 30 g de cornichons.`,
  ),
  recipe(
    'Chou-fleur rôti au curry & riz',
    '🥦 plat vege 30 facile 1 airfryer,casserole 2',
    'Chou-fleur 1, Curry, Yaourt grec 100, Pois chiches 1, Riz 150, Coriandre 1, Citron 0.5, Huile d\'olive, Sel',
    `Cuire 150 g de riz dans une grande casserole d'eau bouillante salée, puis l'égoutter.
     Détacher le chou-fleur en bouquets de 3 cm, en coupant les plus gros en deux pour qu'ils aient une face plate (elle dore mieux).
     Égoutter et rincer les pois chiches, puis les sécher dans un torchon.
     Mélanger chou-fleur et pois chiches avec 2 c. à s. d'huile d'olive, 2 c. à c. de curry et du sel.
     Cuire 18 minutes à 200 °C à l'airfryer en secouant toutes les 6 minutes : le chou-fleur doit être tendre et doré sur les bords.
     Mélanger les 100 g de yaourt grec avec le jus du demi-citron et une pincée de sel.
     Servir sur le riz, avec la sauce au yaourt et la coriandre ciselée.`,
  ),
  recipe(
    'Crevettes croustillantes & riz sauté',
    '🦐 plat poisson 25 facile 2 airfryer,poele,casserole 2',
    'Crevette 250, Œuf 1, Chapelure 50, Noix de coco râpée 20, Riz 150, Petits pois surgelés 80, Sauce soja 20, Citron vert 1, Huile de tournesol, Sel',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, l'égoutter et l'étaler sur une assiette pour qu'il refroidisse et sèche un peu.
     Décortiquer les 250 g de crevettes en gardant le bout de la queue si on veut les tenir à la main. Les éponger et les saler.
     Battre l'œuf dans une assiette creuse. Dans une autre, mélanger 50 g de chapelure et 20 g de noix de coco râpée.
     Passer chaque crevette dans l'œuf, puis dans la chapelure à la coco en appuyant.
     Les vaporiser d'huile et les cuire 8 minutes à 200 °C à l'airfryer en les retournant à mi-cuisson : la panure doit être dorée.
     Pendant ce temps, chauffer 1 c. à s. d'huile dans une poêle à feu vif et faire sauter le riz et 80 g de petits pois 4 minutes en écrasant les mottes.
     Ajouter 20 g de sauce soja et mélanger 1 minute.
     Servir le riz avec les crevettes et le citron vert coupé en quartiers.`,
  ),
  recipe(
    'Côtes de porc marinées & haricots verts',
    '🐖 plat viande 30 facile 1 airfryer 2',
    'Côte de porc 2, Sauce soja 20, Miel 15, Ail 1, Paprika, Haricot vert 300, Huile d\'olive, Sel',
    `Éplucher la gousse d'ail et la râper finement. La mélanger avec 20 g de sauce soja, 15 g de miel et 1 c. à c. de paprika.
     Y enrober les 2 côtes de porc et laisser mariner 10 minutes.
     Pendant ce temps, équeuter les 300 g de haricots verts et les enrober d'1 c. à s. d'huile d'olive et de sel.
     Les cuire 8 minutes à 200 °C à l'airfryer en secouant à mi-cuisson : ils doivent être tendres et légèrement grillés. Les réserver sous du papier aluminium.
     Cuire les côtes égouttées 12 minutes à 200 °C en les retournant à mi-cuisson et en les badigeonnant du reste de marinade : elles doivent être caramélisées.
     Les laisser reposer 3 minutes, puis servir avec les haricots.`,
  ),
  recipe(
    'Pommes de terre en robe des champs, crème & lardons',
    '🥔 plat viande 45 facile 1 airfryer,four,poele 2',
    'Pomme de terre 600, Crème fraîche 100, Ciboulette 1, Lardons fumés 100, Salade verte 0.5, Huile d\'olive, Sel, Poivre',
    `Laver et brosser les 600 g de pommes de terre (de taille moyenne et régulière) et les sécher.
     Les piquer 3 ou 4 fois à la fourchette, puis les frotter avec un peu d'huile d'olive et de gros sel.
     Les cuire entières 40 minutes à 200 °C à l'airfryer (1 heure au four) : la pointe d'un couteau doit entrer sans résistance et la peau être croustillante.
     Pendant ce temps, faire dorer les 100 g de lardons 6 minutes dans une poêle à sec, à feu moyen.
     Ciseler finement la ciboulette et la mélanger aux 100 g de crème fraîche avec du sel et du poivre.
     Fendre les pommes de terre en croix sur le dessus et appuyer sur les côtés pour les ouvrir.
     Garnir de crème à la ciboulette et de lardons. Servir avec la demi-salade assaisonnée.`,
  ),
  recipe(
    'Tofu croustillant & nouilles sautées',
    '🥢 plat vege 25 facile 1 airfryer,poele,casserole 2',
    'Tofu 300, Maïzena 15, Sauce soja 30, Nouilles chinoises 150, Carotte 1, Pak choï 2, Ail 1, Huile de sésame, Graines de sésame 10',
    `Égoutter les 300 g de tofu, le presser entre deux feuilles d'essuie-tout et le couper en cubes de 2 cm.
     Les enrober de 15 g de maïzena, puis d'1 c. à s. d'huile.
     Les cuire 15 minutes à 200 °C à l'airfryer en secouant toutes les 5 minutes : ils doivent être bien dorés et croustillants.
     Pendant ce temps, cuire les 150 g de nouilles dans une casserole d'eau bouillante le temps indiqué sur le paquet, puis les égoutter.
     Éplucher la carotte et la tailler en julienne (fins bâtonnets de 2 mm). Couper la base des 2 pak choï et les émincer en lanières d'1 cm. Éplucher la gousse d'ail et la hacher.
     Chauffer un filet d'huile de sésame dans une poêle à feu vif et faire sauter la carotte et le pak choï 3 minutes, puis l'ail 1 minute.
     Ajouter les nouilles et 30 g de sauce soja et mélanger 1 minute.
     Ajouter le tofu, un filet d'huile de sésame et 10 g de graines de sésame, et servir.`,
  ),
  recipe(
    'Cuisses de poulet & carottes au miel',
    '🥕 plat volaille 40 facile 1 airfryer 2',
    'Cuisse de poulet 2, Carotte 4, Miel 20, Cumin, Thym, Huile d\'olive, Sel, Poivre',
    `Saler et poivrer les 2 cuisses de poulet et les parsemer de thym.
     Éplucher les 4 carottes et les couper en bâtonnets de 6 cm sur 1 cm.
     Mélanger les carottes avec 1 c. à s. d'huile d'olive, 20 g de miel, ½ c. à c. de cumin et du sel.
     Cuire les cuisses 15 minutes à 190 °C à l'airfryer, peau en dessous.
     Les retourner peau vers le haut, ajouter les carottes autour et poursuivre 15 minutes : la peau doit être croustillante et les carottes tendres et caramélisées.
     Vérifier la cuisson en piquant la cuisse près de l'os : le jus doit être clair.`,
  ),
  recipe(
    'Saumon en croûte de parmesan',
    '🐟 plat poisson 20 facile 2 airfryer,four,casserole 2',
    'Pavé de saumon 2, Parmesan 30, Chapelure 20, Persil 1, Citron 1, Moutarde, Haricot vert 250, Huile d\'olive, Sel',
    `Hacher finement le persil. Râper le zeste du citron.
     Mélanger 30 g de parmesan râpé, 20 g de chapelure, le persil et le zeste.
     Badigeonner le dessus des 2 pavés de saumon d'une fine couche de moutarde : elle fait tenir la croûte.
     Presser le mélange au parmesan sur la moutarde en tassant avec les doigts.
     Cuire 10 minutes à 190 °C à l'airfryer (14 minutes au four à 200 °C) : la croûte doit être dorée et le saumon rose pâle à cœur.
     Pendant ce temps, équeuter les 250 g de haricots verts et les cuire 8 minutes dans une casserole d'eau bouillante salée. Les égoutter et les arroser d'un filet d'huile d'olive.
     Servir le saumon avec les haricots et le citron coupé en quartiers.`,
  ),
  recipe(
    'Burger de poulet croustillant',
    '🍔 plat volaille 30 facile 2 airfryer 2',
    'Blanc de poulet 2, Œuf 1, Chapelure 60, Paprika, Pain à burger 2, Cheddar 40, Salade verte 0.25, Tomate 1, Mayonnaise, Frites surgelées 300, Sel',
    `Poser les 2 blancs de poulet entre deux feuilles de papier cuisson et les aplatir à 1,5 cm d'épaisseur. Les saler.
     Battre l'œuf dans une assiette creuse. Dans une autre, mélanger 60 g de chapelure et 1 c. à c. de paprika.
     Passer chaque blanc de poulet dans l'œuf puis dans la chapelure en appuyant.
     Cuire les 300 g de frites 15 minutes à 200 °C à l'airfryer en secouant, puis les garder au chaud dans le four éteint ou sous du papier aluminium.
     Cuire le poulet 12 minutes à 200 °C en le retournant à mi-cuisson. Poser les 40 g de cheddar en tranches dessus la dernière minute pour qu'il fonde.
     Pendant ce temps, couper la tomate en rondelles de 5 mm et laver la salade.
     Toaster les pains 1 minute à l'airfryer.
     Monter les burgers : mayonnaise sur les deux faces, salade, poulet au cheddar, tomate. Servir avec les frites.`,
  ),
  recipe(
    'Pizza tortilla express',
    '🍕 plat vege 15 facile 1 airfryer,four 2',
    'Tortilla de blé 2, Coulis de tomate 100, Mozzarella 1, Champignon de Paris 80, Olives noires 20, Origan, Roquette 30',
    `Nettoyer les 80 g de champignons et les émincer en fines lamelles de 2 mm. Couper les 20 g d'olives en rondelles.
     Égoutter la mozzarella et la couper en petits dés.
     Étaler 50 g de coulis de tomate sur chaque tortilla, en laissant 1 cm de bord.
     Répartir la mozzarella, les champignons et les olives, et saupoudrer d'origan.
     Cuire chaque pizza 6 minutes à 190 °C à l'airfryer (8 minutes au four à 220 °C) : le bord doit être croustillant et le fromage fondu.
     Ajouter la roquette à la sortie et servir aussitôt.`,
  ),
  recipe(
    'Champignons farcis au chèvre & pommes de terre',
    '🍄 plat vege 30 facile 1 airfryer 2',
    'Champignon de Paris 300, Chèvre frais 100, Ail 1, Persil 1, Chapelure 20, Pomme de terre 400, Huile d\'olive, Sel, Poivre',
    `Laver les 400 g de pommes de terre et les couper en quartiers de 3 cm. Les enrober d'1 c. à s. d'huile d'olive et de sel et les cuire 20 minutes à 200 °C à l'airfryer en secouant à mi-cuisson. Les garder au chaud.
     Pendant ce temps, nettoyer les 300 g de champignons (de taille moyenne) avec un papier humide. Retirer les pieds en les tournant délicatement.
     Hacher finement les pieds, la gousse d'ail épluchée et le persil.
     Mélanger ce hachis avec les 100 g de chèvre frais, du sel et du poivre.
     Garnir les chapeaux de farce en formant un petit dôme, et parsemer de 20 g de chapelure.
     Cuire 10 minutes à 180 °C à l'airfryer : la farce doit être dorée et les champignons tendres.
     Servir avec les pommes de terre.`,
  ),
  recipe(
    'Patates douces farcies, haricots rouges & cheddar',
    '🍠 plat vege 45 facile 1 airfryer,four,casserole 2',
    'Patate douce 2, Haricots rouges 1, Maïs en boîte 0.5, Cheddar 80, Cumin, Crème fraîche 50, Coriandre 1, Huile d\'olive, Sel',
    `Laver les 2 patates douces, les piquer plusieurs fois à la fourchette et les frotter d'un peu d'huile.
     Les cuire entières 35 minutes à 190 °C à l'airfryer (50 minutes au four à 200 °C) : la pointe d'un couteau doit s'enfoncer sans résistance.
     Pendant ce temps, égoutter et rincer la boîte de haricots rouges et la demi-boîte de maïs.
     Les chauffer 5 minutes dans une casserole avec ½ c. à c. de cumin, du sel et 2 c. à s. d'eau, en écrasant légèrement quelques haricots pour lier.
     Râper les 80 g de cheddar.
     Fendre les patates douces dans la longueur et les ouvrir en appuyant sur les côtés. Les garnir de haricots, puis de cheddar.
     Remettre 3 minutes dans l'airfryer (ou le four) pour faire fondre le fromage.
     Servir avec une cuillère de crème fraîche (50 g au total) et des feuilles de coriandre.`,
  ),

  // ---------------------------------------------------------------- juste une poêle
  recipe(
    'Poêlée de gnocchis, champignons & épinards',
    '🍄 plat vege 20 facile 1 poele 2',
    'Gnocchis 500, Champignon de Paris 200, Épinard frais 100, Ail 1, Crème liquide 100, Parmesan 30, Huile d\'olive, Sel, Poivre',
    `Chauffer 1 c. à s. d'huile d'olive dans une grande poêle à feu moyen-vif et dorer les 500 g de gnocchis 6 minutes en remuant : ils doivent être croustillants. Les réserver.
     Nettoyer les 200 g de champignons et les émincer en lamelles de 3 mm. Éplucher la gousse d'ail et la hacher.
     Dans la même poêle, avec un filet d'huile, faire sauter les champignons 5 minutes à feu vif, puis l'ail 1 minute. Saler.
     Verser 100 ml de crème liquide, ajouter les 100 g d'épinards et laisser 2 minutes : ils tombent et la sauce épaissit.
     Remettre les gnocchis et mélanger.
     Parsemer de 30 g de parmesan râpé, poivrer et servir.`,
  ),
  recipe(
    'Omelette espagnole aux pommes de terre',
    '🥚 plat vege 40 facile 1 poele 2',
    'Œuf 5, Pomme de terre 400, Oignon 1, Huile d\'olive 80, Salade verte 0.5, Sel',
    `Éplucher les 400 g de pommes de terre, les couper en deux dans la longueur, puis en lamelles fines de 3 mm.
     Éplucher l'oignon, le couper en deux et l'émincer en fines demi-lunes.
     Chauffer 80 ml d'huile d'olive dans une poêle de 20 à 24 cm à feu moyen-doux. Ajouter pommes de terre et oignon salés et les confire 20 minutes en remuant de temps en temps : ils doivent être tendres, à peine dorés, sans croûte.
     Battre les 5 œufs dans un grand saladier avec une pincée de sel.
     Égoutter les légumes en gardant l'huile, puis les verser dans les œufs. Mélanger et laisser reposer 5 minutes.
     Remettre 1 c. à s. de cette huile dans la poêle à feu moyen et verser le mélange. Cuire 6 minutes en décollant les bords à la spatule : le dessous doit être doré et le dessus encore baveux.
     Poser une grande assiette sur la poêle et retourner d'un geste rapide, puis faire glisser l'omelette dans la poêle et cuire 3 minutes de l'autre côté.
     Laisser reposer 5 minutes et servir tiède avec la salade assaisonnée.`,
  ),
  recipe(
    'Poêlée chorizo, pommes de terre & poivrons',
    '🌶️ plat viande 30 facile 1 poele 2',
    'Pomme de terre 450, Chorizo 100, Poivron 1, Oignon 1, Œuf 2, Persil 1, Huile d\'olive, Sel',
    `Éplucher les 450 g de pommes de terre et les couper en petits cubes d'1,5 cm. Les rincer et les sécher.
     Chauffer 2 c. à s. d'huile d'olive dans une grande poêle à feu moyen, ajouter les pommes de terre salées, couvrir et cuire 15 minutes en remuant toutes les 3 minutes : elles doivent être dorées et tendres.
     Pendant ce temps, éplucher l'oignon et l'émincer. Épépiner le poivron et le couper en lanières d'1 cm. Retirer la peau des 100 g de chorizo et le couper en rondelles de 5 mm.
     Ajouter l'oignon et le poivron et cuire 5 minutes à découvert, puis le chorizo 3 minutes : il rend une huile rouge qui parfume tout.
     Creuser 2 puits dans la poêlée et y casser les 2 œufs.
     Couvrir et cuire 4 minutes à feu doux : le blanc doit être pris, le jaune coulant.
     Parsemer de persil haché et servir dans la poêle.`,
  ),
  recipe(
    'Œufs brouillés au saumon fumé',
    '🍳 plat poisson 15 facile 2 poele 2',
    'Œuf 5, Saumon fumé 3, Crème fraîche 30, Ciboulette 1, Beurre 15, Pain de campagne 4, Poivre',
    `Battre les 5 œufs à la fourchette avec 30 g de crème fraîche et du poivre (pas de sel : le saumon l'est).
     Couper les 3 tranches de saumon fumé en lanières d'1 cm. Ciseler la ciboulette.
     Griller les 4 tranches de pain 2 minutes par face dans une poêle à sec. Les réserver.
     Faire fondre 15 g de beurre dans la poêle à feu très doux. Verser les œufs et remuer sans arrêt à la spatule pendant 4 à 5 minutes : ils doivent rester crémeux, en petits grumeaux brillants.
     Retirer du feu juste avant qu'ils soient pris : ils finissent de cuire dans la chaleur de la poêle.
     Ajouter le saumon et la ciboulette hors du feu et mélanger délicatement.
     Servir aussitôt sur le pain grillé.`,
  ),
  recipe(
    'Galette champignons, chèvre & miel',
    '🥞 plat vege 20 facile 1 poele 2',
    'Galette de sarrasin 2, Champignon de Paris 150, Chèvre frais 80, Miel 15, Noix 20, Beurre 15, Sel, Poivre',
    `Nettoyer les 150 g de champignons et les émincer en lamelles de 3 mm.
     Faire fondre 8 g de beurre dans une grande poêle à feu moyen-vif et faire sauter les champignons 5 minutes jusqu'à ce qu'ils soient dorés. Saler, poivrer et réserver.
     Concasser grossièrement les 20 g de noix.
     Faire fondre un peu du reste de beurre dans la poêle à feu moyen et y poser une galette.
     Quand elle est chaude (1 minute), répartir au centre la moitié des champignons et la moitié des 80 g de chèvre émietté.
     Replier les 4 bords vers le centre pour former un carré et laisser 2 minutes : le fromage doit fondre et le dessous être croustillant.
     Faire glisser sur l'assiette, arroser d'un filet de miel et parsemer de noix. Recommencer avec la seconde galette.`,
  ),
  recipe(
    'Steak haché, oignons confits & haricots verts',
    '🥩 plat viande 25 facile 1 poele 2',
    'Steak haché 250, Oignon 2, Haricots verts surgelés 300, Vinaigre balsamique, Beurre 20, Sel, Poivre',
    `Éplucher les 2 oignons, les couper en deux et les émincer en fines demi-lunes.
     Faire fondre 20 g de beurre dans une poêle à feu doux et y confire les oignons 15 minutes en remuant de temps en temps : ils doivent être fondants et dorés. Ajouter 1 c. à s. de vinaigre balsamique, remuer 1 minute et les réserver.
     Dans la même poêle, faire sauter les 300 g de haricots verts surgelés 8 minutes à feu moyen avec 4 c. à s. d'eau, à couvert. Saler et réserver.
     Former deux steaks d'1,5 cm d'épaisseur avec les 250 g de viande si elle n'est pas déjà en steaks.
     Chauffer la poêle à feu vif et cuire les steaks 3 minutes par face pour une cuisson à point. Saler et poivrer.
     Servir les steaks couverts d'oignons confits, avec les haricots verts.`,
  ),
  recipe(
    'Escalopes de dinde à la crème & poêlée de courgettes',
    '🦃 plat volaille 25 facile 1 poele 2',
    'Escalope de dinde 2, Crème fraîche 100, Moutarde, Courgette 2, Ail 1, Huile d\'olive, Sel, Poivre',
    `Couper les 2 courgettes en deux dans la longueur, puis en demi-rondelles de 5 mm. Éplucher la gousse d'ail et la hacher.
     Chauffer 1 c. à s. d'huile d'olive dans une poêle à feu vif et faire sauter les courgettes 8 minutes avec l'ail : elles doivent dorer sans ramollir. Saler et réserver.
     Saler et poivrer les 2 escalopes de dinde.
     Dans la même poêle, avec un filet d'huile, les dorer 3 minutes par face à feu moyen-vif : elles doivent être blanches à cœur.
     Baisser le feu, ajouter 100 g de crème fraîche et 1 c. à c. de moutarde, et laisser épaissir 2 minutes en arrosant les escalopes de sauce.
     Servir avec les courgettes.`,
  ),
  recipe(
    'Crevettes à l\'ail & courgettes sautées',
    '🦐 plat poisson 15 facile 2 poele 2',
    'Crevette 250, Courgette 2, Ail 2, Persil 1, Citron 0.5, Piment, Huile d\'olive, Sel',
    `Couper les 2 courgettes en bâtonnets de 6 cm sur 1 cm. Éplucher les 2 gousses d'ail et les émincer en fines lamelles. Hacher le persil.
     Décortiquer les 250 g de crevettes si besoin et retirer le filament noir du dos.
     Chauffer 1 c. à s. d'huile d'olive dans une grande poêle à feu vif et faire sauter les courgettes 5 minutes : elles doivent être dorées et encore croquantes. Saler et réserver.
     Ajouter 1 c. à s. d'huile, l'ail et une pincée de piment, puis les crevettes. Les saisir 3 minutes en remuant : elles deviennent roses et opaques.
     Remettre les courgettes, ajouter le persil et le jus du demi-citron, mélanger 30 secondes et servir.`,
  ),
  recipe(
    'Wok de bœuf, brocoli & nouilles de riz',
    '🥢 plat viande 25 facile 2 poele 2',
    'Bœuf émincé 300, Brocoli 1, Nouilles de riz 150, Sauce soja 30, Miel 10, Ail 1, Gingembre frais 10, Huile de tournesol',
    `Mettre les 150 g de nouilles de riz dans un saladier, les couvrir d'eau très chaude et les laisser tremper 10 minutes. Les égoutter.
     Détacher le brocoli en petits bouquets de 2 cm. Éplucher la gousse d'ail et la hacher. Gratter la peau des 10 g de gingembre et le râper.
     Mélanger 30 g de sauce soja et 10 g de miel.
     Chauffer 1 c. à s. d'huile dans une grande poêle à feu très vif et saisir les 300 g de bœuf émincé 2 minutes : il doit être doré et encore rosé. Le réserver.
     Dans la même poêle, faire sauter le brocoli 5 minutes avec 4 c. à s. d'eau, à couvert : il doit rester croquant. Ajouter l'ail et le gingembre 1 minute à découvert.
     Remettre le bœuf et les nouilles, verser la sauce et mélanger 1 minute avec deux spatules.`,
  ),
  recipe(
    'Quesadillas champignons & fromage',
    '🫓 plat vege 20 facile 1 poele 2',
    'Tortilla de blé 4, Champignon de Paris 200, Oignon rouge 0.5, Cheddar 100, Mozzarella 1, Cumin, Coriandre 1, Huile d\'olive, Sel',
    `Nettoyer les 200 g de champignons et les émincer en lamelles de 3 mm. Éplucher le demi-oignon rouge et l'émincer finement.
     Chauffer 1 c. à s. d'huile d'olive dans une poêle à feu vif et faire sauter champignons et oignon 6 minutes avec ½ c. à c. de cumin : ils doivent être dorés et avoir perdu leur eau. Saler et réserver. Essuyer la poêle.
     Râper les 100 g de cheddar et couper la mozzarella en petits dés.
     Sur deux tortillas, répartir la moitié des fromages, les champignons, puis le reste des fromages. Couvrir des deux autres tortillas en appuyant.
     Cuire chaque quesadilla dans la poêle à peine huilée, à feu moyen, 2 à 3 minutes par face : elle doit être dorée et le fromage fondu. La retourner à l'aide d'une assiette.
     Couper en 4 parts et parsemer de coriandre ciselée.`,
  ),
  recipe(
    'Tacos de poisson croustillant',
    '🌮 plat poisson 25 facile 2 poele 2',
    'Filet de colin 300, Farine 30, Paprika, Tortilla de blé 4, Chou rouge 0.25, Citron vert 1, Mayonnaise, Coriandre 1, Huile de tournesol, Sel',
    `Couper les 300 g de colin en morceaux de 2 cm sur 6 cm. Les éponger.
     Mélanger 30 g de farine, 1 c. à c. de paprika et une pincée de sel dans une assiette, et y rouler les morceaux de poisson.
     Chauffer un fond d'huile (5 mm) dans une poêle à feu moyen-vif et dorer le poisson 3 minutes par face : il doit être croustillant. L'égoutter sur du papier absorbant.
     Pendant ce temps, émincer le quart de chou rouge très finement (2 mm).
     Mélanger 3 c. à s. de mayonnaise avec le jus d'un demi-citron vert.
     Réchauffer les 4 tortillas 30 secondes par face dans une poêle sèche.
     Garnir chaque tortilla de chou, de poisson, de sauce et de feuilles de coriandre, et servir avec le reste du citron vert en quartiers.`,
  ),
  recipe(
    'Poêlée de légumes d\'hiver & œuf au plat',
    '🥕 plat vege 30 facile 1 poele 2',
    'Panais 1, Carotte 2, Poireau 1, Pomme de terre 300, Œuf 2, Thym, Huile d\'olive, Sel, Poivre',
    `Éplucher le panais, les 2 carottes et les 300 g de pommes de terre, et les couper en petits dés d'1 cm, tous de la même taille.
     Chauffer 2 c. à s. d'huile d'olive dans une grande poêle à feu moyen, ajouter les dés salés et cuire 15 minutes à couvert en remuant toutes les 3 minutes : ils doivent être tendres.
     Couper la racine et le vert foncé du poireau, le fendre en deux, le rincer entre les feuilles et l'émincer en demi-rondelles de 5 mm.
     Ajouter le poireau et 1 c. à c. de thym et poursuivre 8 minutes à découvert : les légumes doivent dorer légèrement.
     Creuser 2 puits dans la poêlée et y casser les 2 œufs.
     Couvrir et cuire 3 minutes à feu doux : le blanc doit être pris et le jaune coulant. Poivrer et servir.`,
  ),
  recipe(
    'Saumon à l\'unilatérale & fondue de poireaux',
    '🐟 plat poisson 25 facile 2 poele 2',
    'Pavé de saumon 2, Poireau 2, Crème fraîche 80, Beurre 15, Citron 0.5, Sel, Poivre',
    `Couper la racine et le vert foncé des 2 poireaux, les fendre en deux dans la longueur et les rincer sous l'eau en écartant les feuilles.
     Les émincer en fines demi-rondelles de 5 mm.
     Faire fondre 15 g de beurre dans une poêle à feu doux et y faire fondre les poireaux 12 minutes à couvert, en remuant de temps en temps : ils doivent être tendres sans colorer.
     Ajouter 80 g de crème fraîche, saler, poivrer et laisser épaissir 2 minutes. Réserver au chaud.
     Saler les 2 pavés de saumon côté peau. Les poser côté peau dans une poêle à peine huilée, à feu moyen.
     Les cuire 7 à 8 minutes sans les retourner : la chaleur monte doucement, la peau devient croustillante et le dessus reste nacré.
     Servir le saumon sur la fondue de poireaux, avec un trait de jus de citron.`,
  ),
  recipe(
    'Aiguillettes de poulet au paprika & poivrons',
    '🫑 plat volaille 20 facile 1 poele 2',
    'Blanc de poulet 2, Poivron 2, Oignon 1, Paprika, Crème fraîche 60, Huile d\'olive, Sel',
    `Couper les 2 blancs de poulet en aiguillettes (bandes d'1 cm de large).
     Épépiner les 2 poivrons et les couper en lanières de 5 mm. Éplucher l'oignon et l'émincer en demi-lunes.
     Chauffer 1 c. à s. d'huile d'olive dans une poêle à feu moyen-vif et saisir le poulet 5 minutes avec 1 c. à c. de paprika, en remuant : il doit être doré.
     Ajouter l'oignon et les poivrons et cuire 8 minutes à feu moyen en remuant : ils doivent être tendres.
     Ajouter 60 g de crème fraîche, saler et laisser napper 2 minutes.
     Servir aussitôt.`,
  ),
  recipe(
    'Fajitas de bœuf',
    '🌮 plat viande 25 facile 2 poele 2',
    'Steak de bœuf 2, Poivron 2, Oignon rouge 1, Tortilla de blé 4, Cumin, Paprika, Avocat 1, Citron vert 1, Huile de tournesol, Sel',
    `Couper les 2 steaks en fines lanières de 5 mm, dans le sens contraire des fibres pour qu'elles restent tendres.
     Les mélanger avec 1 c. à c. de cumin, 1 c. à c. de paprika et du sel.
     Épépiner les 2 poivrons et les couper en lanières. Éplucher l'oignon rouge et l'émincer en demi-lunes.
     Chauffer 1 c. à s. d'huile dans une grande poêle à feu très vif et saisir le bœuf 2 minutes : il doit être doré et encore rosé. Le réserver.
     Dans la même poêle, faire sauter les poivrons et l'oignon 6 minutes à feu vif, puis remettre la viande 30 secondes.
     Ouvrir l'avocat, retirer le noyau et écraser la chair à la fourchette avec le jus du citron vert et du sel.
     Réchauffer les 4 tortillas 30 secondes par face dans une poêle sèche et les garnir de bœuf aux poivrons et d'avocat écrasé.`,
  ),
  recipe(
    'Gnocchis poêlés au pesto & tomates cerises',
    '🍅 plat vege 15 facile 1 poele 2',
    'Gnocchis 500, Pesto 60, Tomate cerise 200, Mozzarella 1, Basilic 1, Huile d\'olive',
    `Chauffer 1 c. à s. d'huile d'olive dans une grande poêle à feu moyen-vif et dorer les 500 g de gnocchis 6 minutes en remuant : ils doivent être croustillants.
     Couper les 200 g de tomates cerises en deux et les ajouter 2 minutes : elles doivent à peine s'attendrir.
     Hors du feu, ajouter 60 g de pesto et mélanger pour enrober.
     Égoutter la mozzarella et la déchirer en morceaux.
     Répartir dans les assiettes, ajouter la mozzarella et des feuilles de basilic.`,
  ),
  recipe(
    'Poêlée de chou-fleur, pois chiches & curry',
    '🥦 plat vege 25 facile 1 poele 2',
    'Chou-fleur 1, Pois chiches 1, Oignon 1, Curry, Lait de coco 150, Épinard frais 60, Coriandre 1, Huile de tournesol, Sel',
    `Détacher le chou-fleur en petits bouquets de 2 cm. Éplucher l'oignon et l'émincer.
     Chauffer 2 c. à s. d'huile dans une grande poêle à feu moyen-vif et faire dorer le chou-fleur 8 minutes en remuant : il doit être coloré par endroits.
     Ajouter l'oignon et 2 c. à c. de curry et cuire 2 minutes.
     Ajouter les pois chiches égouttés et rincés et 150 ml de lait de coco. Saler.
     Couvrir et cuire 8 minutes à feu doux : le chou-fleur doit être tendre.
     Ajouter les 60 g d'épinards et remuer 1 minute jusqu'à ce qu'ils tombent.
     Parsemer de coriandre ciselée et servir.`,
  ),
  recipe(
    'Smash burger maison',
    '🍔 plat viande 20 facile 2 poele 2',
    'Steak haché 300, Pain à burger 2, Cheddar 4, Oignon 1, Cornichons 30, Ketchup, Moutarde, Salade verte 0.25, Sel',
    `Éplucher l'oignon et l'émincer en rondelles très fines. Couper les 30 g de cornichons en rondelles. Laver la salade.
     Diviser les 300 g de viande en 4 boules de 75 g, sans trop les travailler.
     Chauffer une grande poêle en fonte ou épaisse à feu très vif, sans matière grasse, pendant 2 minutes.
     Poser 2 boules et les écraser fortement avec une spatule large (appuyer avec l'autre main) en galettes très fines d'1 cm. Saler.
     Cuire 2 minutes sans y toucher : le dessous doit former une croûte brune.
     Retourner en raclant bien la croûte, poser une tranche de cheddar sur chaque galette et cuire 1 minute. Recommencer avec les 2 autres boules.
     Toaster les pains 30 secondes dans la poêle, face coupée contre le fond.
     Monter chaque burger : ketchup et moutarde, salade, deux galettes au cheddar, oignon cru et cornichons.`,
  ),

  // ---------------------------------------------------------------- cuisines du monde
  recipe(
    'Poulet tikka masala',
    '🍛 plat volaille 40 moyen 2 poele,casserole 2',
    'Blanc de poulet 2, Yaourt nature 1, Garam masala, Paprika, Ail 2, Gingembre frais 15, Oignon 1, Tomates concassées 1, Crème liquide 80, Riz 150, Coriandre 1, Huile de tournesol, Sel',
    `Couper les 2 blancs de poulet en cubes de 3 cm.
     Éplucher les 2 gousses d'ail et les râper. Mélanger le yaourt avec 1 c. à c. de garam masala, 1 c. à c. de paprika, l'ail et du sel. Y enrober le poulet et laisser mariner au moins 15 minutes.
     Pendant ce temps, cuire 150 g de riz dans une grande casserole d'eau bouillante salée, puis l'égoutter.
     Chauffer 1 c. à s. d'huile dans une poêle à feu vif et saisir le poulet égoutté 4 minutes pour le marquer de tous côtés. Le réserver.
     Éplucher l'oignon et le hacher. Gratter la peau des 15 g de gingembre et le râper.
     Dans la même poêle, à feu moyen, faire fondre l'oignon 5 minutes avec un filet d'huile, puis ajouter le gingembre, 1 c. à c. de garam masala et 1 c. à c. de paprika, 1 minute.
     Verser la boîte de tomates concassées et cuire 10 minutes : la sauce épaissit.
     Ajouter 80 ml de crème liquide et le poulet, et mijoter 8 minutes à feu doux. Servir avec le riz et la coriandre ciselée.`,
  ),
  recipe(
    'Korma de légumes',
    '🥘 plat vege 35 facile 1 casserole 2',
    'Pomme de terre 300, Carotte 2, Petits pois surgelés 100, Chou-fleur 0.5, Oignon 1, Garam masala, Curcuma, Poudre d\'amande 30, Lait de coco 200, Riz 150, Huile de tournesol, Sel',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Éplucher l'oignon et le hacher. Éplucher les 300 g de pommes de terre et les 2 carottes et les couper en cubes de 2 cm. Détacher le demi-chou-fleur en petits bouquets.
     Chauffer 1 c. à s. d'huile dans une cocotte à feu moyen et faire revenir l'oignon 4 minutes. Ajouter 2 c. à c. de garam masala et 1 c. à c. de curcuma et remuer 30 secondes.
     Ajouter pommes de terre, carottes et chou-fleur, puis 200 ml de lait de coco et 10 cl d'eau. Saler.
     Couvrir et cuire 20 minutes à feu doux : les légumes doivent être tendres.
     Ajouter les 100 g de petits pois et 30 g de poudre d'amande, et cuire 5 minutes : la poudre d'amande épaissit la sauce et la rend veloutée.
     Servir avec le riz.`,
  ),
  recipe(
    'Biryani de poulet',
    '🍚 plat volaille 60 moyen 2 casserole 4',
    'Cuisse de poulet 4, Riz 300, Oignon 2, Yaourt nature 1, Garam masala, Curcuma, Cannelle, Raisins secs 30, Amandes effilées 20, Coriandre 1, Huile de tournesol, Sel',
    `Désosser les 4 cuisses (ou les couper en deux à l'articulation). Les mélanger avec le yaourt, 2 c. à c. de garam masala, 1 c. à c. de curcuma, une pincée de cannelle et du sel. Laisser mariner au moins 20 minutes.
     Éplucher les 2 oignons, les couper en deux et les émincer très finement.
     Chauffer 3 c. à s. d'huile dans une cocotte à feu moyen et faire dorer les oignons 12 minutes en remuant : ils doivent être bruns et légèrement croustillants. En réserver un tiers pour la fin.
     Ajouter le poulet avec sa marinade et le saisir 5 minutes.
     Rincer les 300 g de riz jusqu'à ce que l'eau soit claire. L'ajouter avec 60 cl d'eau, les 30 g de raisins secs et du sel.
     Porter à ébullition, puis couvrir et cuire 20 minutes à feu très doux sans ouvrir. Couper le feu et laisser reposer 10 minutes, toujours couvert.
     Pendant ce temps, griller les 20 g d'amandes effilées 2 minutes à sec dans une poêle.
     Servir parsemé des oignons frits réservés, des amandes et de coriandre ciselée.`,
  ),
  recipe(
    'Ramen au poulet',
    '🍜 plat volaille 40 moyen 2 casserole 2',
    'Blanc de poulet 1, Nouilles chinoises 150, Bouillon cube 2, Sauce soja 40, Gingembre frais 15, Ail 2, Œuf 2, Pak choï 2, Oignon nouveau 1, Huile de sésame',
    `Éplucher les 2 gousses d'ail et les trancher. Couper les 15 g de gingembre en fines rondelles sans l'éplucher.
     Dans une casserole, porter 1 litre d'eau à frémissement avec les 2 cubes de bouillon, 40 g de sauce soja, l'ail et le gingembre.
     Y pocher le blanc de poulet 12 minutes à petits frémissements : il doit être juste cuit. Le sortir et l'émincer en tranches fines.
     Pendant ce temps, cuire les 2 œufs 6 min 30 dans une autre casserole d'eau bouillante, les plonger dans l'eau glacée et les écaler : le jaune reste coulant.
     Couper les 2 pak choï en deux dans la longueur.
     Cuire les 150 g de nouilles et le pak choï dans le bouillon le temps indiqué pour les nouilles.
     Répartir les nouilles et le pak choï dans deux grands bols, verser le bouillon (sans l'ail ni le gingembre), puis ajouter le poulet et les œufs coupés en deux.
     Parsemer d'oignon nouveau émincé et finir d'un filet d'huile de sésame.`,
  ),
  recipe(
    'Soupe pho au bœuf',
    '🍲 plat viande 45 moyen 2 casserole 2',
    'Steak de bœuf 1, Nouilles de riz 120, Bouillon cube 2, Oignon 1, Gingembre frais 20, Badiane, Cannelle, Nuoc-mâm, Pousses de soja 80, Menthe 1, Coriandre 1, Citron vert 1',
    `Couper l'oignon en deux sans l'éplucher, et le gingembre (20 g) en deux dans la longueur.
     Les faire griller 5 minutes à sec, face coupée contre le fond, dans une grande casserole à feu vif : ils doivent noircir par endroits, c'est ce qui parfume le bouillon.
     Ajouter 1,2 litre d'eau, les 2 cubes de bouillon, 2 étoiles de badiane et un bâton (ou une pincée) de cannelle.
     Laisser infuser 30 minutes à frémissement, puis filtrer et assaisonner de 2 c. à s. de nuoc-mâm.
     Pendant ce temps, mettre le steak 15 minutes au congélateur, puis le trancher le plus finement possible (2 mm) avec un couteau bien aiguisé.
     Couvrir les 120 g de nouilles de riz d'eau très chaude 10 minutes, puis les égoutter et les répartir dans deux grands bols.
     Disposer le bœuf cru sur les nouilles et verser le bouillon bouillant dessus : il cuit la viande instantanément.
     Servir avec les 80 g de pousses de soja, les feuilles de menthe et de coriandre, et le citron vert en quartiers.`,
  ),
  recipe(
    'Bibimbap au bœuf',
    '🍚 plat viande 40 moyen 2 casserole,poele 2',
    'Riz rond 150, Bœuf émincé 200, Carotte 1, Courgette 1, Épinard frais 100, Pousses de soja 80, Œuf 2, Sauce soja 30, Ail 1, Huile de sésame, Graines de sésame 10, Piment',
    `Rincer 150 g de riz rond et le cuire dans 225 ml d'eau, 12 minutes à feu doux et à couvert, puis le laisser reposer 10 minutes.
     Éplucher la gousse d'ail et la râper. Mélanger les 200 g de bœuf émincé avec 2 c. à s. de sauce soja, l'ail et 1 c. à c. d'huile de sésame.
     Éplucher la carotte et la tailler en julienne (fins bâtonnets de 2 mm). Couper la courgette en bâtonnets de même taille.
     Chauffer quelques gouttes d'huile de sésame dans une poêle à feu vif et sauter séparément chaque légume, en les réservant à part : la carotte 2 minutes, la courgette 2 minutes, les 80 g de pousses de soja 1 minute, puis les 100 g d'épinards 1 minute. Saler légèrement chacun.
     Saisir le bœuf 2 minutes à feu très vif.
     Cuire les 2 œufs au plat à feu moyen-doux 3 minutes : le jaune doit rester coulant.
     Répartir le riz dans deux bols, disposer par-dessus chaque légume et le bœuf en petits tas côte à côte, et poser un œuf au centre.
     Arroser du reste de soja, parsemer de 10 g de graines de sésame et d'une pincée de piment. Mélanger au moment de manger.`,
  ),
  recipe(
    'Poulet teriyaki & riz',
    '🍗 plat volaille 25 facile 1 poele,casserole 2',
    'Cuisse de poulet 2, Sauce soja 40, Miel 25, Gingembre frais 10, Ail 1, Riz 150, Brocoli 1, Graines de sésame 10',
    `Cuire 150 g de riz dans une grande casserole d'eau bouillante salée, en ajoutant le brocoli détaché en bouquets de 3 cm 6 minutes avant la fin. Égoutter.
     Désosser les 2 cuisses en incisant le long de l'os avec la pointe d'un couteau, puis couper la chair en gros morceaux de 4 cm en gardant la peau.
     Éplucher la gousse d'ail et gratter la peau des 10 g de gingembre, puis les râper. Les mélanger avec 40 g de sauce soja, 25 g de miel et 2 c. à s. d'eau.
     Poser le poulet côté peau dans une poêle froide, puis chauffer à feu moyen et cuire 8 minutes : la peau doit rendre son gras et devenir croustillante.
     Retourner les morceaux et cuire 3 minutes. Retirer l'excès de gras avec de l'essuie-tout.
     Verser la sauce et laisser bouillonner 3 minutes en retournant le poulet : la sauce devient sirupeuse et le laque.
     Servir sur le riz avec le brocoli, parsemé de 10 g de graines de sésame.`,
  ),
  recipe(
    'Nouilles yakisoba au porc',
    '🍜 plat viande 25 facile 1 poele,casserole 2',
    'Nouilles chinoises 150, Échine de porc 200, Chou vert 0.25, Carotte 1, Oignon 1, Sauce Worcestershire 30, Ketchup, Sauce soja 20, Huile de tournesol',
    `Cuire les 150 g de nouilles dans une casserole d'eau bouillante le temps indiqué sur le paquet, les égoutter et les rincer à l'eau froide.
     Couper les 200 g d'échine en fines lanières de 5 mm.
     Éplucher l'oignon et l'émincer. Éplucher la carotte et la couper en fins bâtonnets. Couper le quart de chou en lanières d'1 cm.
     Sauce : mélanger 30 g de sauce Worcestershire, 1 c. à s. de ketchup et 20 g de sauce soja.
     Chauffer 1 c. à s. d'huile dans une grande poêle à feu vif et saisir le porc 3 minutes.
     Ajouter l'oignon, la carotte et le chou et faire sauter 4 minutes : le chou doit être tendre mais encore croquant.
     Ajouter les nouilles et la sauce et faire sauter 2 minutes à feu vif en mélangeant avec deux spatules.`,
  ),
  recipe(
    'Curry vert de poulet',
    '🥥 plat volaille 30 facile 2 poele,casserole 2',
    'Blanc de poulet 2, Pâte de curry 30, Lait de coco 400, Courgette 1, Poivron 1, Basilic 1, Nuoc-mâm, Sucre, Riz 150, Citron vert 1',
    `Cuire 150 g de riz dans une grande casserole d'eau bouillante salée, puis l'égoutter.
     Couper les 2 blancs de poulet en lanières d'1 cm. Couper la courgette en demi-rondelles de 5 mm. Épépiner le poivron et le couper en lanières.
     Dans une grande poêle à feu moyen, faire chauffer 3 c. à s. de la crème épaisse du dessus de la boîte de lait de coco avec 30 g de pâte de curry, 1 minute en remuant : elle doit embaumer.
     Ajouter le poulet et le cuire 3 minutes en remuant.
     Verser le reste des 400 ml de lait de coco, ajouter la courgette et le poivron, et cuire 12 minutes à frémissements : le poulet doit être cuit et les légumes tendres.
     Assaisonner d'1 c. à s. de nuoc-mâm et d'une pincée de sucre.
     Hors du feu, ajouter les feuilles de basilic et le jus d'un demi-citron vert. Servir avec le riz et le reste du citron vert.`,
  ),
  recipe(
    'Bo bun au bœuf',
    '🥗 plat viande 30 moyen 2 poele 2',
    'Bœuf émincé 250, Nouilles de riz 120, Salade verte 0.5, Carotte 1, Concombre 0.5, Pousses de soja 80, Menthe 1, Cacahuètes 30, Nuoc-mâm, Sucre, Citron vert 1, Ail 1, Oignon 1, Huile de tournesol',
    `Couvrir les 120 g de nouilles de riz d'eau très chaude 10 minutes, puis les égoutter et les rincer à l'eau froide.
     Sauce : mélanger 3 c. à s. de nuoc-mâm, 2 c. à s. de sucre, le jus du citron vert et 6 c. à s. d'eau jusqu'à ce que le sucre fonde. Ajouter l'ail épluché et haché très finement.
     Éplucher la carotte et le demi-concombre et les tailler en julienne (fins bâtonnets de 2 mm). Laver la demi-salade et la couper en lanières.
     Éplucher l'oignon et l'émincer en fines demi-lunes.
     Chauffer 1 c. à s. d'huile dans une poêle à feu vif et saisir les 250 g de bœuf avec l'oignon 3 minutes : le bœuf doit être doré.
     Concasser les 30 g de cacahuètes. Effeuiller la menthe.
     Dans deux grands bols, disposer la salade, les nouilles, la carotte, le concombre et les 80 g de pousses de soja, puis le bœuf chaud.
     Parsemer de menthe et de cacahuètes, et arroser de sauce au moment de manger.`,
  ),
  recipe(
    'Rouleaux de printemps aux crevettes',
    '🥬 plat poisson 30 moyen 2 sans-cuisson 2',
    'Galette de riz 8, Crevette 200, Nouilles de riz 60, Salade verte 0.5, Carotte 1, Menthe 1, Coriandre 1, Beurre de cacahuète 30, Sauce soja 20, Citron vert 1',
    `Couvrir les 60 g de nouilles de riz d'eau très chaude 10 minutes, puis les égoutter et les rincer à l'eau froide.
     Décortiquer les 200 g de crevettes cuites et les couper en deux dans l'épaisseur.
     Éplucher la carotte et la râper. Laver la demi-salade et la couper en lanières. Effeuiller la menthe et la coriandre.
     Remplir un grand plat d'eau tiède. Y tremper une galette de riz 5 secondes : elle doit être encore un peu ferme, elle continue de ramollir.
     La poser à plat sur un torchon humide. Sur le tiers bas, disposer salade, nouilles, carotte et herbes.
     Rouler une fois en serrant, replier les côtés, poser 3 demi-crevettes face rose contre la galette, puis finir de rouler serré. Recommencer avec les 7 autres galettes.
     Sauce : mélanger 30 g de beurre de cacahuète, 20 g de sauce soja, le jus du citron vert et 2 à 3 c. à s. d'eau chaude jusqu'à ce qu'elle soit lisse.
     Servir les rouleaux avec la sauce pour les tremper.`,
  ),
  recipe(
    'Burrito bowl au bœuf',
    '🌯 plat viande 30 facile 2 poele,casserole 2',
    'Steak haché 250, Riz 150, Haricots rouges 1, Maïs en boîte 0.5, Avocat 1, Tomate 1, Cheddar 50, Citron vert 1, Cumin, Paprika, Crème fraîche 50, Coriandre 1, Sel',
    `Cuire 150 g de riz dans une grande casserole d'eau bouillante salée. L'égoutter et l'assaisonner du jus d'un demi-citron vert et de coriandre ciselée.
     Chauffer une poêle à feu vif et faire dorer les 250 g de viande hachée 5 minutes avec 1 c. à c. de cumin, 1 c. à c. de paprika et du sel, en l'émiettant.
     Égoutter et rincer les haricots rouges, les ajouter à la viande et réchauffer 2 minutes.
     Égoutter la demi-boîte de maïs. Couper la tomate en dés d'1 cm. Couper l'avocat en lamelles et l'arroser du reste de citron vert. Râper les 50 g de cheddar.
     Répartir dans deux bols le riz, puis la viande aux haricots, le maïs, l'avocat, la tomate et le cheddar, chacun dans son coin.
     Ajouter une cuillère de crème fraîche (50 g au total) au centre.`,
  ),
  recipe(
    'Tacos de porc à l\'ananas',
    '🍍 plat viande 30 facile 2 poele 2',
    'Échine de porc 300, Ananas 0.25, Paprika, Cumin, Ail 1, Tortilla de blé 4, Oignon rouge 0.5, Coriandre 1, Citron vert 1, Huile de tournesol, Sel',
    `Couper les 300 g d'échine en fines lanières de 5 mm.
     Éplucher la gousse d'ail et la râper. Mélanger le porc avec l'ail, 1 c. à c. de paprika, 1 c. à c. de cumin et du sel.
     Couper le quart d'ananas en petits dés d'1 cm. Éplucher le demi-oignon rouge et l'émincer très finement.
     Chauffer 1 c. à s. d'huile dans une grande poêle à feu vif et saisir le porc 6 minutes : il doit être bien doré.
     Ajouter l'ananas et le laisser caraméliser 3 minutes en remuant.
     Réchauffer les 4 tortillas 30 secondes par face dans une poêle sèche.
     Garnir de porc à l'ananas, d'oignon, de coriandre, et arroser de jus de citron vert.`,
  ),
  recipe(
    'Nachos gratinés au bœuf',
    '🧀 plat viande 25 facile 2 four,poele 2',
    'Tortilla de blé 4, Steak haché 200, Haricots rouges 1, Tomates concassées 0.5, Cheddar 120, Cumin, Avocat 1, Crème fraîche 50, Huile d\'olive, Sel',
    `Préchauffer le four à 200 °C.
     Couper chaque tortilla en 8 triangles. Les étaler sur une plaque, les badigeonner légèrement d'huile d'olive et saler.
     Les cuire 8 minutes : elles doivent être dorées et croustillantes comme des chips.
     Pendant ce temps, chauffer une poêle à feu vif et faire dorer les 200 g de viande hachée 5 minutes avec 1 c. à c. de cumin et du sel, en l'émiettant.
     Ajouter les haricots rouges égouttés et rincés et la demi-boîte de tomates concassées, et cuire 8 minutes : la sauce doit épaissir.
     Râper les 120 g de cheddar. Rassembler les chips dans un plat à four, les couvrir de sauce à la viande puis de cheddar.
     Gratiner 6 minutes : le fromage doit être fondu et bouillonnant.
     Servir avec l'avocat coupé en dés et 50 g de crème fraîche.`,
  ),
  recipe(
    'Moussaka',
    '🍆 plat viande 90 moyen 2 four,poele 4',
    'Aubergine 3, Steak haché 400, Oignon 1, Ail 2, Tomates concassées 1, Cannelle, Beurre 40, Farine 40, Lait 500, Parmesan 40, Huile d\'olive, Sel, Poivre',
    `Préchauffer le four à 200 °C.
     Couper les 3 aubergines en tranches d'1 cm dans la longueur. Les badigeonner d'huile d'olive des deux côtés, saler, et les rôtir 20 minutes sur des plaques : elles doivent être tendres et dorées.
     Pendant ce temps, éplucher l'oignon et les 2 gousses d'ail et les hacher.
     Dans une poêle à feu moyen avec un filet d'huile, faire revenir l'oignon et l'ail 3 minutes, puis ajouter les 400 g de viande hachée et la faire dorer 5 minutes en l'émiettant.
     Ajouter la boîte de tomates concassées, ½ c. à c. de cannelle, du sel et du poivre, et mijoter 15 minutes : la sauce doit être épaisse.
     Béchamel : faire fondre 40 g de beurre dans une casserole, ajouter 40 g de farine et fouetter 1 minute. Verser les 500 ml de lait petit à petit en fouettant, puis cuire 5 minutes jusqu'à ce qu'elle nappe. Hors du feu, ajouter 40 g de parmesan râpé, saler et poivrer.
     Baisser le four à 180 °C. Dans un plat, alterner une couche d'aubergines, la viande, puis le reste des aubergines. Couvrir de béchamel.
     Cuire 40 minutes : le dessus doit être bien doré. Laisser reposer 15 minutes avant de couper.`,
  ),
  recipe(
    'Souvlaki de porc & tzatziki',
    '🥙 plat viande 30 facile 2 poele 2',
    'Échine de porc 300, Citron 1, Origan, Ail 2, Yaourt grec 150, Concombre 0.5, Menthe 1, Pain pita 2, Tomate 1, Oignon rouge 0.5, Huile d\'olive, Sel',
    `Couper les 300 g d'échine en cubes de 2,5 cm.
     Éplucher les 2 gousses d'ail et les râper. Mélanger le porc avec le jus du citron, 1 c. à c. d'origan, la moitié de l'ail, 1 c. à s. d'huile d'olive et du sel. Laisser mariner au moins 15 minutes.
     Tzatziki : râper le demi-concombre, le presser dans les mains pour retirer l'eau, puis le mélanger aux 150 g de yaourt grec avec le reste de l'ail, la menthe ciselée et une pincée de sel.
     Couper la tomate en dés et le demi-oignon rouge en fines lamelles.
     Chauffer une poêle à feu vif et saisir le porc égoutté 8 minutes en le retournant : il doit être doré de tous côtés et cuit à cœur.
     Réchauffer les pitas 30 secondes par face dans la poêle.
     Garnir les pitas de porc, de tomate, d'oignon et de tzatziki.`,
  ),
  recipe(
    'Kebab maison au poulet',
    '🥙 plat volaille 35 facile 1 four 2',
    'Cuisse de poulet 3, Yaourt nature 1, Paprika, Cumin, Ail 1, Pain pita 2, Salade verte 0.25, Tomate 1, Oignon rouge 0.5, Mayonnaise, Frites surgelées 300, Sel',
    `Désosser les 3 cuisses en incisant le long de l'os et retirer la peau.
     Éplucher la gousse d'ail et la râper. Mélanger les deux tiers du yaourt avec 1 c. à c. de paprika, 1 c. à c. de cumin, l'ail et du sel. Y enrober le poulet et laisser mariner au moins 20 minutes.
     Préchauffer le four à 220 °C.
     Étaler le poulet sur une plaque couverte de papier cuisson, et les 300 g de frites sur une autre plaque.
     Rôtir 25 minutes : le poulet doit être doré et grillé sur les bords.
     L'émincer finement au couteau, comme une viande de kebab.
     Sauce blanche : mélanger 3 c. à s. de mayonnaise avec le reste du yaourt et une pincée de sel.
     Couper la tomate en rondelles, le demi-oignon rouge en lamelles fines et la salade en lanières. Garnir les pitas réchauffées de poulet, de crudités et de sauce, et servir avec les frites.`,
  ),
  recipe(
    'Tajine d\'agneau aux pruneaux',
    '🍑 plat viande 120 moyen 3 casserole 4',
    'Épaule d\'agneau 800, Pruneaux 150, Oignon 2, Miel 20, Cannelle, Ras el hanout, Amandes effilées 30, Semoule 300, Huile d\'olive, Sel',
    `Couper les 800 g d'épaule d'agneau en morceaux de 4 cm en retirant l'excès de gras.
     Éplucher les 2 oignons et les émincer.
     Chauffer 2 c. à s. d'huile d'olive dans une cocotte à feu moyen-vif et dorer l'agneau en 2 fois, 5 minutes par fournée. Ajouter les oignons et cuire 5 minutes.
     Ajouter 1 c. à c. de cannelle, 2 c. à c. de ras el hanout et du sel, puis 40 cl d'eau.
     Couvrir et cuire 1 h 30 à feu doux : la viande doit être fondante.
     Ajouter les 150 g de pruneaux et 20 g de miel, et cuire 15 minutes à découvert : la sauce doit devenir sirupeuse.
     Pendant ce temps, verser les 300 g de semoule dans un saladier avec un filet d'huile et du sel, couvrir de 300 ml d'eau bouillante, couvrir 5 minutes et égrener. Griller les 30 g d'amandes effilées 2 minutes à sec dans une poêle.
     Servir le tajine parsemé d'amandes, avec la semoule.`,
  ),
  recipe(
    'Couscous de légumes',
    '🥕 plat vege 50 facile 1 casserole 4',
    'Carotte 3, Courgette 2, Navet 2, Oignon 1, Pois chiches 1, Concentré de tomate 30, Ras el hanout, Raisins secs 30, Semoule 300, Beurre 20, Harissa, Huile d\'olive, Sel',
    `Éplucher l'oignon et l'émincer. Éplucher les 3 carottes et les 2 navets et les couper en tronçons de 4 cm.
     Chauffer 2 c. à s. d'huile d'olive dans un grand faitout à feu moyen et faire revenir l'oignon 3 minutes.
     Ajouter 30 g de concentré de tomate et 2 c. à c. de ras el hanout et remuer 1 minute.
     Ajouter carottes et navets, couvrir d'1,5 litre d'eau, saler et cuire 25 minutes à frémissements.
     Couper les 2 courgettes en tronçons de 4 cm, puis en deux. Les ajouter avec les pois chiches égouttés et les 30 g de raisins secs, et cuire 15 minutes : tous les légumes doivent être fondants.
     Verser les 300 g de semoule dans un saladier avec 20 g de beurre en morceaux et une pincée de sel, couvrir de 300 ml de bouillon bouillant prélevé dans le faitout, couvrir 5 minutes et égrener à la fourchette.
     Servir la semoule avec les légumes et le bouillon, et la harissa à part.`,
  ),
  recipe(
    'Risotto au poulet & petits pois',
    '🍚 plat volaille 35 moyen 2 casserole 2',
    'Riz arborio 160, Blanc de poulet 1, Petits pois surgelés 120, Oignon 1, Vin blanc 80, Bouillon cube 1, Parmesan 40, Beurre 25, Sel, Poivre',
    `Dissoudre le cube de bouillon dans 75 cl d'eau et le garder chaud à feu très doux.
     Couper le blanc de poulet en dés d'1,5 cm. Éplucher l'oignon et le hacher finement.
     Faire fondre 10 g de beurre dans une grande casserole à feu moyen-vif et dorer le poulet 5 minutes. Le réserver.
     Dans la même casserole, à feu moyen, faire suer l'oignon 3 minutes.
     Ajouter les 160 g de riz arborio et remuer 2 minutes : les grains deviennent translucides sur les bords.
     Verser 80 ml de vin blanc et remuer jusqu'à absorption.
     Ajouter le bouillon chaud louche par louche en remuant, en attendant que chaque louche soit absorbée, pendant 18 minutes. Ajouter les 120 g de petits pois et le poulet pour les 5 dernières minutes.
     Hors du feu, incorporer le reste du beurre (15 g) et 40 g de parmesan râpé. Couvrir 2 minutes, poivrer et servir : le risotto doit être crémeux et coulant.`,
  ),
  recipe(
    'Pâtes alla norma',
    '🍆 plat vege 30 facile 1 poele,casserole 2',
    'Penne 200, Aubergine 1, Tomates concassées 1, Ail 1, Basilic 1, Ricotta 60, Huile d\'olive, Sel',
    `Couper l'aubergine en cubes de 2 cm.
     Chauffer 3 c. à s. d'huile d'olive dans une grande poêle à feu moyen-vif et dorer l'aubergine 8 minutes en remuant : elle doit être dorée et fondante. Saler.
     Éplucher la gousse d'ail et la hacher. L'ajouter 1 minute, puis verser la boîte de tomates concassées et mijoter 10 minutes à feu doux.
     Pendant ce temps, cuire les 200 g de penne dans une grande casserole d'eau bouillante salée, puis les égoutter.
     Mélanger les pâtes à la sauce.
     Servir avec une cuillère de ricotta (60 g au total) et des feuilles de basilic.`,
  ),
  recipe(
    'Saltimbocca de dinde',
    '🍃 plat volaille 25 facile 2 poele 2',
    'Escalope de dinde 2, Jambon cru 2, Vin blanc 50, Beurre 20, Pomme de terre 400, Huile d\'olive, Sel, Poivre',
    `Éplucher les 400 g de pommes de terre et les couper en dés d'1,5 cm. Les rincer et les sécher.
     Chauffer 2 c. à s. d'huile d'olive dans une poêle à feu moyen, ajouter les pommes de terre salées, couvrir et cuire 20 minutes en remuant toutes les 3 minutes : elles doivent être dorées et tendres. Les garder au chaud.
     Si les 2 escalopes sont épaisses, les aplatir entre deux feuilles de papier cuisson à 5 mm. Les poivrer (pas de sel : le jambon l'est).
     Couvrir chaque escalope d'une tranche de jambon cru et la maintenir avec un cure-dent piqué comme une épingle.
     Faire fondre 20 g de beurre dans une autre poêle à feu moyen-vif. Dorer les escalopes 2 minutes côté jambon, puis 2 minutes de l'autre côté.
     Verser 50 ml de vin blanc et laisser réduire 1 minute en arrosant la viande : la sauce devient sirupeuse.
     Retirer les cure-dents et servir avec les pommes de terre, nappé de sauce.`,
  ),
  recipe(
    'Minestrone',
    '🥣 plat vege 45 facile 1 casserole 4',
    'Carotte 2, Courgette 1, Céleri 1, Oignon 1, Haricots blancs 1, Tomates concassées 1, Coquillettes 80, Bouillon cube 1, Pesto 40, Parmesan 30, Huile d\'olive, Sel',
    `Éplucher l'oignon et les 2 carottes. Couper l'oignon, les carottes et la branche de céleri en petits dés d'1 cm.
     Chauffer 2 c. à s. d'huile d'olive dans une grande casserole à feu moyen et faire revenir ces légumes 5 minutes en remuant.
     Ajouter la boîte de tomates concassées, 1,2 litre d'eau et le cube de bouillon émietté. Cuire 15 minutes à frémissements.
     Pendant ce temps, couper la courgette en dés d'1 cm. Égoutter et rincer les haricots blancs.
     Ajouter la courgette, les haricots et les 80 g de coquillettes, et cuire encore 12 minutes : les pâtes doivent être tendres. Saler.
     Servir dans des bols avec une cuillère de pesto (40 g au total) et du parmesan râpé (30 g).`,
  ),
  recipe(
    'Lasagnes épinards & ricotta',
    '🥬 plat vege 70 moyen 2 four 4',
    'Feuilles de lasagne 250, Épinards surgelés 500, Ricotta 250, Mozzarella 1, Coulis de tomate 400, Parmesan 50, Ail 1, Muscade, Sel, Poivre',
    `Préchauffer le four à 180 °C.
     Faire décongeler les 500 g d'épinards (au micro-ondes ou la veille au frais), puis les presser fort entre les mains pour retirer l'eau.
     Éplucher la gousse d'ail et la râper.
     Mélanger les épinards avec les 250 g de ricotta, l'ail, un peu de muscade râpée, du sel et du poivre.
     Étaler un peu de coulis de tomate au fond d'un plat à four.
     Alterner : feuilles de lasagne, farce aux épinards, coulis. Faire 3 couches et finir par des feuilles couvertes de coulis (400 g au total).
     Couvrir de la mozzarella en tranches fines et de 50 g de parmesan râpé.
     Cuire 40 minutes : la pointe d'un couteau doit traverser les feuilles sans résistance. Laisser reposer 10 minutes avant de couper.`,
  ),
  recipe(
    'Pizza quatre fromages',
    '🍕 plat vege 25 facile 2 four 2',
    'Pâte à pizza 1, Crème fraîche 60, Mozzarella 1, Roquefort 40, Bûche de chèvre 50, Parmesan 20, Origan',
    `Préchauffer le four à sa température maximale avec la plaque à l'intérieur.
     Égoutter la mozzarella et la couper en dés. Émietter les 40 g de roquefort. Couper les 50 g de chèvre en rondelles. Râper les 20 g de parmesan.
     Dérouler la pâte sur une feuille de papier cuisson et la couvrir de 60 g de crème fraîche, en laissant 1 cm de bord.
     Répartir les quatre fromages de façon régulière, en alternant, et saupoudrer d'origan.
     Faire glisser la pizza avec son papier sur la plaque chaude.
     Cuire 10 à 12 minutes : la pâte doit être dorée et les fromages fondus et bouillonnants.`,
  ),
  recipe(
    'Patatas bravas & chorizo',
    '🌶️ plat viande 35 facile 1 four,airfryer,casserole 2',
    'Pomme de terre 600, Chorizo 80, Coulis de tomate 150, Paprika, Piment, Ail 1, Mayonnaise, Huile d\'olive, Sel',
    `Préchauffer le four à 220 °C (ou l'airfryer à 200 °C).
     Éplucher les 600 g de pommes de terre et les couper en cubes de 2,5 cm. Les rincer et les sécher.
     Les enrober de 2 c. à s. d'huile d'olive, 1 c. à c. de paprika et du sel, puis les étaler en une couche.
     Rôtir 30 minutes au four (20 minutes à l'airfryer), en remuant à mi-cuisson : elles doivent être dorées et croustillantes.
     Retirer la peau des 80 g de chorizo, le couper en dés d'1 cm et l'ajouter les 5 dernières minutes.
     Sauce : éplucher la gousse d'ail et la hacher. Dans une petite casserole, chauffer 150 g de coulis de tomate avec la moitié de l'ail, ½ c. à c. de paprika et une pincée de piment, et laisser réduire 5 minutes : elle doit être épaisse.
     Mélanger 3 c. à s. de mayonnaise avec le reste de l'ail.
     Servir les pommes de terre nappées de sauce tomate, avec la mayonnaise à l'ail.`,
  ),
  recipe(
    'Goulash de bœuf',
    '🥘 plat viande 120 moyen 2 casserole 4',
    'Bœuf à braiser 800, Oignon 3, Poivron 1, Paprika, Cumin, Concentré de tomate 30, Pomme de terre 500, Bouillon cube 1, Crème fraîche 50, Huile de tournesol, Sel',
    `Couper les 800 g de bœuf en cubes de 4 cm et les éponger.
     Chauffer 2 c. à s. d'huile dans une cocotte à feu vif et dorer la viande en 3 fois, 4 minutes par fournée : chaque face doit être bien brune. La réserver.
     Éplucher les 3 oignons et les émincer finement. Les faire fondre 10 minutes à feu moyen dans la cocotte, en grattant les sucs du fond : ils doivent être dorés et tendres.
     Ajouter 2 c. à s. de paprika, 1 c. à c. de cumin et 30 g de concentré de tomate, et remuer 1 minute.
     Remettre la viande, verser 75 cl d'eau chaude avec le cube de bouillon émietté, et saler.
     Couvrir et cuire 1 h 30 à feu doux : la viande doit être presque fondante.
     Épépiner le poivron et le couper en lanières. Éplucher les 500 g de pommes de terre et les couper en cubes de 3 cm. Les ajouter et poursuivre 25 minutes à couvert.
     Servir dans des assiettes creuses avec une cuillère de crème fraîche (50 g au total).`,
  ),
  recipe(
    'Choucroute garnie',
    '🥬 plat viande 75 facile 2 casserole 4',
    'Choucroute crue 1000, Saucisse de Strasbourg 4, Saucisse de Morteau 1, Lardons fumés 200, Pomme de terre 800, Oignon 1, Vin blanc 200, Laurier, Baies de genièvre, Beurre 20',
    `Rincer le kilo de choucroute crue dans une passoire sous l'eau froide, puis la presser fort entre les mains pour l'essorer : elle sera moins acide.
     Éplucher l'oignon et l'émincer.
     Dans une grande cocotte, faire fondre 20 g de beurre à feu moyen et faire revenir l'oignon 3 minutes.
     Ajouter la choucroute en l'aérant à la fourchette, puis les 200 g de lardons, la saucisse de Morteau piquée à la fourchette, 200 ml de vin blanc, 2 feuilles de laurier et 6 baies de genièvre.
     Couvrir et cuire 45 minutes à feu doux. Ajouter un peu d'eau si ça attache.
     Éplucher les 800 g de pommes de terre et les couper en deux. Les enfoncer dans la choucroute et cuire 25 minutes de plus.
     Ajouter les 4 saucisses de Strasbourg pour les 10 dernières minutes, juste pour les réchauffer (elles éclatent si ça bout).
     Couper la Morteau en tranches épaisses et servir le tout dans un grand plat.`,
  ),
  recipe(
    'Curry de poisson au lait de coco',
    '🐟 plat poisson 25 facile 2 poele,casserole 2',
    'Cabillaud 300, Lait de coco 250, Tomate 2, Oignon 1, Ail 1, Gingembre frais 10, Curry, Curcuma, Riz 150, Coriandre 1, Citron vert 1, Huile de tournesol, Sel',
    `Cuire 150 g de riz dans une grande casserole d'eau bouillante salée, puis l'égoutter.
     Éplucher l'oignon et l'émincer. Éplucher la gousse d'ail et gratter la peau des 10 g de gingembre, puis les râper.
     Couper les 2 tomates en dés d'1 cm.
     Chauffer 1 c. à s. d'huile dans une poêle à feu moyen et faire revenir l'oignon 4 minutes, puis l'ail, le gingembre, 1 c. à c. de curry et ½ c. à c. de curcuma 1 minute.
     Ajouter les tomates et 250 ml de lait de coco, saler et laisser réduire 8 minutes : la sauce épaissit.
     Couper les 300 g de cabillaud en gros morceaux de 4 cm et les poser dans la sauce sans remuer.
     Couvrir et cuire 6 minutes à feu doux : le poisson doit être nacré et se détacher en lamelles.
     Arroser de jus de citron vert, parsemer de coriandre et servir avec le riz.`,
  ),
  recipe(
    'Poulet yassa',
    '🍋 plat volaille 60 moyen 1 casserole 4',
    'Cuisse de poulet 4, Oignon 5, Citron 3, Moutarde 40, Ail 2, Bouillon cube 1, Olives vertes 50, Riz 300, Huile de tournesol, Sel, Poivre',
    `Éplucher les 5 oignons et les émincer en fines demi-lunes. Éplucher les 2 gousses d'ail et les hacher.
     Dans un grand saladier, mélanger les oignons, l'ail, le jus des 3 citrons, 40 g de moutarde, du sel et du poivre. Y mettre les 4 cuisses de poulet et laisser mariner au moins 30 minutes (idéalement une nuit au frais).
     Égoutter les cuisses. Chauffer 2 c. à s. d'huile dans une cocotte à feu moyen-vif et les dorer 5 minutes par face. Les réserver.
     Égoutter les oignons en gardant la marinade, et les faire fondre 15 minutes à feu moyen dans la cocotte, en remuant : ils doivent être très tendres et dorés.
     Remettre le poulet, ajouter la marinade, 20 cl d'eau chaude avec le cube de bouillon et les 50 g d'olives vertes.
     Couvrir et cuire 25 minutes à feu doux : la viande doit se détacher de l'os.
     Pendant ce temps, cuire 300 g de riz dans une grande casserole d'eau bouillante salée et l'égoutter.
     Servir le poulet nappé d'oignons, avec le riz.`,
  ),
  recipe(
    'Rougail saucisses',
    '🌶️ plat viande 50 facile 1 casserole 4',
    'Saucisse 6, Tomate 5, Oignon 2, Ail 2, Gingembre frais 15, Curcuma, Piment, Riz 300, Huile de tournesol, Sel',
    `Piquer les 6 saucisses à la fourchette. Les plonger 5 minutes dans une casserole d'eau bouillante pour retirer l'excès de gras, puis les égoutter et les couper en rondelles d'1,5 cm.
     Éplucher les 2 oignons et les émincer. Éplucher les 2 gousses d'ail et gratter la peau des 15 g de gingembre, puis les hacher finement.
     Couper les 5 tomates en petits dés en gardant leur jus.
     Chauffer 1 c. à s. d'huile dans une cocotte à feu moyen-vif et faire dorer les rondelles de saucisse 5 minutes.
     Ajouter les oignons, l'ail et le gingembre et cuire 5 minutes à feu moyen.
     Ajouter les tomates, 1 c. à c. de curcuma et une pincée de piment (plus si on aime fort). Saler.
     Couvrir et mijoter 30 minutes à feu doux, en remuant de temps en temps : les tomates doivent fondre en sauce épaisse.
     Pendant ce temps, cuire 300 g de riz dans une grande casserole d'eau bouillante salée, et servir avec le rougail.`,
  ),
  recipe(
    'Jambalaya au poulet & chorizo',
    '🍤 plat volaille 45 moyen 2 casserole 4',
    'Blanc de poulet 2, Chorizo 100, Crevette 200, Riz 300, Poivron 1, Oignon 1, Céleri 1, Tomates concassées 1, Paprika, Bouillon cube 1, Huile d\'olive, Sel',
    `Couper les 2 blancs de poulet en cubes de 2 cm. Retirer la peau des 100 g de chorizo et le couper en rondelles.
     Éplucher l'oignon et le hacher. Épépiner le poivron et couper la branche de céleri en dés d'1 cm.
     Dissoudre le cube de bouillon dans 60 cl d'eau chaude.
     Chauffer 1 c. à s. d'huile d'olive dans une cocotte à feu moyen-vif et dorer le poulet et le chorizo 5 minutes. Les réserver.
     Dans la même cocotte, faire revenir l'oignon, le poivron et le céleri 5 minutes.
     Ajouter les 300 g de riz et 2 c. à c. de paprika et remuer 1 minute.
     Ajouter la boîte de tomates concassées et le bouillon, remettre la viande, saler, couvrir et cuire 18 minutes à feu doux.
     Décortiquer les 200 g de crevettes et les enfoncer dans le riz 5 minutes avant la fin. Laisser reposer 5 minutes à couvert avant de servir.`,
  ),

  // ---------------------------------------------------------------- mijotés & saison
  recipe(
    'Blanquette de poulet',
    '🍲 plat volaille 50 moyen 2 casserole 4',
    'Blanc de poulet 4, Carotte 3, Champignon de Paris 250, Oignon 1, Bouillon cube 1, Beurre 30, Farine 30, Crème fraîche 150, Citron 0.5, Riz 300, Sel',
    `Couper les 4 blancs de poulet en morceaux de 4 cm. Éplucher les 3 carottes et les couper en rondelles épaisses. Éplucher l'oignon et le couper en quatre.
     Dans une cocotte, porter 1 litre d'eau à ébullition avec le cube de bouillon. Ajouter le poulet, les carottes et l'oignon, et pocher 25 minutes à petits frémissements.
     Pendant ce temps, nettoyer les 250 g de champignons, les couper en quatre et les faire sauter 5 minutes dans une poêle avec une noix de beurre.
     Cuire 300 g de riz dans une grande casserole d'eau bouillante salée et l'égoutter.
     Égoutter le poulet et les carottes en gardant le bouillon (retirer l'oignon).
     Roux : dans la cocotte, faire fondre 30 g de beurre, ajouter 30 g de farine et fouetter 1 minute. Verser 50 cl de bouillon chaud petit à petit en fouettant, et cuire 5 minutes jusqu'à ce que la sauce nappe.
     Ajouter 150 g de crème fraîche, les champignons, le poulet et les carottes, et réchauffer 3 minutes sans bouillir.
     Finir d'un trait de jus de citron, saler et servir avec le riz.`,
  ),
  recipe(
    'Navarin d\'agneau aux légumes',
    '🐑 plat viande 100 moyen 3 casserole 4',
    'Épaule d\'agneau 800, Carotte 3, Navet 3, Pomme de terre 500, Oignon 2, Concentré de tomate 30, Farine 20, Bouillon cube 1, Thym, Laurier, Petits pois surgelés 150, Huile d\'olive, Sel',
    `Couper les 800 g d'épaule en morceaux de 4 cm. Éplucher les 2 oignons et les émincer.
     Chauffer 2 c. à s. d'huile d'olive dans une cocotte à feu vif et dorer l'agneau en 2 fois, 5 minutes par fournée. Remettre toute la viande avec les oignons et cuire 3 minutes.
     Saupoudrer de 20 g de farine, remuer 1 minute, puis ajouter 30 g de concentré de tomate.
     Couvrir à hauteur d'eau chaude avec le cube de bouillon émietté, ajouter du thym et une feuille de laurier, et saler.
     Couvrir et cuire 50 minutes à feu doux.
     Éplucher les 3 carottes, les 3 navets et les 500 g de pommes de terre, et les couper en morceaux de 3 cm. Les ajouter et poursuivre 30 minutes à couvert.
     Ajouter les 150 g de petits pois 10 minutes avant la fin.
     Retirer le thym et le laurier et servir : la viande doit être fondante et les légumes tendres.`,
  ),
  recipe(
    'Pot-au-feu',
    '🥩 plat viande 210 facile 2 casserole 6',
    'Bœuf à braiser 1200, Carotte 6, Poireau 3, Navet 4, Pomme de terre 800, Oignon 1, Clou de girofle, Laurier, Thym, Sel, Moutarde, Cornichons 50',
    `Mettre les 1,2 kg de bœuf dans une grande marmite et couvrir largement d'eau froide.
     Porter à ébullition, puis retirer à l'écumoire l'écume grise qui remonte pendant 10 minutes : le bouillon sera clair.
     Éplucher l'oignon et le piquer de 2 clous de girofle. L'ajouter avec 1 feuille de laurier, du thym et 1 c. à s. de gros sel.
     Cuire 2 heures à petits frémissements, à demi couvert.
     Éplucher les 6 carottes et les 4 navets et les couper en deux. Couper la racine et le vert foncé des 3 poireaux, les rincer et les ficeler en botte.
     Ajouter carottes, navets et poireaux et cuire 45 minutes.
     Pendant ce temps, éplucher les 800 g de pommes de terre et les cuire 25 minutes dans une casserole avec quelques louches de bouillon et de l'eau.
     Servir la viande tranchée avec les légumes, un bol de bouillon, de la moutarde, les cornichons et du gros sel.`,
  ),
  recipe(
    'Potée au chou',
    '🥬 plat viande 120 facile 1 casserole 6',
    'Chou vert 1, Lardons fumés 250, Saucisse de Morteau 1, Saucisse 4, Carotte 4, Navet 3, Pomme de terre 800, Oignon 1, Laurier, Thym, Poivre',
    `Couper le chou en 4 quartiers en gardant le trognon pour qu'ils tiennent. Les plonger 5 minutes dans une grande casserole d'eau bouillante, puis les égoutter : il sera plus digeste.
     Éplucher l'oignon et le couper en deux.
     Dans une grande cocotte, mettre les 250 g de lardons, la saucisse de Morteau piquée, l'oignon, le chou, 1 feuille de laurier et du thym. Couvrir d'eau.
     Porter à ébullition puis cuire 1 heure à frémissements, à couvert.
     Éplucher les 4 carottes et les 3 navets et les couper en gros morceaux. Les ajouter.
     Éplucher les 800 g de pommes de terre. 20 minutes après les carottes, ajouter les pommes de terre et les 4 saucisses piquées.
     Poursuivre 30 minutes : toutes les viandes doivent être cuites et les légumes fondants.
     Poivrer (le lard sale assez) et servir la Morteau en tranches avec les légumes et un peu de bouillon.`,
  ),
  recipe(
    'Carbonade flamande',
    '🍺 plat viande 180 moyen 2 casserole 4',
    'Bœuf à braiser 800, Oignon 3, Bière 500, Pain d\'épices 2, Moutarde, Sucre roux 15, Thym, Laurier, Frites surgelées 600, Beurre 20, Sel, Poivre',
    `Couper les 800 g de bœuf en morceaux de 5 cm et les éponger.
     Faire fondre 20 g de beurre dans une cocotte à feu vif et dorer la viande en 3 fois, 4 minutes par fournée. La réserver.
     Éplucher les 3 oignons et les émincer en fines demi-lunes.
     Les faire fondre 10 minutes à feu moyen dans la cocotte avec 15 g de sucre roux, en grattant le fond : ils doivent être dorés et caramélisés.
     Remettre la viande, verser les 500 ml de bière, ajouter du thym et une feuille de laurier, saler et poivrer.
     Tartiner les 2 tranches de pain d'épices de moutarde et les poser sur le dessus, moutarde vers le bas : elles fondent et épaississent la sauce.
     Couvrir et mijoter 2 h 30 à feu très doux, en remuant toutes les 30 minutes : la viande doit se défaire à la fourchette.
     Cuire les 600 g de frites au four ou à l'airfryer selon le paquet, et servir avec la carbonade.`,
  ),
  recipe(
    'Poulet au cidre & aux pommes',
    '🍏 plat volaille 50 facile 2 casserole,poele 4',
    'Cuisse de poulet 4, Cidre 400, Pomme 3, Échalote 2, Crème fraîche 100, Beurre 30, Thym, Pomme de terre 800, Sel, Poivre',
    `Éplucher les 2 échalotes et les émincer finement.
     Faire fondre 20 g de beurre dans une cocotte à feu moyen-vif et dorer les 4 cuisses de poulet 5 minutes par face, avec les échalotes les 3 dernières minutes.
     Verser les 400 ml de cidre, ajouter du thym, du sel et du poivre.
     Couvrir et cuire 30 minutes à feu doux.
     Pendant ce temps, éplucher les 800 g de pommes de terre, les couper en deux et les cuire 20 minutes à la vapeur ou dans une casserole d'eau salée.
     Éplucher les 3 pommes, les couper en 8 quartiers et retirer le cœur. Les dorer 6 minutes dans une poêle avec le reste du beurre (10 g), à feu moyen : elles doivent être dorées et encore fermes.
     Retirer les cuisses de la cocotte, ajouter 100 g de crème fraîche à la sauce et laisser réduire 3 minutes à feu vif.
     Servir le poulet nappé de sauce, avec les pommes poêlées et les pommes de terre.`,
  ),
  recipe(
    'Parmentier de poisson',
    '🐟 plat poisson 50 facile 2 casserole,four 4',
    'Cabillaud 500, Pomme de terre 1000, Lait 400, Beurre 40, Épinards surgelés 300, Gruyère râpé 60, Muscade, Sel, Poivre',
    `Éplucher le kilo de pommes de terre et les couper en morceaux de 4 cm. Les cuire 20 minutes dans une casserole d'eau froide salée portée à ébullition.
     Les égoutter et les écraser au presse-purée avec 40 g de beurre et 20 cl de lait chaud. Saler, poivrer et râper un peu de muscade.
     Pendant ce temps, porter le reste du lait (20 cl) à frémissement dans une casserole et y pocher les 500 g de cabillaud 6 minutes à feu doux. L'égoutter et l'émietter en retirant les arêtes.
     Faire décongeler les 300 g d'épinards et les presser fort entre les mains pour retirer l'eau. Les saler.
     Préchauffer le four à 200 °C.
     Dans un plat à gratin, étaler les épinards, puis le poisson émietté, puis la purée en lissant à la fourchette.
     Parsemer de 60 g de gruyère râpé et gratiner 20 minutes : le dessus doit être doré.`,
  ),
  recipe(
    'Gratin de poireaux au jambon',
    '🧄 plat viande 45 facile 1 casserole,four 2',
    'Poireau 4, Jambon blanc 4, Beurre 30, Farine 30, Lait 400, Gruyère râpé 60, Muscade, Sel, Poivre',
    `Couper la racine et le vert des 4 poireaux pour ne garder que les blancs (environ 15 cm). Les rincer en écartant les feuilles du haut.
     Les cuire 15 minutes dans une casserole d'eau bouillante salée : ils doivent être tendres. Les égoutter puis les presser doucement dans un torchon pour retirer l'eau.
     Béchamel : faire fondre 30 g de beurre dans une casserole, ajouter 30 g de farine et fouetter 1 minute. Verser 400 ml de lait froid petit à petit en fouettant, et cuire 5 minutes jusqu'à ce qu'elle nappe. Saler, poivrer, muscader.
     Préchauffer le four à 200 °C.
     Rouler chaque poireau dans une tranche de jambon et les serrer côte à côte dans un plat à gratin.
     Napper de béchamel et parsemer de 60 g de gruyère râpé.
     Gratiner 20 minutes : le dessus doit être doré.`,
  ),
  recipe(
    'Gratin de butternut au chèvre',
    '🎃 plat vege 55 facile 1 four 4',
    'Courge butternut 1, Bûche de chèvre 150, Crème liquide 200, Ail 1, Noix 30, Thym, Sel, Poivre',
    `Préchauffer le four à 190 °C.
     Couper les extrémités de la butternut, l'éplucher à l'économe, la couper en deux et retirer les graines.
     La trancher en fines tranches de 3 mm (à la mandoline si possible) : fines, elles cuisent en même temps que le gratin dore.
     Éplucher la gousse d'ail, la râper et la mélanger aux 200 ml de crème liquide avec du sel et du poivre.
     Disposer les tranches de butternut en les faisant se chevaucher dans un plat à gratin, et verser la crème par-dessus.
     Parsemer de thym, puis couvrir des 150 g de chèvre coupé en rondelles et des 30 g de noix concassées.
     Cuire 40 minutes : la pointe d'un couteau doit traverser la courge sans résistance et le chèvre être doré.`,
  ),
  recipe(
    'Velouté de butternut au lait de coco',
    '🥥 plat vege 35 facile 1 casserole 2',
    'Courge butternut 1, Oignon 1, Lait de coco 200, Gingembre frais 10, Curry, Bouillon cube 1, Coriandre 1, Sel',
    `Éplucher l'oignon et l'émincer. Gratter la peau des 10 g de gingembre et le râper.
     Éplucher la butternut, retirer les graines et couper la chair en cubes de 3 cm.
     Chauffer un filet d'huile dans une grande casserole à feu moyen et faire revenir l'oignon et le gingembre 3 minutes, sans colorer.
     Ajouter 1 c. à c. de curry et remuer 30 secondes.
     Ajouter la courge, la couvrir juste à hauteur d'eau et émietter le cube de bouillon.
     Cuire 25 minutes à frémissements : la courge doit s'écraser à la fourchette.
     Mixer longuement avec 200 ml de lait de coco jusqu'à obtenir un velouté lisse. Saler.
     Servir parsemé de coriandre ciselée.`,
  ),
  recipe(
    'Soupe de légumes d\'hiver',
    '🥣 plat vege 45 facile 1 casserole 4',
    'Carotte 3, Poireau 1, Navet 2, Céleri-rave 0.5, Pomme de terre 300, Oignon 1, Bouillon cube 1, Crème fraîche 50, Sel, Poivre',
    `Éplucher les 3 carottes, les 2 navets, le demi-céleri-rave (au couteau, sa peau est épaisse), les 300 g de pommes de terre et l'oignon.
     Couper le tout en morceaux de 3 cm. Couper la racine et le vert foncé du poireau, le rincer et l'émincer.
     Chauffer un filet d'huile dans une grande casserole à feu moyen et faire revenir tous les légumes 5 minutes en remuant.
     Couvrir de 1,5 litre d'eau et émietter le cube de bouillon.
     Cuire 35 minutes à frémissements : tous les légumes doivent s'écraser facilement.
     Mixer jusqu'à obtenir une soupe lisse, ajouter 50 g de crème fraîche, saler et poivrer.`,
  ),
  recipe(
    'Tarte aux poireaux',
    '🥧 plat vege 50 facile 1 poele,four 4',
    'Pâte brisée 1, Poireau 3, Œuf 3, Crème fraîche 200, Comté 80, Beurre 20, Muscade, Sel, Poivre',
    `Préchauffer le four à 180 °C.
     Dérouler la pâte brisée dans un moule à tarte avec son papier et la piquer à la fourchette.
     Couper la racine et le vert foncé des 3 poireaux, les fendre en deux et les rincer entre les feuilles. Les émincer en fines demi-rondelles de 5 mm.
     Faire fondre 20 g de beurre dans une poêle à feu doux et y faire fondre les poireaux 15 minutes à couvert, en remuant : ils doivent être tendres sans colorer. Saler.
     Battre les 3 œufs avec 200 g de crème fraîche, un peu de muscade, du sel et du poivre.
     Répartir les poireaux sur la pâte et verser l'appareil.
     Parsemer de 80 g de comté râpé.
     Cuire 35 minutes : la tarte doit être dorée et ne plus trembler au centre.`,
  ),
  recipe(
    'Quiche aux légumes du soleil',
    '🥧 plat vege 55 facile 1 poele,four 4',
    'Pâte brisée 1, Courgette 1, Poivron 1, Tomate cerise 150, Œuf 3, Crème fraîche 200, Feta 80, Herbes de Provence, Huile d\'olive, Sel, Poivre',
    `Préchauffer le four à 180 °C.
     Dérouler la pâte brisée dans un moule à tarte avec son papier et la piquer à la fourchette.
     Couper la courgette et le poivron épépiné en dés d'1 cm.
     Chauffer 1 c. à s. d'huile d'olive dans une poêle à feu moyen-vif et faire revenir les légumes 8 minutes : ils doivent rendre leur eau et dorer légèrement. Saler.
     Couper les 150 g de tomates cerises en deux. Couper les 80 g de feta en dés.
     Battre les 3 œufs avec 200 g de crème fraîche, 1 c. à c. d'herbes de Provence, du sel et du poivre.
     Répartir les légumes, les tomates (face coupée vers le haut) et la feta sur la pâte, puis verser l'appareil.
     Cuire 35 minutes : la quiche doit être dorée et ne plus trembler au centre.`,
  ),
  recipe(
    'Salade de pâtes méditerranéenne',
    '🥗 plat vege 20 facile 1 casserole 2',
    'Penne 180, Tomate cerise 200, Concombre 0.5, Olives noires 40, Feta 100, Tomates séchées 40, Basilic 1, Vinaigre balsamique, Huile d\'olive, Sel',
    `Cuire les 180 g de penne dans une grande casserole d'eau bouillante salée le temps indiqué sur le paquet. Les égoutter et les rincer à l'eau froide.
     Couper les 200 g de tomates cerises en deux. Couper le demi-concombre en dés d'1 cm. Couper les 40 g de tomates séchées en lanières.
     Couper les 100 g de feta en dés d'1 cm.
     Mélanger 1 c. à s. de vinaigre balsamique et 3 c. à s. d'huile d'olive avec une pincée de sel.
     Dans un saladier, mélanger les pâtes, les légumes, les 40 g d'olives noires, la feta et la vinaigrette.
     Ajouter les feuilles de basilic déchirées au moment de servir.`,
  ),
  recipe(
    'Salade de riz au thon',
    '🥗 plat poisson 25 facile 1 casserole 2',
    'Riz 150, Thon en boîte 1, Maïs en boîte 0.5, Tomate 2, Œuf 2, Poivron 0.5, Olives vertes 30, Mayonnaise, Vinaigre de vin, Huile d\'olive, Sel',
    `Cuire 150 g de riz dans une grande casserole d'eau bouillante salée, puis l'égoutter, le rincer à l'eau froide et l'égoutter de nouveau.
     Cuire les 2 œufs 10 minutes dans une casserole d'eau bouillante, les refroidir dans de l'eau froide et les écaler.
     Couper les 2 tomates, le demi-poivron épépiné et les œufs en dés d'1 cm.
     Égoutter le thon et l'émietter. Égoutter la demi-boîte de maïs.
     Sauce : mélanger 1 c. à s. de vinaigre de vin, 2 c. à s. d'huile d'olive, 1 c. à s. de mayonnaise et du sel.
     Dans un saladier, mélanger le riz froid, le thon, le maïs, les légumes, les œufs et les 30 g d'olives vertes avec la sauce. Servir frais.`,
  ),
  recipe(
    'Salade de quinoa, avocat & crevettes',
    '🥑 plat poisson 25 facile 2 casserole 2',
    'Quinoa 120, Crevette 200, Avocat 1, Tomate cerise 150, Maïs en boîte 0.5, Coriandre 1, Citron vert 1, Huile d\'olive, Sel',
    `Rincer 120 g de quinoa et le cuire dans 240 ml d'eau salée, 12 minutes à feu doux et à couvert. Le laisser gonfler 5 minutes, puis l'étaler dans un plat pour qu'il tiédisse.
     Décortiquer les 200 g de crevettes cuites.
     Ouvrir l'avocat, retirer le noyau et couper la chair en dés d'1,5 cm. Couper les 150 g de tomates cerises en deux. Égoutter la demi-boîte de maïs.
     Ciseler la coriandre.
     Mélanger le jus du citron vert avec 2 c. à s. d'huile d'olive et du sel.
     Dans un saladier, mélanger le quinoa, les crevettes, l'avocat, les tomates, le maïs et la coriandre avec la sauce. Servir frais.`,
  ),
  recipe(
    'Asperges vertes, œuf mollet & parmesan',
    '🌱 plat vege 20 facile 2 casserole 2',
    'Asperge verte 2, Œuf 4, Parmesan 30, Pain de campagne 2, Beurre 10, Huile d\'olive, Sel, Poivre',
    `Couper le bout dur des asperges (casser chaque tige à la main : elle se rompt d'elle-même là où elle devient tendre).
     Les cuire 6 minutes dans une grande casserole d'eau bouillante salée : elles doivent rester croquantes et vert vif. Les égoutter.
     Pendant ce temps, cuire les 4 œufs exactement 6 minutes dans une autre casserole d'eau bouillante, les plonger dans l'eau très froide 2 minutes, puis les écaler délicatement.
     Griller les 2 tranches de pain et les beurrer légèrement (10 g), puis les couper en mouillettes.
     Disposer les asperges dans les assiettes et poser les œufs par-dessus. Les ouvrir au couteau : le jaune doit couler sur les asperges.
     Ajouter des copeaux de parmesan (30 g, taillés à l'économe), un filet d'huile d'olive, du sel et du poivre.
     Servir avec les mouillettes pour tremper dans le jaune.`,
  ),
  recipe(
    'Melon, jambon cru & mozzarella',
    '🍈 plat viande 10 facile 2 sans-cuisson 2',
    'Melon 1, Jambon cru 4, Mozzarella 1, Roquette 40, Basilic 1, Huile d\'olive, Poivre',
    `Couper le melon en deux et retirer les graines à la cuillère.
     Couper chaque moitié en 4 tranches, puis passer le couteau entre la chair et la peau pour la retirer.
     Égoutter la mozzarella et la déchirer en morceaux.
     Disposer sur deux assiettes les tranches de melon, les 4 tranches de jambon cru froissées, la mozzarella et les 40 g de roquette.
     Arroser d'un filet d'huile d'olive, poivrer et parsemer de feuilles de basilic.`,
  ),
  recipe(
    'Salade caprese',
    '🍅 plat vege 10 facile 2 sans-cuisson 2',
    'Tomate 4, Mozzarella 2, Basilic 1, Vinaigre balsamique, Huile d\'olive, Sel, Poivre, Pain de campagne 2',
    `Couper les 4 tomates en tranches de 5 mm en retirant le pédoncule.
     Égoutter les 2 mozzarellas et les couper en tranches de même épaisseur.
     Les alterner sur un plat en les faisant se chevaucher, en glissant une feuille de basilic entre chaque.
     Assaisonner d'un filet d'huile d'olive, d'un trait de vinaigre balsamique, de sel et de poivre.
     Servir avec les tranches de pain grillées.`,
  ),
  recipe(
    'Tian de légumes',
    '🍅 plat vege 60 facile 1 poele,four 4',
    'Courgette 2, Tomate 4, Aubergine 1, Oignon 1, Ail 2, Thym, Huile d\'olive, Sel, Poivre',
    `Préchauffer le four à 180 °C.
     Éplucher l'oignon et l'émincer finement. Le faire fondre 5 minutes à feu doux dans une poêle avec 1 c. à s. d'huile d'olive, puis l'étaler au fond d'un plat à gratin.
     Couper les 2 courgettes, l'aubergine et les 4 tomates en rondelles de 5 mm, en choisissant des légumes de diamètre proche.
     Les disposer debout dans le plat, en les alternant et en les serrant bien (courgette, tomate, aubergine…).
     Éplucher les 2 gousses d'ail et les émincer finement. Les glisser entre les rondelles.
     Parsemer de thym, saler, poivrer et arroser d'un bon filet d'huile d'olive (3 c. à s.).
     Cuire 50 minutes : les légumes doivent être fondants et légèrement grillés sur le dessus. Couvrir de papier aluminium si le dessus colore trop vite.`,
  ),
  recipe(
    'Brandade de cabillaud',
    '🐟 plat poisson 50 facile 2 casserole,four 4',
    'Cabillaud 500, Pomme de terre 800, Lait 300, Ail 2, Huile d\'olive 80, Persil 1, Chapelure 20, Sel, Poivre',
    `Éplucher les 2 gousses d'ail et les couper en deux.
     Dans une casserole, porter les 300 ml de lait à frémissement avec l'ail. Y pocher les 500 g de cabillaud 8 minutes à feu doux. L'égoutter en gardant le lait, et l'émietter en retirant les arêtes.
     Éplucher les 800 g de pommes de terre, les couper en morceaux et les cuire 20 minutes dans une casserole d'eau salée.
     Les égoutter et les écraser avec l'ail du lait, puis incorporer petit à petit le lait de cuisson et 80 ml d'huile d'olive en mélangeant : la purée doit être souple.
     Ajouter le poisson émietté et le persil haché, saler et poivrer.
     Préchauffer le four à 200 °C.
     Verser la brandade dans un plat à gratin, parsemer de 20 g de chapelure et d'un filet d'huile.
     Gratiner 15 minutes : le dessus doit être doré.`,
  ),
  recipe(
    'Colin pané & purée de carottes',
    '🐟 plat poisson 30 facile 1 poele,casserole 2',
    'Filet de colin 300, Farine 30, Œuf 1, Chapelure 50, Carotte 5, Pomme de terre 200, Beurre 30, Cumin, Huile de tournesol, Sel',
    `Éplucher les 5 carottes et la pomme de terre (200 g) et les couper en morceaux de 3 cm.
     Les cuire 20 minutes dans une casserole d'eau salée : elles doivent être très tendres.
     Les égoutter et les mixer (ou écraser au presse-purée) avec 30 g de beurre, une pincée de cumin et du sel, jusqu'à une purée lisse.
     Pendant ce temps, couper les 300 g de colin en 2 portions, les éponger et les saler.
     Préparer trois assiettes : 30 g de farine, l'œuf battu, 50 g de chapelure.
     Passer le poisson dans la farine (tapoter), l'œuf, puis la chapelure en appuyant.
     Chauffer un fond d'huile (3 mm) dans une poêle à feu moyen et dorer le poisson 3 minutes par face : la panure doit être dorée et le poisson se détacher en lamelles.
     L'égoutter sur du papier absorbant et servir avec la purée.`,
  ),

  // ---------------------------------------------------------------- express
  recipe(
    'Wrap thon & crudités',
    '🌯 plat poisson 10 facile 1 sans-cuisson 2',
    'Tortilla de blé 2, Thon en boîte 1, Fromage frais 60, Carotte 1, Salade verte 0.25, Concombre 0.5, Citron 0.5, Poivre',
    `Égoutter le thon et l'émietter. Le mélanger avec les 60 g de fromage frais, le jus du demi-citron et du poivre.
     Éplucher la carotte et la râper. Couper le demi-concombre en fins bâtonnets. Laver le quart de salade et le couper en lanières.
     Étaler le mélange au thon sur les 2 tortillas en laissant 2 cm de bord.
     Répartir les crudités sur le tiers bas.
     Replier les côtés vers le centre, puis rouler serré en partant du bas.
     Couper en deux en biais et servir.`,
  ),
  recipe(
    'Pâtes au citron & parmesan',
    '🍋 plat vege 15 facile 1 casserole 2',
    'Spaghetti 200, Citron 1, Parmesan 50, Beurre 30, Poivre, Sel',
    `Porter une grande casserole d'eau à ébullition et la saler.
     Laver le citron, râper finement son zeste (sans la peau blanche, amère) et presser son jus.
     Cuire les 200 g de spaghetti le temps indiqué sur le paquet. Garder une tasse d'eau de cuisson avant d'égoutter.
     Pendant ce temps, faire fondre 30 g de beurre à feu doux dans une grande poêle avec le zeste, 1 minute.
     Ajouter les pâtes, le jus de citron, 50 g de parmesan râpé et 4 c. à s. d'eau de cuisson.
     Mélanger vivement 1 minute hors du feu : la sauce doit devenir crémeuse et brillante. Ajouter de l'eau de cuisson si elle épaissit trop.
     Poivrer généreusement et servir aussitôt.`,
  ),
  recipe(
    'Tartines chèvre, miel & noix',
    '🍯 plat vege 15 facile 1 four,airfryer 2',
    'Pain de campagne 4, Bûche de chèvre 120, Miel 20, Noix 30, Thym, Roquette 50, Huile d\'olive',
    `Préchauffer le four à 200 °C (ou l'airfryer à 180 °C).
     Couper les 120 g de chèvre en rondelles d'1 cm avec un couteau trempé dans l'eau chaude.
     Les poser sur les 4 tranches de pain, parsemer de thym et arroser d'un filet de miel (20 g au total).
     Cuire 6 minutes : le chèvre doit être fondant et doré.
     Pendant ce temps, concasser grossièrement les 30 g de noix.
     Servir les tartines chaudes sur les 50 g de roquette, parsemées de noix et arrosées d'un filet d'huile d'olive.`,
  ),
  recipe(
    'Riz sauté aux crevettes & ananas',
    '🍍 plat poisson 20 facile 2 poele,casserole 2',
    'Riz 150, Crevette 200, Ananas 0.25, Œuf 2, Oignon nouveau 1, Petits pois surgelés 80, Sauce soja 30, Noix de cajou 30, Huile de tournesol',
    `Idéalement la veille, cuire 150 g de riz dans une casserole d'eau bouillante salée, l'égoutter et le garder au frais : un riz froid saute sans coller.
     Battre les 2 œufs. Chauffer 1 c. à c. d'huile dans une grande poêle à feu moyen et les brouiller 1 minute : ils doivent être juste pris. Les réserver.
     Couper le quart d'ananas en dés d'1 cm. Décortiquer les 200 g de crevettes si besoin.
     Chauffer 1 c. à s. d'huile à feu vif et faire sauter les crevettes, l'ananas et 80 g de petits pois 3 minutes : les crevettes doivent être roses.
     Ajouter le riz froid et le faire sauter 3 minutes en écrasant les mottes.
     Verser 30 g de sauce soja et remettre les œufs. Mélanger 1 minute.
     Ajouter l'oignon nouveau émincé et les 30 g de noix de cajou, et servir.`,
  ),
]
