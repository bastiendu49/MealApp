import { recipe } from './dsl'

/**
 * Plats que l'utilisateur aimait sur Jow, réécrits comme versions maison : mêmes idées de
 * plats, recettes et formulations à nous (pas de copie d'un service existant).
 */
export const JOW_FAVORITES = [
  recipe(
    'Poulet au curry & riz',
    '🍛 plat volaille 30 facile 1 poele,casserole 2',
    'Blanc de poulet 2, Oignon 1, Ail 1, Lait de coco 200, Curry, Concentré de tomate 15, Riz 150, Coriandre 1, Huile de tournesol, Sel',
    `Porter une grande casserole d'eau salée à ébullition et y cuire 150 g de riz le temps indiqué sur le paquet (10 à 12 minutes), puis l'égoutter.
     Pendant ce temps, couper les 2 blancs de poulet en cubes de 2 cm.
     Éplucher l'oignon, le couper en deux et l'émincer en fines demi-lunes. Éplucher la gousse d'ail et la hacher finement.
     Chauffer 1 c. à s. d'huile dans une poêle à feu moyen-vif et faire dorer les cubes de poulet 5 minutes en remuant : ils doivent être blancs à l'extérieur et légèrement colorés.
     Baisser à feu moyen, ajouter l'oignon et l'ail et cuire 3 minutes jusqu'à ce que l'oignon devienne translucide.
     Saupoudrer de 2 c. à c. de curry, ajouter 15 g de concentré de tomate et remuer 1 minute : les épices chauffent et libèrent leurs arômes.
     Verser 200 ml de lait de coco, saler, mélanger et laisser mijoter 10 minutes à feu doux, sans couvrir : la sauce doit épaissir et napper la cuillère.
     Effeuiller la coriandre et ciseler grossièrement les feuilles. Servir le curry sur le riz, parsemé de coriandre.`,
  ),
  recipe(
    'Poulet impérial aux poivrons & riz',
    '🥡 plat volaille 30 facile 2 poele,casserole 2',
    'Blanc de poulet 2, Poivron 2, Oignon 1, Ananas 0.25, Sauce soja, Ketchup, Miel, Vinaigre de cidre, Maïzena 10, Riz 150, Huile de tournesol',
    `Cuire 150 g de riz dans une grande casserole d'eau bouillante salée le temps indiqué sur le paquet, puis l'égoutter.
     Couper les 2 blancs de poulet en lanières d'1 cm de large.
     Épépiner les 2 poivrons et les couper en carrés de 2 cm. Éplucher l'oignon et le couper en morceaux de 2 cm. Couper le quart d'ananas en dés d'1,5 cm.
     Dans un bol, mélanger la sauce : 3 c. à s. de sauce soja, 2 c. à s. de ketchup, 1 c. à s. de miel et 1 c. à s. de vinaigre de cidre.
     Rouler les lanières de poulet dans 10 g de maïzena pour les enrober d'une fine couche.
     Chauffer 1 c. à s. d'huile dans une grande poêle à feu vif et saisir le poulet 4 à 5 minutes en le retournant : il doit être doré de tous côtés.
     Ajouter les poivrons, l'oignon et l'ananas et faire sauter 5 minutes à feu vif : les légumes restent un peu croquants.
     Verser la sauce et remuer 2 minutes : elle épaissit et devient brillante. Servir aussitôt avec le riz.`,
  ),
  recipe(
    'Croque-monsieur au four & salade',
    '🧀 plat viande 20 facile 1 four,airfryer 2',
    'Pain de mie 8, Jambon blanc 4, Gruyère râpé 80, Beurre 20, Crème fraîche 50, Salade verte 0.5, Vinaigre balsamique, Huile d\'olive',
    `Préchauffer le four à 200 °C (ou l'airfryer à 180 °C).
     Étaler 20 g de beurre ramolli en fine couche sur une face de chacune des 8 tranches de pain de mie.
     Poser 4 tranches face beurrée contre la plaque. Tartiner chacune d'une demi-cuillère à soupe de crème fraîche.
     Couvrir chaque tranche d'une tranche de jambon pliée à la taille du pain et d'une pincée de gruyère râpé, puis refermer avec une tranche de pain, face beurrée vers le haut.
     Étaler le reste de crème sur le dessus et parsemer du reste de gruyère (80 g au total).
     Cuire 10 minutes au four (8 minutes à l'airfryer) : le fromage doit être fondu et bien doré.
     Pendant ce temps, laver et essorer la demi-salade. Mélanger 1 c. à s. de vinaigre balsamique, 2 c. à s. d'huile d'olive et une pincée de sel, puis assaisonner la salade au dernier moment.
     Couper les croques en deux en diagonale et servir avec la salade.`,
  ),
  recipe(
    'Croque-madame au four',
    '🍳 plat viande 20 facile 1 four,poele 2',
    'Pain de mie 4, Jambon blanc 2, Comté 60, Œuf 2, Beurre 15, Salade verte 0.5, Huile d\'olive, Vinaigre de vin',
    `Préchauffer le four à 200 °C (ou l'airfryer à 180 °C).
     Râper les 60 g de comté.
     Beurrer avec 15 g de beurre une face des 4 tranches de pain de mie.
     Monter deux croques : une tranche de pain face beurrée vers le bas, une tranche de jambon pliée, un tiers du comté, puis une tranche de pain face beurrée vers le haut.
     Parsemer le dessus avec le reste de comté et cuire 8 minutes : le fromage doit être doré.
     Pendant ce temps, chauffer un filet d'huile dans une poêle à feu moyen-doux. Casser les 2 œufs et les cuire 3 à 4 minutes : le blanc doit être pris et le jaune encore coulant.
     Laver et essorer la demi-salade, puis l'assaisonner avec 1 c. à s. de vinaigre de vin, 2 c. à s. d'huile et une pincée de sel.
     Déposer un œuf au plat sur chaque croque et servir avec la salade.`,
  ),
  recipe(
    'Enchiladas poulet & courgette',
    '🌯 plat volaille 40 facile 2 poele,four 2',
    'Tortilla de blé 4, Blanc de poulet 2, Courgette 1, Oignon 1, Tomates concassées 1, Cumin, Paprika, Cheddar 100, Crème fraîche 50, Coriandre 1, Huile d\'olive, Sel',
    `Préchauffer le four à 200 °C.
     Éplucher l'oignon et le hacher en petits dés de 5 mm. Couper les 2 blancs de poulet en dés d'1 cm. Couper les bouts de la courgette et la tailler en dés d'1 cm.
     Chauffer 1 c. à s. d'huile d'olive dans une poêle à feu moyen et faire revenir l'oignon 3 minutes jusqu'à ce qu'il soit translucide.
     Ajouter le poulet et la courgette et cuire 8 minutes en remuant : le poulet doit être cuit et la courgette tendre.
     Assaisonner avec 1 c. à c. de cumin, 1 c. à c. de paprika et du sel, puis ajouter la moitié de la boîte de tomates concassées. Laisser réduire 3 minutes.
     Râper les 100 g de cheddar. Répartir la garniture au centre des 4 tortillas, les rouler serré et les poser côte à côte dans un plat à four, jointure en dessous.
     Napper du reste des tomates, puis de 50 g de crème fraîche, et parsemer de cheddar.
     Enfourner 15 minutes : le fromage doit être fondu et doré par endroits. Parsemer de feuilles de coriandre ciselées avant de servir.`,
  ),
  recipe(
    'Quesadillas poulet & fromage',
    '🫓 plat volaille 20 facile 1 poele 2',
    'Tortilla de blé 4, Blanc de poulet 1, Poivron 1, Maïs en boîte 0.5, Cheddar 120, Paprika, Crème fraîche 50, Huile de tournesol',
    `Couper le blanc de poulet en petits dés d'1 cm. Épépiner le poivron et le couper en fines lanières de 5 mm.
     Chauffer un filet d'huile dans une poêle à feu moyen-vif. Faire sauter le poulet et le poivron 6 minutes avec 1 c. à c. de paprika et une pincée de sel : le poulet doit être cuit à cœur.
     Égoutter la demi-boîte de maïs et l'ajouter à la poêle 1 minute, puis verser la garniture dans une assiette et essuyer la poêle.
     Râper les 120 g de cheddar.
     Sur une tortilla, étaler un quart du fromage, la moitié de la garniture, puis un autre quart du fromage, et couvrir d'une deuxième tortilla en appuyant.
     Cuire la quesadilla dans la poêle à peine huilée, à feu moyen, 2 à 3 minutes par face : elle doit être dorée et le fromage fondu. Pour la retourner, la faire glisser sur une assiette, couvrir avec la poêle et retourner le tout.
     Faire de même avec la deuxième quesadilla.
     Couper chaque quesadilla en 4 parts et servir avec 50 g de crème fraîche.`,
  ),
  recipe(
    'Gnocchis maison au beurre & parmesan',
    '🥔 plat vege 50 moyen 1 casserole,poele 2',
    'Pomme de terre 500, Farine 150, Œuf 1, Beurre 30, Parmesan 40, Sel, Poivre',
    `Laver les 500 g de pommes de terre sans les éplucher et les cuire entières 25 minutes dans une grande casserole d'eau salée : la pointe d'un couteau doit s'y enfoncer sans résistance.
     Les égoutter, les peler encore chaudes en les tenant avec un torchon, puis les écraser finement au presse-purée ou à la fourchette, sans aucun morceau.
     Laisser tiédir 5 minutes, puis ajouter l'œuf battu et une pincée de sel.
     Incorporer 150 g de farine petit à petit, en mélangeant du bout des doigts : la pâte doit être souple et ne plus coller aux mains. Ne pas trop la travailler, sinon les gnocchis deviennent élastiques.
     Sur le plan de travail fariné, rouler la pâte en boudins de 2 cm de diamètre, puis les couper en tronçons de 2 cm. Les rouler sur le dos d'une fourchette pour les marquer de stries.
     Porter une grande casserole d'eau salée à ébullition et y plonger les gnocchis en deux fois : ils sont cuits dès qu'ils remontent à la surface (2 minutes environ). Les retirer à l'écumoire.
     Faire mousser 30 g de beurre dans une poêle à feu moyen et y faire dorer les gnocchis 3 minutes en les retournant.
     Servir parsemé de 40 g de parmesan râpé et de poivre.`,
  ),
  recipe(
    'Gratin de pâtes à la bolognaise',
    '🍝 plat viande 40 facile 1 casserole,poele,four 3',
    'Penne 250, Steak haché 300, Oignon 1, Ail 1, Coulis de tomate 400, Herbes de Provence, Gruyère râpé 100, Huile d\'olive, Sel, Poivre',
    `Préchauffer le four à 200 °C.
     Cuire 250 g de penne dans une grande casserole d'eau bouillante salée, 2 minutes de moins qu'indiqué sur le paquet : elles finiront de cuire au four. Les égoutter.
     Pendant ce temps, éplucher l'oignon et le hacher en petits dés de 5 mm. Éplucher la gousse d'ail et la hacher finement.
     Chauffer 1 c. à s. d'huile d'olive dans une poêle à feu moyen et faire revenir l'oignon et l'ail 3 minutes, sans les colorer.
     Ajouter les 300 g de viande hachée et l'émietter à la spatule en la faisant cuire 5 minutes à feu vif : elle ne doit plus être rosée.
     Verser 400 g de coulis de tomate, ajouter 1 c. à c. d'herbes de Provence, saler, poivrer et laisser mijoter 10 minutes à feu doux.
     Mélanger la sauce avec les pâtes dans un plat à gratin et parsemer de 100 g de gruyère râpé.
     Gratiner 15 minutes : le fromage doit être doré et la sauce bouillonner sur les bords.`,
  ),
  recipe(
    'Poulet ail & fines herbes, lardons & pommes de terre',
    '🥓 plat volaille 50 facile 2 four 2',
    'Blanc de poulet 2, Fromage frais 80, Ciboulette 1, Ail 2, Lardons fumés 100, Pomme de terre 500, Huile d\'olive, Herbes de Provence, Sel, Poivre',
    `Préchauffer le four à 200 °C.
     Éplucher les 500 g de pommes de terre et les couper en cubes de 2 cm.
     Dans le plat à four, les mélanger avec 2 c. à s. d'huile d'olive, 1 c. à c. d'herbes de Provence, du sel et du poivre, et les étaler en une seule couche.
     Éplucher les 2 gousses d'ail et les hacher très finement. Laver la ciboulette et la ciseler en petits tronçons de 3 mm. Mélanger avec les 80 g de fromage frais et du poivre.
     Ouvrir chaque blanc de poulet en portefeuille : l'entailler sur toute la longueur par le côté le plus épais, sans aller jusqu'au bout, pour former une poche.
     Garnir chaque poche avec la moitié du fromage aux herbes, refermer et poser les blancs de poulet sur les pommes de terre.
     Parsemer les 100 g de lardons autour du poulet.
     Cuire 35 minutes : les pommes de terre doivent être dorées et le poulet cuit à cœur (le jus qui s'en écoule est clair).`,
  ),
  recipe(
    'One pan tacos bœuf & poivrons',
    '🌮 plat viande 30 facile 2 four 2',
    'Bœuf émincé 300, Poivron 2, Oignon rouge 1, Cumin, Paprika, Tortilla de blé 4, Avocat 1, Citron vert 1, Crème fraîche 50, Coriandre 1, Huile d\'olive, Sel',
    `Préchauffer le four à 220 °C.
     Épépiner les 2 poivrons et les couper en lanières d'1 cm. Éplucher l'oignon rouge et l'émincer en fines lamelles.
     Sur une plaque couverte de papier cuisson, mélanger les 300 g de bœuf émincé, les poivrons et l'oignon avec 1 c. à s. d'huile d'olive, 1 c. à c. de cumin, 1 c. à c. de paprika et du sel. Étaler en une seule couche.
     Enfourner 15 minutes en remuant à mi-cuisson : les poivrons doivent être tendres et légèrement grillés sur les bords.
     Pendant ce temps, ouvrir l'avocat, retirer le noyau, prélever la chair à la cuillère et l'écraser à la fourchette avec le jus du citron vert et une pincée de sel.
     Envelopper les 4 tortillas dans du papier aluminium et les réchauffer 2 minutes au four.
     Effeuiller la coriandre.
     Garnir chaque tortilla de viande et de légumes, d'avocat écrasé, d'une cuillère de crème fraîche et de quelques feuilles de coriandre.`,
  ),
  recipe(
    'Bruschetta œufs & jambon cru',
    '🥖 plat viande 15 facile 2 four,poele 2',
    'Pain de campagne 4, Pesto 40, Fromage frais 60, Jambon cru 4, Œuf 2, Roquette 40, Huile d\'olive, Poivre',
    `Griller les 4 tranches de pain de campagne 3 minutes à la poêle à sec, à feu moyen, ou 5 minutes au four à 200 °C : elles doivent être dorées et croustillantes.
     Les tartiner de 60 g de fromage frais, puis d'une fine couche de pesto (40 g au total).
     Chauffer un filet d'huile d'olive dans une poêle à feu moyen-doux, casser les 2 œufs et les cuire 3 à 4 minutes : le blanc doit être pris, le jaune encore coulant.
     Pendant ce temps, rincer et égoutter la roquette.
     Déposer une tranche de jambon cru froissée sur chaque tartine.
     Poser un œuf au plat sur deux des tartines, ajouter la roquette, arroser d'un filet d'huile d'olive et poivrer. Servir aussitôt.`,
  ),
  recipe(
    'Poulet miel-moutarde & légumes rôtis',
    '🍯 plat volaille 45 facile 1 four,airfryer 2',
    'Cuisse de poulet 2, Moutarde 30, Miel 30, Pomme de terre 400, Carotte 2, Oignon rouge 1, Thym, Huile d\'olive, Sel, Poivre',
    `Préchauffer le four à 200 °C (ou l'airfryer à 190 °C).
     Éplucher les 400 g de pommes de terre et les couper en cubes de 3 cm. Éplucher les 2 carottes et les couper en tronçons de 3 cm, puis en deux dans la longueur. Éplucher l'oignon rouge et le couper en 8 quartiers.
     Dans le plat (ou un saladier), enrober les légumes de 2 c. à s. d'huile d'olive, 1 c. à c. de thym, de sel et de poivre.
     Mélanger 30 g de moutarde et 30 g de miel dans un bol.
     Saler et poivrer les 2 cuisses de poulet, puis les badigeonner généreusement de sauce miel-moutarde au pinceau ou à la cuillère.
     Poser les cuisses sur les légumes, peau vers le haut.
     Cuire 35 minutes au four (25 minutes à l'airfryer, en deux fournées si besoin) : la peau doit être caramélisée et le jus clair quand on pique la cuisse près de l'os.
     Arroser les légumes avec le jus de cuisson avant de servir.`,
  ),
  recipe(
    'One pan poulet & citron',
    '🍋 plat volaille 45 facile 2 four 2',
    'Cuisse de poulet 2, Citron 1, Pomme de terre 400, Olives vertes 50, Ail 3, Origan, Huile d\'olive, Sel, Poivre',
    `Préchauffer le four à 200 °C.
     Laver les 400 g de pommes de terre et les couper en deux (en quatre pour les grosses), sans les éplucher.
     Laver le citron et le couper en rondelles de 5 mm en retirant les pépins.
     Étaler pommes de terre et rondelles de citron sur une plaque, ajouter les 3 gousses d'ail entières non épluchées et les 50 g d'olives vertes.
     Arroser de 2 c. à s. d'huile d'olive, saupoudrer de 1 c. à c. d'origan, saler, poivrer et mélanger à la main.
     Saler et poivrer les 2 cuisses de poulet et les poser par-dessus, peau vers le haut.
     Cuire 40 minutes : la peau doit être dorée et croustillante, et les pommes de terre tendres.
     Au moment de servir, presser les gousses d'ail confites pour en faire sortir la pulpe et l'étaler sur les pommes de terre.`,
  ),
  recipe(
    'Poêlée de pommes de terre, bœuf & courgette',
    '🥘 plat viande 30 facile 2 poele 2',
    'Pomme de terre 400, Steak de bœuf 2, Courgette 1, Oignon rouge 1, Persil 1, Huile d\'olive, Sel, Poivre',
    `Éplucher les 400 g de pommes de terre et les couper en petits cubes d'1,5 cm. Les rincer et les sécher dans un torchon.
     Chauffer 2 c. à s. d'huile d'olive dans une grande poêle à feu moyen. Ajouter les pommes de terre, saler, couvrir et cuire 15 minutes en remuant toutes les 3 minutes : elles doivent être dorées et tendres.
     Pendant ce temps, couper les bouts de la courgette et la tailler en dés d'1,5 cm. Éplucher l'oignon rouge et l'émincer en fines demi-lunes.
     Ajouter la courgette et l'oignon aux pommes de terre et poursuivre 8 minutes à découvert, en remuant.
     Couper les 2 steaks en lanières d'1 cm, dans le sens contraire des fibres pour qu'ils restent tendres.
     Dans une autre poêle très chaude, avec un filet d'huile, saisir les lanières 2 minutes à feu vif : elles doivent rester rosées à cœur.
     Hacher finement les feuilles de persil.
     Mélanger le bœuf aux légumes, saler, poivrer et parsemer de persil.`,
  ),
  recipe(
    'Burger fondant au bacon & raclette',
    '🍔 plat viande 25 facile 2 poele,four 2',
    'Pain à burger 2, Steak haché 250, Raclette 4, Bacon 4, Oignon rouge 1, Salade verte 0.25, Tomate 1, Ketchup, Mayonnaise, Frites surgelées 300',
    `Cuire les 300 g de frites surgelées au four ou à l'airfryer, selon le temps indiqué sur le paquet.
     Pendant ce temps, éplucher l'oignon rouge et l'émincer en fines rondelles. Couper la tomate en rondelles de 5 mm. Laver et essorer la salade.
     Diviser les 250 g de viande hachée en deux et former deux steaks d'1,5 cm d'épaisseur, un peu plus larges que les pains (ils rétrécissent à la cuisson). Saler des deux côtés.
     Chauffer une poêle à feu vif et cuire les 4 tranches de bacon 2 minutes par face, jusqu'à ce qu'elles soient croustillantes. Les réserver sur du papier absorbant.
     Dans la même poêle, cuire les steaks 3 minutes par face pour une cuisson à point.
     Poser deux tranches de raclette sur chaque steak, couvrir la poêle et laisser fondre 1 minute.
     Toaster les pains coupés en deux 1 minute à la poêle, face coupée contre le fond.
     Monter les burgers : ketchup et mayonnaise sur les deux faces du pain, salade, tomate, steak fondant, bacon et oignon. Servir avec les frites.`,
  ),
  recipe(
    'Salade de pommes de terre au saumon fumé',
    '🥗 plat poisson 30 facile 2 casserole 2',
    'Pomme de terre 500, Saumon fumé 4, Épinard frais 60, Fromage frais 60, Citron 1, Aneth 1, Oignon rouge 0.5, Huile d\'olive, Sel, Poivre',
    `Laver les 500 g de pommes de terre et les cuire entières avec la peau 20 minutes dans une casserole d'eau froide salée portée à ébullition : la pointe d'un couteau doit s'enfoncer facilement.
     Les égoutter, les laisser tiédir 10 minutes, puis les peler et les couper en rondelles d'1 cm.
     Pendant ce temps, éplucher le demi-oignon rouge et l'émincer en très fines demi-lunes.
     Ciseler finement l'aneth. Dans un bol, détendre les 60 g de fromage frais avec le jus du citron, 2 c. à s. d'huile d'olive et la moitié de l'aneth. Saler et poivrer.
     Couper les 4 tranches de saumon fumé en lanières de 2 cm.
     Dans les assiettes, disposer les pousses d'épinard, puis les pommes de terre tièdes, le saumon et l'oignon.
     Napper de sauce, parsemer du reste d'aneth, poivrer et servir tiède.`,
  ),
  recipe(
    'Coquillettes au jambon',
    '🍲 plat viande 15 facile 1 casserole 2',
    'Coquillettes 200, Jambon blanc 3, Beurre 20, Gruyère râpé 60, Crème fraîche 30, Sel, Poivre',
    `Porter une grande casserole d'eau à ébullition et la saler (10 g par litre).
     Pendant ce temps, couper les 3 tranches de jambon en lanières d'1 cm.
     Cuire les 200 g de coquillettes le temps indiqué sur le paquet en remuant de temps en temps pour qu'elles n'attachent pas, puis les égoutter.
     Remettre les coquillettes dans la casserole chaude, sur feu doux.
     Ajouter 20 g de beurre, 30 g de crème fraîche et 60 g de gruyère râpé, et remuer 1 minute : le fromage doit fondre et enrober les pâtes.
     Ajouter le jambon, poivrer et remuer encore 1 minute jusqu'à ce que le fromage file. Servir aussitôt.`,
  ),
  recipe(
    'Risotto de coquillettes aux poireaux & fromage frais',
    '🧄 plat vege 25 facile 1 casserole 2',
    'Coquillettes 200, Poireau 1, Bouillon cube 1, Fromage frais 80, Parmesan 30, Beurre 15, Poivre',
    `Faire chauffer 60 cl d'eau avec le cube de bouillon émietté dans une petite casserole, et le garder chaud à feu très doux.
     Couper la racine et le haut vert foncé du poireau, le fendre en deux dans la longueur et le rincer sous l'eau entre les feuilles pour retirer la terre.
     L'émincer en fines demi-rondelles de 5 mm.
     Faire fondre 15 g de beurre dans une casserole à feu moyen-doux et y cuire le poireau 5 minutes en remuant : il doit être tendre, sans colorer.
     Ajouter les 200 g de coquillettes et remuer 1 minute pour bien les enrober de beurre.
     Verser une louche de bouillon chaud et remuer jusqu'à ce qu'elle soit absorbée, puis recommencer louche par louche pendant 12 minutes environ : les pâtes doivent être tendres et entourées d'une sauce crémeuse.
     Hors du feu, incorporer 80 g de fromage frais et 30 g de parmesan râpé, poivrer et servir aussitôt.`,
  ),
  recipe(
    'Curry de crevettes aux épinards & riz',
    '🦐 plat poisson 25 facile 2 poele,casserole 2',
    'Crevette 250, Épinard frais 150, Lait de coco 200, Pâte de curry 20, Oignon 1, Ail 1, Gingembre frais 10, Riz 150, Citron vert 1, Huile de tournesol',
    `Cuire 150 g de riz dans une grande casserole d'eau bouillante salée le temps indiqué sur le paquet, puis l'égoutter.
     Pendant ce temps, éplucher l'oignon et le hacher en petits dés. Éplucher la gousse d'ail et la hacher finement. Gratter la peau des 10 g de gingembre avec une cuillère et le râper finement.
     Décortiquer les 250 g de crevettes si besoin et retirer le filament noir du dos.
     Chauffer 1 c. à s. d'huile dans une poêle à feu moyen et faire revenir l'oignon, l'ail et le gingembre 3 minutes, sans les colorer.
     Ajouter 20 g de pâte de curry et remuer 1 minute pour la faire chauffer.
     Verser 200 ml de lait de coco, porter à frémissement, puis plonger les crevettes et cuire 3 minutes : elles deviennent roses et opaques.
     Ajouter les 150 g d'épinards et remuer 1 minute jusqu'à ce qu'ils soient tombés.
     Arroser du jus du citron vert et servir avec le riz.`,
  ),
  recipe(
    'Gnocchis crémeux au saumon & épinards',
    '🐟 plat poisson 20 facile 2 poele 2',
    'Gnocchis 500, Pavé de saumon 2, Épinard frais 100, Crème liquide 150, Ail 1, Citron 0.5, Parmesan 20, Huile d\'olive, Sel, Poivre',
    `Chauffer 1 c. à s. d'huile d'olive dans une grande poêle à feu moyen-vif et faire dorer les 500 g de gnocchis 6 minutes en remuant : ils doivent être croustillants à l'extérieur. Les réserver dans une assiette.
     Retirer la peau des 2 pavés de saumon et les couper en cubes de 2 cm.
     Éplucher la gousse d'ail et la hacher finement. Laver le demi-citron et râper finement son zeste.
     Dans la même poêle, saisir le saumon 2 minutes à feu moyen-vif, ajouter l'ail et poursuivre 1 minute en retournant délicatement les cubes.
     Verser 150 ml de crème liquide, ajouter les 100 g d'épinards et le zeste de citron, saler et laisser réduire 2 minutes : les épinards tombent et la sauce nappe.
     Remettre les gnocchis et mélanger délicatement pour ne pas casser le saumon.
     Parsemer de 20 g de parmesan râpé, poivrer et servir aussitôt.`,
  ),
]
