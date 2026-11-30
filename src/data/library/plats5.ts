import { recipe } from './dsl'

/** Lot 5 : cuisine de printemps et d'été, barbecue à la poêle, salades-repas, plats frais. */
export const PLATS_5 = [
  // ---------------------------------------------------------------- printemps
  recipe(
    'Risotto aux asperges & parmesan',
    '🌱 plat vege 35 moyen 2 casserole 2',
    'Riz arborio 160, Asperge verte 1, Oignon 1, Vin blanc 80, Bouillon cube 1, Parmesan 40, Beurre 20, Citron 0.5, Sel',
    `Dissoudre le cube de bouillon dans 80 cl d'eau et le garder chaud à feu très doux.
     Casser le bout dur des asperges (la tige se rompt d'elle-même là où elle devient tendre). Couper les pointes sur 4 cm et les réserver, puis couper les tiges en tronçons d'1 cm.
     Éplucher l'oignon et le hacher finement. Le faire suer 3 minutes dans une grande casserole avec 10 g de beurre, à feu moyen.
     Ajouter les 160 g de riz arborio et remuer 2 minutes : les grains deviennent translucides sur les bords.
     Verser 80 ml de vin blanc et remuer jusqu'à absorption.
     Ajouter le bouillon chaud louche par louche en remuant, pendant 18 minutes. Ajouter les tronçons d'asperges à mi-cuisson, et les pointes 4 minutes avant la fin.
     Hors du feu, incorporer le reste du beurre (10 g), 40 g de parmesan râpé et le zeste râpé du demi-citron. Couvrir 2 minutes et servir : le risotto doit être crémeux et les asperges encore croquantes.`,
  ),
  recipe(
    'Tarte fine aux asperges & chèvre',
    '🥧 plat vege 35 facile 2 four 4',
    'Pâte feuilletée 1, Asperge verte 1, Chèvre frais 150, Crème fraîche 50, Citron 0.5, Huile d\'olive, Sel, Poivre',
    `Préchauffer le four à 200 °C.
     Casser le bout dur des asperges et les laver. Si elles sont épaisses, les couper en deux dans la longueur.
     Mélanger les 150 g de chèvre frais avec 50 g de crème fraîche, le zeste râpé du demi-citron, du sel et du poivre.
     Dérouler la pâte feuilletée sur une plaque couverte de papier cuisson et la piquer à la fourchette en laissant 2 cm de bord intact (il gonflera en bordure).
     Étaler le chèvre sur la pâte, sans couvrir la bordure.
     Disposer les asperges crues côte à côte, tête-bêche, arroser d'un filet d'huile d'olive, saler et poivrer.
     Cuire 25 minutes : la pâte doit être gonflée et dorée, et les asperges tendres et légèrement grillées.`,
  ),
  recipe(
    'Navarin printanier de poulet',
    '🥕 plat volaille 45 facile 1 casserole 4',
    'Cuisse de poulet 4, Carotte 4, Navet 2, Petits pois surgelés 200, Pomme de terre 400, Oignon nouveau 1, Bouillon cube 1, Thym, Beurre 20, Sel',
    `Faire fondre 20 g de beurre dans une cocotte à feu moyen-vif et dorer les 4 cuisses de poulet 5 minutes par face.
     Émincer l'oignon nouveau (blanc et vert) et l'ajouter 2 minutes.
     Éplucher les 4 carottes et les 2 navets et les couper en morceaux de 3 cm.
     Verser de l'eau chaude avec le cube de bouillon jusqu'à mi-hauteur des cuisses, ajouter du thym, les carottes et les navets. Saler.
     Couvrir et cuire 20 minutes à feu doux.
     Éplucher les 400 g de pommes de terre, les couper en morceaux de 3 cm et les ajouter. Poursuivre 15 minutes.
     Ajouter les 200 g de petits pois et cuire 5 minutes : tous les légumes doivent être tendres et le poulet se détacher de l'os.`,
  ),
  recipe(
    'Petits pois à la française & saucisses',
    '🫛 plat viande 30 facile 1 casserole,poele 2',
    'Petits pois surgelés 400, Salade verte 0.5, Oignon nouveau 1, Lardons 80, Beurre 20, Saucisse 4, Sel',
    `Laver la demi-salade et la couper en lanières d'1 cm. Émincer l'oignon nouveau.
     Faire fondre 20 g de beurre dans une casserole à feu moyen et faire revenir les 80 g de lardons et l'oignon nouveau 4 minutes.
     Ajouter les 400 g de petits pois, la salade et 10 cl d'eau. Saler légèrement.
     Couvrir et cuire 12 minutes à feu doux : la salade fond et donne aux petits pois un goût doux.
     Pendant ce temps, piquer les 4 saucisses et les cuire 12 minutes dans une poêle à feu moyen en les retournant : elles doivent être dorées de tous côtés.
     Servir les saucisses sur les petits pois.`,
  ),
  recipe(
    'Radis beurre & tartines de chèvre, œufs mollets',
    '🌸 plat vege 15 facile 1 casserole 2',
    'Radis 1, Beurre 30, Pain de campagne 4, Chèvre frais 100, Œuf 4, Ciboulette 1, Sel',
    `Plonger les 4 œufs dans une casserole d'eau bouillante et les cuire exactement 6 minutes.
     Les refroidir 2 minutes dans de l'eau très froide, puis les écaler délicatement.
     Couper les fanes des radis en laissant 1 cm de tige, les laver et les sécher.
     Ciseler la ciboulette et la mélanger aux 100 g de chèvre frais.
     Tartiner les 4 tranches de pain de chèvre à la ciboulette.
     Servir les radis avec les 30 g de beurre et du sel (on les trempe dans le beurre puis dans le sel), les tartines et les œufs mollets à ouvrir dans l'assiette.`,
  ),
  recipe(
    'Agneau de printemps & légumes nouveaux',
    '🐑 plat viande 60 moyen 3 four 4',
    'Épaule d\'agneau 900, Carotte 4, Pomme de terre 600, Oignon nouveau 2, Ail 4, Romarin, Huile d\'olive, Sel, Poivre',
    `Préchauffer le four à 180 °C. Sortir l'épaule du réfrigérateur 30 minutes avant.
     Éplucher les 4 carottes et les couper en tronçons de 5 cm. Laver les 600 g de pommes de terre et les couper en deux. Couper les 2 oignons nouveaux en deux.
     Disposer les légumes dans un grand plat avec les 4 gousses d'ail entières non épluchées, arroser d'un filet d'huile et saler.
     Frotter l'épaule avec 1 c. à s. d'huile d'olive, du romarin, du sel et du poivre, et la poser sur les légumes.
     Verser un verre d'eau dans le plat.
     Cuire 50 minutes en arrosant la viande toutes les 15 minutes avec le jus : elle doit être dorée et encore rosée près de l'os.
     Laisser reposer 10 minutes sous une feuille d'aluminium, puis découper et servir avec les légumes.`,
  ),
  recipe(
    'Fenouil braisé & cabillaud',
    '🐟 plat poisson 35 facile 2 poele 2',
    'Fenouil 2, Cabillaud 300, Orange 1, Olives noires 30, Huile d\'olive, Sel, Poivre',
    `Couper les tiges des 2 fenouils (garder quelques plumets verts), puis couper chaque bulbe en 6 quartiers en gardant un peu de base pour qu'ils tiennent.
     Chauffer 2 c. à s. d'huile d'olive dans une sauteuse à feu moyen-vif et dorer les quartiers 5 minutes en les retournant.
     Presser l'orange et verser son jus. Saler, couvrir et braiser 15 minutes à feu doux : le fenouil doit être fondant.
     Saler les 300 g de cabillaud et les poser sur le fenouil avec les 30 g d'olives noires.
     Couvrir et cuire 8 minutes : le poisson doit être nacré et se détacher en lamelles.
     Poivrer, parsemer des plumets ciselés et servir.`,
  ),
  recipe(
    'Salade de fenouil, orange & feta',
    '🍊 plat vege 15 facile 1 sans-cuisson 2',
    'Fenouil 1, Orange 2, Feta 100, Olives noires 30, Menthe 1, Pain de campagne 2, Huile d\'olive, Sel',
    `Couper la base et les tiges du fenouil (garder quelques plumets verts), et retirer la première couche si elle est abîmée.
     Couper le bulbe en deux, puis en lamelles très fines (2 mm) au couteau ou à la mandoline.
     Peler les oranges à vif : couper le haut et le bas, poser l'orange à plat et retirer la peau et la peau blanche au couteau en suivant la courbe.
     Couper les oranges en rondelles de 5 mm au-dessus du saladier pour récupérer le jus.
     Assaisonner le fenouil avec ce jus, 2 c. à s. d'huile d'olive et une pincée de sel. Laisser reposer 5 minutes : il s'attendrit.
     Ajouter les oranges, la feta émiettée, les olives et les feuilles de menthe déchirées.
     Griller le pain 2 minutes et le servir à côté.`,
  ),

  // ---------------------------------------------------------------- été
  recipe(
    'Tomates & courgettes farcies au boulgour',
    '🍅 plat vege 50 facile 1 poele,four 4',
    'Tomate 4, Courgette 2, Boulgour 120, Feta 100, Oignon 1, Menthe 1, Huile d\'olive, Sel, Poivre',
    `Préchauffer le four à 190 °C.
     Couper le chapeau des 4 tomates et les évider à la petite cuillère. Couper les 2 courgettes en deux dans la longueur et les évider en laissant 5 mm de chair. Hacher toute la chair retirée.
     Éplucher l'oignon et le hacher.
     Dans une poêle à feu moyen avec 2 c. à s. d'huile d'olive, faire revenir l'oignon 3 minutes, puis la chair hachée 3 minutes.
     Ajouter les 120 g de boulgour et 20 cl d'eau, saler, couvrir et cuire 10 minutes à feu doux : le boulgour doit absorber le liquide.
     Hors du feu, ajouter les 100 g de feta émiettée et la menthe ciselée. Poivrer.
     Farcir les légumes en tassant légèrement, les poser dans un plat huilé et arroser d'un filet d'huile.
     Cuire 30 minutes : les légumes doivent être tendres et le dessus doré.`,
  ),
  recipe(
    'Aubergines à la parmigiana',
    '🍆 plat vege 60 moyen 1 four 4',
    'Aubergine 3, Coulis de tomate 500, Mozzarella 2, Parmesan 60, Basilic 1, Huile d\'olive, Sel',
    `Préchauffer le four à 200 °C.
     Couper les 3 aubergines en tranches d'1 cm dans la longueur. Les badigeonner d'huile d'olive des deux côtés et saler.
     Les rôtir 20 minutes sur des plaques en les retournant à mi-cuisson : elles doivent être tendres et dorées.
     Baisser le four à 180 °C.
     Égoutter les 2 mozzarellas et les couper en tranches fines.
     Dans un plat, étaler une couche de coulis de tomate, puis une couche d'aubergines, de mozzarella, de feuilles de basilic et de parmesan râpé. Recommencer jusqu'à épuisement, en finissant par le coulis, la mozzarella et le parmesan (500 g de coulis et 60 g de parmesan au total).
     Cuire 30 minutes : le dessus doit être doré et bouillonnant.
     Laisser reposer 15 minutes avant de servir : les couches se tiennent mieux.`,
  ),
  recipe(
    'Poivrons marinés, burrata & pain grillé',
    '🫑 plat vege 35 facile 2 four 2',
    'Poivron 4, Burrata 1, Ail 1, Basilic 1, Pain de campagne 4, Vinaigre balsamique, Huile d\'olive, Sel',
    `Préchauffer le four à 230 °C (ou en position gril).
     Poser les 4 poivrons entiers sur une plaque et les rôtir 25 minutes en les retournant 2 fois : la peau doit noircir et cloquer.
     Les mettre dans un saladier couvert d'un torchon (ou d'une assiette) 10 minutes : la vapeur décolle la peau.
     Les peler à la main, retirer la queue et les graines, puis les couper en lanières de 2 cm.
     Éplucher la gousse d'ail et l'émincer très finement. Mélanger les poivrons avec l'ail, 3 c. à s. d'huile d'olive, 1 c. à s. de vinaigre balsamique et du sel. Laisser mariner au moins 10 minutes.
     Griller les 4 tranches de pain 3 minutes au four.
     Servir les poivrons avec la burrata au centre, les feuilles de basilic et le pain grillé.`,
  ),
  recipe(
    'Salade de pâtes au poulet grillé & légumes d\'été',
    '🥗 plat volaille 25 facile 1 casserole,poele 2',
    'Penne 180, Blanc de poulet 2, Courgette 1, Tomate cerise 200, Poivron 1, Pesto 40, Roquette 40, Huile d\'olive, Sel',
    `Cuire les 180 g de penne dans une grande casserole d'eau bouillante salée, puis les égoutter et les rincer à l'eau froide.
     Saler les 2 blancs de poulet. Couper la courgette en lamelles d'un demi-centimètre dans la longueur.
     Chauffer une poêle (idéalement une poêle-gril) à feu vif avec un filet d'huile et griller les blancs de poulet 6 minutes par face. Les laisser tiédir et les trancher.
     Dans la même poêle, griller les lamelles de courgette 2 minutes par face : elles doivent être marquées. Saler et les couper en tronçons.
     Épépiner le poivron et le couper en petits dés. Couper les 200 g de tomates cerises en deux.
     Mélanger les pâtes avec 40 g de pesto, puis ajouter le poulet, la courgette, le poivron et les tomates.
     Ajouter les 40 g de roquette au moment de servir.`,
  ),
  recipe(
    'Panzanella toscane',
    '🍅 plat vege 20 facile 1 sans-cuisson 2',
    'Pain de campagne 4, Tomate 4, Concombre 1, Oignon rouge 0.5, Basilic 1, Mozzarella 1, Câpres 15, Vinaigre de vin, Huile d\'olive, Sel',
    `Couper les 4 tranches de pain (idéalement rassis de la veille) en cubes de 2 cm.
     Couper les 4 tomates en morceaux de 2 cm au-dessus d'un saladier pour garder leur jus. Saler.
     Couper le concombre en demi-rondelles épaisses. Éplucher le demi-oignon rouge et l'émincer très finement.
     Ajouter au saladier le pain, le concombre, l'oignon et les 15 g de câpres.
     Arroser de 4 c. à s. d'huile d'olive et 1 c. à s. de vinaigre de vin, et mélanger.
     Laisser reposer 10 minutes : le pain s'imbibe du jus des tomates et de la vinaigrette, sans devenir détrempé.
     Ajouter la mozzarella déchirée et les feuilles de basilic juste avant de servir.`,
  ),
  recipe(
    'Brochettes de bœuf marinées & salade de tomates',
    '🍢 plat viande 30 moyen 3 poele,casserole 2',
    'Steak de bœuf 2, Poivron 1, Oignon rouge 1, Sauce soja 20, Ail 1, Thym, Tomate 3, Pomme de terre 400, Huile d\'olive, Sel',
    `Couper les 2 steaks en cubes de 3 cm.
     Éplucher la gousse d'ail et la râper. Mélanger avec 20 g de sauce soja, du thym et 1 c. à s. d'huile d'olive, et y laisser mariner le bœuf au moins 15 minutes.
     Pendant ce temps, laver les 400 g de pommes de terre et les cuire entières 20 minutes dans une casserole d'eau froide salée portée à ébullition.
     Épépiner le poivron et le couper en carrés de 3 cm. Éplucher l'oignon rouge, le couper en quartiers et séparer les couches.
     Enfiler sur les piques, en alternant, le bœuf, le poivron et l'oignon.
     Griller les brochettes 8 minutes dans une poêle-gril (ou une poêle) très chaude, en les tournant sur toutes les faces : la viande doit rester rosée.
     Couper les 3 tomates en rondelles, les saler et les arroser d'un filet d'huile d'olive.
     Servir les brochettes avec les pommes de terre coupées en deux et la salade de tomates.`,
  ),
  recipe(
    'Ratatouille au four & œufs',
    '🍆 plat vege 60 facile 1 four 2',
    'Aubergine 1, Courgette 1, Poivron 1, Tomate 3, Oignon 1, Ail 2, Œuf 4, Herbes de Provence, Huile d\'olive, Sel',
    `Préchauffer le four à 200 °C.
     Couper l'aubergine, la courgette, le poivron épépiné et les 3 tomates en cubes de 2 cm. Éplucher l'oignon et le couper en morceaux. Éplucher les 2 gousses d'ail et les émincer.
     Dans un grand plat, mélanger tous les légumes avec 3 c. à s. d'huile d'olive, l'ail, 1 c. à s. d'herbes de Provence et du sel.
     Rôtir 45 minutes en remuant une fois à mi-cuisson : les légumes doivent être fondants et caramélisés sur les bords.
     Creuser 4 puits dans les légumes et y casser les 4 œufs.
     Remettre au four 8 minutes : les blancs doivent être pris et les jaunes encore coulants.`,
  ),
  recipe(
    'Tian de courgettes au chèvre',
    '🥒 plat vege 45 facile 1 four 2',
    'Courgette 3, Bûche de chèvre 120, Tomate 2, Thym, Ail 1, Huile d\'olive, Sel',
    `Préchauffer le four à 190 °C.
     Couper les 3 courgettes et les 2 tomates en rondelles de 5 mm. Couper les 120 g de chèvre en rondelles de même épaisseur.
     Éplucher la gousse d'ail et l'émincer finement.
     Dans un plat huilé, disposer les rondelles debout ou en écailles en alternant courgette, tomate et chèvre, en serrant bien.
     Parsemer d'ail et de thym, saler et arroser d'un filet d'huile d'olive.
     Cuire 35 minutes : les courgettes doivent être fondantes et le chèvre doré.`,
  ),
  recipe(
    'Salade de melon, feta & concombre',
    '🍈 plat vege 15 facile 1 sans-cuisson 2',
    'Melon 1, Concombre 1, Feta 120, Menthe 1, Citron vert 1, Pain pita 2, Huile d\'olive',
    `Couper le melon en deux, retirer les graines à la cuillère, enlever la peau et couper la chair en cubes de 2 cm.
     Couper le concombre en cubes de même taille (l'éplucher à moitié, une bande sur deux, pour la couleur).
     Émietter les 120 g de feta en gros morceaux.
     Mélanger le melon, le concombre et la feta avec le jus du citron vert, 2 c. à s. d'huile d'olive et la menthe ciselée.
     Réserver 15 minutes au frais : elle se sert bien fraîche.
     Réchauffer les pitas et les servir à côté.`,
  ),
  recipe(
    'Gaspacho de concombre & menthe, tartines au thon',
    '🥒 plat poisson 20 facile 1 sans-cuisson 2',
    'Concombre 2, Yaourt grec 150, Menthe 1, Ail 1, Citron 0.5, Thon en boîte 1, Pain de campagne 4, Huile d\'olive, Sel',
    `Éplucher les 2 concombres, les couper en deux dans la longueur et retirer les graines à la cuillère. Les couper en morceaux.
     Éplucher la gousse d'ail. Effeuiller la menthe.
     Mixer le concombre avec les 150 g de yaourt grec, la menthe, l'ail, le jus du demi-citron, un filet d'huile d'olive et du sel, jusqu'à ce que ce soit bien lisse.
     Réserver au frais au moins 30 minutes.
     Égoutter le thon et l'écraser à la fourchette avec 1 c. à s. d'huile d'olive et quelques gouttes de citron.
     Griller les 4 tranches de pain et les tartiner de thon.
     Servir le gaspacho très frais, avec un filet d'huile, et les tartines à côté.`,
  ),
  recipe(
    'Poulet grillé, salsa de pêches & riz',
    '🍑 plat volaille 30 facile 2 poele,casserole 2',
    'Blanc de poulet 2, Pêche 2, Oignon rouge 0.5, Coriandre 1, Citron vert 1, Piment, Riz 150, Huile d\'olive, Sel',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Salsa : couper les 2 pêches en petits dés de 5 mm (sans les éplucher). Éplucher le demi-oignon rouge et le hacher très finement. Ciseler la coriandre.
     Mélanger les pêches, l'oignon, la coriandre, le jus du citron vert, une pincée de piment et du sel. Laisser reposer pour que les saveurs se mêlent.
     Saler les 2 blancs de poulet et les badigeonner d'un peu d'huile.
     Les griller dans une poêle (ou poêle-gril) à feu moyen-vif, 6 minutes par face : ils doivent être marqués et le jus clair.
     Les laisser reposer 3 minutes, puis les trancher en biais.
     Servir le poulet sur le riz, couvert de salsa.`,
  ),
  recipe(
    'Crevettes grillées, taboulé de quinoa',
    '🦐 plat poisson 25 facile 2 poele,casserole 2',
    'Crevette 250, Quinoa 120, Tomate 2, Concombre 0.5, Persil 1, Menthe 1, Citron 1, Ail 1, Huile d\'olive, Sel',
    `Rincer 120 g de quinoa et le cuire dans 240 ml d'eau salée, 12 minutes à feu doux et à couvert. Le laisser gonfler 5 minutes, puis l'étaler pour qu'il refroidisse.
     Couper les 2 tomates et le demi-concombre en petits dés de 5 mm. Hacher finement le persil et la menthe.
     Mélanger le quinoa froid avec les légumes, les herbes, le jus du citron, 3 c. à s. d'huile d'olive et du sel.
     Décortiquer les 250 g de crevettes si besoin. Éplucher la gousse d'ail et la hacher.
     Chauffer 1 c. à s. d'huile dans une poêle à feu vif et sauter les crevettes avec l'ail 3 minutes : elles doivent être roses et légèrement grillées.
     Servir les crevettes sur le taboulé.`,
  ),
  recipe(
    'Pizza d\'été courgette, chèvre & miel',
    '🍕 plat vege 25 facile 2 four 2',
    'Pâte à pizza 1, Crème fraîche 60, Courgette 1, Bûche de chèvre 100, Miel 15, Roquette 30, Huile d\'olive',
    `Préchauffer le four à sa température maximale avec la plaque à l'intérieur.
     Tailler la courgette en longs rubans fins à l'économe.
     Couper les 100 g de chèvre en rondelles.
     Dérouler la pâte sur une feuille de papier cuisson et l'étaler de 60 g de crème fraîche, en laissant 1 cm de bord.
     Disposer les rubans de courgette en les froissant légèrement, puis le chèvre. Arroser d'un filet d'huile d'olive.
     Faire glisser sur la plaque chaude et cuire 12 minutes : la pâte doit être dorée et le chèvre fondant.
     À la sortie, arroser de 15 g de miel et parsemer de roquette.`,
  ),
  recipe(
    'Dinde froide sauce au thon façon vitello tonnato',
    '🦃 plat volaille 30 moyen 2 casserole 4',
    'Escalope de dinde 4, Thon en boîte 1, Mayonnaise, Câpres 20, Citron 1, Bouillon cube 1, Roquette 80, Pomme de terre 600',
    `Dans une casserole, porter 1 litre d'eau à frémissement avec le cube de bouillon.
     Y pocher les 4 escalopes de dinde 12 minutes à petits frémissements : elles doivent être juste cuites.
     Les laisser refroidir dans le bouillon (elles restent moelleuses), puis les trancher finement.
     Pendant ce temps, laver les 600 g de pommes de terre et les cuire 20 minutes dans une autre casserole d'eau salée.
     Sauce : mixer le thon égoutté avec 3 c. à s. de mayonnaise, la moitié des 20 g de câpres, le jus du citron et 2 c. à s. de bouillon, jusqu'à une sauce lisse et nappante.
     Disposer les tranches de dinde sur un plat, les napper de sauce et parsemer du reste des câpres.
     Servir avec les 80 g de roquette et les pommes de terre tièdes coupées en deux.`,
  ),

  // ---------------------------------------------------------------- œufs & brunch
  recipe(
    'Œufs Bénédicte au jambon',
    '🍳 plat viande 25 moyen 2 casserole 2',
    'Œuf 4, Pain de mie 2, Jambon blanc 2, Beurre 80, Citron 0.5, Vinaigre de vin, Sel',
    `Faire fondre les 80 g de beurre à feu doux et le garder tiède.
     Sauce hollandaise : séparer 2 œufs et garder les jaunes. Dans un bol posé sur une casserole d'eau frémissante (sans que le bol touche l'eau), fouetter les jaunes avec un trait de jus de citron et 1 c. à s. d'eau 2 minutes : ils doivent mousser et épaissir.
     Hors du feu, verser le beurre fondu en filet très fin en fouettant sans arrêt : la sauce devient épaisse et brillante. Saler. Si elle tranche, ajouter une cuillère d'eau chaude en fouettant.
     Porter une casserole d'eau à petits frémissements avec 2 c. à s. de vinaigre (sans sel).
     Casser un œuf dans une tasse, créer un tourbillon dans l'eau à la cuillère et y glisser l'œuf au centre. Cuire 3 minutes, puis le sortir à l'écumoire et le poser sur de l'essuie-tout. Recommencer avec le second.
     Toaster les 2 tranches de pain de mie.
     Poser sur chaque toast une tranche de jambon pliée, puis un œuf poché, et napper de sauce hollandaise.`,
  ),
  recipe(
    'Huevos rancheros',
    '🌮 plat vege 25 facile 1 poele 2',
    'Œuf 4, Tortilla de blé 2, Haricots rouges 1, Tomates concassées 1, Oignon 1, Cumin, Avocat 1, Cheddar 50, Coriandre 1, Huile d\'olive, Sel',
    `Éplucher l'oignon et le hacher.
     Chauffer 1 c. à s. d'huile d'olive dans une poêle à feu moyen et faire revenir l'oignon 4 minutes.
     Ajouter la boîte de tomates concassées, 1 c. à c. de cumin et les haricots rouges égouttés et rincés. Saler et cuire 10 minutes : la sauce doit épaissir. La réserver au chaud.
     Dans une autre poêle, chauffer un filet d'huile à feu moyen et cuire les 4 œufs au plat 3 minutes : le blanc pris, le jaune coulant.
     Réchauffer les 2 tortillas 30 secondes par face.
     Couper l'avocat en lamelles. Râper les 50 g de cheddar.
     Poser chaque tortilla dans une assiette, napper de sauce aux haricots, poser 2 œufs, puis parsemer de cheddar, d'avocat et de coriandre.`,
  ),
  recipe(
    'Omelette aux pommes de terre & lardons',
    '🥔 plat viande 25 facile 1 poele 2',
    'Œuf 5, Pomme de terre 300, Lardons 80, Oignon 0.5, Persil 1, Salade verte 0.5, Huile de tournesol, Sel, Poivre',
    `Éplucher les 300 g de pommes de terre et les couper en petits dés d'1 cm. Éplucher le demi-oignon et l'émincer.
     Chauffer 2 c. à s. d'huile dans une poêle antiadhésive à feu moyen et dorer les pommes de terre 12 minutes à couvert, en remuant toutes les 3 minutes.
     Ajouter les 80 g de lardons et l'oignon et cuire 4 minutes à découvert : les lardons doivent dorer.
     Battre les 5 œufs avec le persil haché, du poivre et un peu de sel (les lardons sont salés).
     Verser sur la garniture, baisser à feu doux et couvrir.
     Cuire 8 minutes : l'omelette doit être prise sur les bords et à peine tremblante au centre.
     La faire glisser sur une assiette et servir avec la demi-salade assaisonnée.`,
  ),
  recipe(
    'Œufs cocotte aux épinards & saumon',
    '🥚 plat poisson 20 facile 2 poele,four 2',
    'Œuf 4, Épinard frais 100, Saumon fumé 2, Crème fraîche 50, Pain de campagne 4, Sel, Poivre',
    `Préchauffer le four à 180 °C et faire chauffer de l'eau dans une bouilloire.
     Faire tomber les 100 g d'épinards 2 minutes dans une poêle avec 1 c. à s. d'eau, puis les presser dans une passoire et les hacher grossièrement.
     Couper les 2 tranches de saumon fumé en lanières.
     Beurrer ou huiler 4 ramequins. Y répartir les épinards, le saumon et les 50 g de crème fraîche.
     Casser un œuf dans chaque ramequin et poivrer (pas de sel : le saumon l'est).
     Poser les ramequins dans un plat et verser l'eau chaude jusqu'à mi-hauteur (bain-marie).
     Cuire 10 minutes : le blanc doit être pris et le jaune coulant.
     Servir avec les 4 tranches de pain grillées, coupées en mouillettes.`,
  ),
  recipe(
    'Galette bretonne œuf, épinards & chèvre',
    '🥞 plat vege 15 facile 1 poele 2',
    'Galette de sarrasin 2, Œuf 2, Épinard frais 80, Chèvre frais 60, Beurre 10, Sel',
    `Rincer et égoutter les 80 g d'épinards. Émietter les 60 g de chèvre.
     Faire fondre un peu de beurre dans une grande poêle à feu moyen et y poser une galette.
     Quand elle est chaude (1 minute), casser un œuf au centre et l'étaler légèrement avec le dos d'une cuillère, en gardant le jaune intact.
     Répartir la moitié des épinards et du chèvre autour du jaune. Saler.
     Replier les 4 bords de la galette vers le centre pour former un carré, en laissant le jaune visible.
     Couvrir et cuire 2 à 3 minutes : le blanc doit être pris, le jaune coulant et les épinards tombés.
     Faire glisser sur l'assiette et recommencer avec la seconde galette.`,
  ),
  recipe(
    'Crêpes salées jambon, champignons & béchamel',
    '🥞 plat viande 45 moyen 1 poele,casserole,four 4',
    'Farine 200, Œuf 3, Lait 900, Beurre 50, Jambon blanc 4, Champignon de Paris 250, Gruyère râpé 80, Muscade, Sel',
    `Pâte : dans un saladier, fouetter 140 g de farine avec les 3 œufs, puis verser petit à petit 50 cl de lait en fouettant pour éviter les grumeaux. Ajouter 20 g de beurre fondu et une pincée de sel.
     Chauffer une poêle à crêpes légèrement beurrée à feu moyen-vif. Verser une petite louche de pâte en inclinant la poêle pour couvrir le fond, cuire 1 minute, retourner et cuire 30 secondes. Faire 8 crêpes et les empiler.
     Nettoyer les 250 g de champignons, les émincer et les faire sauter 6 minutes dans la poêle. Saler.
     Béchamel : faire fondre 30 g de beurre dans une casserole, ajouter les 60 g de farine restants et fouetter 1 minute. Verser 40 cl de lait en fouettant, puis cuire 5 minutes jusqu'à ce qu'elle nappe. Saler et râper de la muscade.
     Préchauffer le four à 200 °C.
     Couper les 4 tranches de jambon en lanières. Les mélanger avec les champignons et un tiers de la béchamel.
     Garnir chaque crêpe de cette farce, la rouler et la poser dans un plat à gratin.
     Napper du reste de béchamel, parsemer de 80 g de gruyère râpé et gratiner 15 minutes : le dessus doit être doré.`,
  ),

  // ---------------------------------------------------------------- familial, encore
  recipe(
    'Blanquette de dinde express',
    '🍲 plat volaille 35 facile 1 casserole 2',
    'Escalope de dinde 2, Carotte 2, Champignon de Paris 150, Bouillon cube 1, Crème fraîche 100, Maïzena 10, Citron 0.5, Riz 150, Sel',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Dissoudre le cube de bouillon dans 50 cl d'eau dans une autre casserole et porter à frémissement.
     Couper les 2 escalopes de dinde en cubes de 3 cm. Éplucher les 2 carottes et les couper en rondelles de 5 mm.
     Pocher la dinde et les carottes 15 minutes dans le bouillon frémissant.
     Nettoyer les 150 g de champignons, les couper en quatre et les ajouter 5 minutes.
     Délayer 10 g de maïzena dans 2 c. à s. d'eau froide, l'ajouter au bouillon avec 100 g de crème fraîche, et remuer 2 minutes : la sauce épaissit et nappe.
     Ajouter un trait de jus de citron, saler et servir avec le riz.`,
  ),
  recipe(
    'Rôti de dinde aux pruneaux',
    '🦃 plat volaille 70 moyen 2 poele,four 4',
    'Escalope de dinde 4, Pruneaux 120, Lardons 100, Oignon 2, Vin blanc 150, Pomme de terre 800, Thym, Huile d\'olive, Sel',
    `Préchauffer le four à 180 °C.
     Couper les 4 escalopes de dinde en gros morceaux de 5 cm. Éplucher les 2 oignons et les couper en quartiers.
     Dans une poêle à feu vif avec un filet d'huile d'olive, dorer la dinde 5 minutes, puis les 100 g de lardons et les oignons 3 minutes.
     Éplucher les 800 g de pommes de terre et les couper en morceaux de 4 cm.
     Dans un plat à four, mettre la dinde, les lardons, les oignons, les pommes de terre et les 120 g de pruneaux. Ajouter du thym et du sel.
     Verser 150 ml de vin blanc et un demi-verre d'eau.
     Cuire 45 minutes en arrosant toutes les 15 minutes : les pommes de terre doivent être tendres et les pruneaux confits.`,
  ),
  recipe(
    'Rougail de saucisses fumées',
    '🌶️ plat viande 40 facile 1 casserole 4',
    'Saucisse de Morteau 1, Saucisse 3, Tomate 5, Oignon 2, Gingembre frais 15, Curcuma, Piment, Riz 300, Huile de tournesol, Sel',
    `Couper la saucisse de Morteau et les 3 saucisses en rondelles d'1,5 cm.
     Éplucher les 2 oignons et les émincer. Gratter la peau des 15 g de gingembre et le râper. Couper les 5 tomates en petits dés.
     Chauffer 1 c. à s. d'huile dans une cocotte à feu moyen-vif et dorer les rondelles de saucisse 5 minutes.
     Ajouter les oignons, le gingembre et 1 c. à c. de curcuma, et cuire 4 minutes.
     Ajouter les tomates et une pincée de piment. Saler peu (la Morteau est salée).
     Couvrir et mijoter 25 minutes à feu doux : les tomates doivent fondre en sauce.
     Pendant ce temps, cuire 300 g de riz dans une grande casserole d'eau bouillante salée, et servir avec le rougail.`,
  ),
  recipe(
    'Hachis Parmentier de légumes & lentilles',
    '🥔 plat vege 50 facile 1 four,casserole 4',
    'Lentilles 200, Carotte 2, Oignon 1, Tomates concassées 1, Pomme de terre 900, Lait 200, Beurre 40, Comté 60, Thym, Sel',
    `Éplucher les 2 carottes et l'oignon et les hacher en petits dés.
     Rincer les 200 g de lentilles et les mettre dans une casserole avec les carottes, l'oignon, du thym et trois fois leur volume d'eau.
     Cuire 20 minutes à petits frémissements, puis égoutter. Ajouter la boîte de tomates concassées, saler et cuire encore 5 minutes : le mélange doit être épais.
     Pendant ce temps, éplucher les 900 g de pommes de terre, les couper en morceaux et les cuire 20 minutes dans une autre casserole d'eau salée.
     Les écraser au presse-purée avec 40 g de beurre et 200 ml de lait chaud. Saler.
     Préchauffer le four à 200 °C.
     Étaler les lentilles dans un plat, couvrir de purée et parsemer de 60 g de comté râpé.
     Gratiner 20 minutes : le dessus doit être doré.`,
  ),
  recipe(
    'Escalope à la normande',
    '🍏 plat volaille 25 facile 2 poele,casserole 2',
    'Escalope de dinde 2, Champignon de Paris 150, Cidre 100, Crème fraîche 100, Pomme 1, Tagliatelles 200, Beurre 20, Sel',
    `Cuire les 200 g de tagliatelles dans une grande casserole d'eau bouillante salée, puis les égoutter.
     Saler les 2 escalopes de dinde.
     Faire fondre 10 g de beurre dans une poêle à feu moyen-vif et dorer les escalopes 3 minutes par face. Les réserver.
     Éplucher la pomme, retirer le cœur et la couper en 8 quartiers. Nettoyer les 150 g de champignons et les émincer.
     Dans la même poêle, faire fondre le reste du beurre et dorer la pomme et les champignons 5 minutes.
     Verser 100 ml de cidre en grattant le fond et laisser réduire 2 minutes.
     Ajouter 100 g de crème fraîche et remettre les escalopes 2 minutes dans la sauce.
     Servir avec les tagliatelles.`,
  ),
  recipe(
    'Bœuf mode aux carottes & purée',
    '🥕 plat viande 180 moyen 2 casserole 4',
    'Bœuf à braiser 900, Carotte 6, Oignon 2, Vin blanc 300, Bouillon cube 1, Laurier, Thym, Pomme de terre 800, Lait 150, Beurre 40, Sel',
    `Couper les 900 g de bœuf en gros morceaux de 6 cm et les éponger.
     Chauffer 2 c. à s. d'huile dans une cocotte à feu vif et dorer la viande en 2 fois. Éplucher les 2 oignons, les émincer et les ajouter 5 minutes.
     Verser 300 ml de vin blanc, puis de l'eau chaude avec le cube de bouillon jusqu'à hauteur de la viande. Ajouter une feuille de laurier et du thym, saler.
     Couvrir et mijoter 2 heures à feu doux.
     Éplucher les 6 carottes et les couper en rondelles épaisses d'1 cm. Les ajouter et poursuivre 45 minutes.
     Pendant ce temps, éplucher les 800 g de pommes de terre, les cuire 20 minutes dans une casserole d'eau salée et les écraser avec 40 g de beurre et 150 ml de lait chaud.
     Servir le bœuf et les carottes nappés de sauce, avec la purée.`,
  ),
  recipe(
    'Gratin de penne au chou-fleur & jambon',
    '🧀 plat viande 40 facile 1 casserole,four 4',
    'Penne 250, Chou-fleur 0.5, Jambon blanc 3, Beurre 30, Farine 30, Lait 500, Cheddar 100, Sel',
    `Préchauffer le four à 200 °C.
     Détacher le demi-chou-fleur en petits bouquets de 2 cm.
     Cuire les 250 g de penne dans une grande casserole d'eau bouillante salée, en ajoutant le chou-fleur 6 minutes avant la fin. Égoutter.
     Béchamel : dans la casserole rincée, faire fondre 30 g de beurre, ajouter 30 g de farine et fouetter 1 minute. Verser les 500 ml de lait en fouettant, puis cuire 5 minutes jusqu'à ce qu'elle nappe.
     Hors du feu, ajouter la moitié des 100 g de cheddar râpé et remuer jusqu'à ce qu'il fonde. Saler.
     Couper les 3 tranches de jambon en carrés et mélanger avec les pâtes, le chou-fleur et la sauce.
     Verser dans un plat, parsemer du reste de cheddar et gratiner 20 minutes : le dessus doit être doré.`,
  ),
  recipe(
    'Saumon, crème citronnée aux épinards & pommes vapeur',
    '🐟 plat poisson 25 facile 2 poele,casserole 2',
    'Pavé de saumon 2, Crème liquide 100, Citron 1, Échalote 1, Épinard frais 80, Pomme de terre 500, Beurre 10, Sel',
    `Laver les 500 g de pommes de terre, les couper en deux et les cuire 20 minutes à la vapeur ou dans une casserole d'eau salée.
     Saler les 2 pavés de saumon. Les poser côté peau dans une poêle à feu moyen avec un filet d'huile et les cuire 7 minutes sans les retourner : le dessus doit rester nacré. Les réserver.
     Éplucher l'échalote et la ciseler finement. Laver le citron et râper son zeste.
     Dans la même poêle, faire fondre 10 g de beurre et faire suer l'échalote 2 minutes.
     Ajouter 100 ml de crème liquide, le zeste et le jus d'un demi-citron, puis les 80 g d'épinards. Cuire 2 minutes : les épinards tombent et la sauce épaissit. Saler.
     Servir le saumon nappé de sauce, avec les pommes de terre.`,
  ),
  recipe(
    'Poulet à la bière & frites au four',
    '🍺 plat volaille 50 facile 1 casserole,four 4',
    'Cuisse de poulet 4, Bière 330, Oignon 2, Moutarde, Thym, Pomme de terre 900, Huile de tournesol, Sel',
    `Préchauffer le four à 220 °C.
     Éplucher les 900 g de pommes de terre, les couper en frites d'1 cm, les rincer et les sécher. Les enrober de 2 c. à s. d'huile et de sel, et les étaler sur une plaque.
     Les enfourner 35 minutes en les retournant à mi-cuisson : elles doivent être dorées et croustillantes.
     Pendant ce temps, éplucher les 2 oignons et les émincer.
     Dans une cocotte à feu moyen-vif avec un filet d'huile, dorer les 4 cuisses 5 minutes par face, puis ajouter les oignons 3 minutes.
     Verser les 330 ml de bière, ajouter du thym et 1 c. à s. de moutarde. Saler.
     Couvrir et cuire 35 minutes à feu doux : la viande doit se détacher de l'os.
     Servir le poulet nappé de sauce, avec les frites.`,
  ),
  recipe(
    'Escalopes roulées au jambon, sauce tomate',
    '🍅 plat volaille 40 facile 1 casserole 2',
    'Escalope de dinde 2, Jambon blanc 2, Tomates concassées 1, Oignon 1, Vin blanc 50, Herbes de Provence, Riz 150, Huile d\'olive, Sel',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Aplatir les 2 escalopes de dinde à 5 mm entre deux feuilles de papier cuisson.
     Poser une tranche de jambon sur chaque escalope, rouler serré et ficeler (ou maintenir avec 2 cure-dents).
     Éplucher l'oignon et l'émincer.
     Dans une cocotte à feu moyen-vif avec un filet d'huile d'olive, dorer les roulés 5 minutes en les tournant, puis ajouter l'oignon 3 minutes.
     Verser 50 ml de vin blanc en grattant le fond, puis la boîte de tomates concassées et 1 c. à c. d'herbes de Provence. Saler.
     Couvrir et cuire 25 minutes à feu doux.
     Retirer les ficelles, couper les roulés en tranches épaisses et servir sur le riz avec la sauce.`,
  ),
  recipe(
    'Jambon braisé au vin blanc & purée maison',
    '🥔 plat viande 30 facile 1 casserole,poele 2',
    'Jambon blanc 4, Vin blanc 100, Échalote 1, Crème fraîche 50, Pomme de terre 600, Lait 150, Beurre 40, Muscade, Sel',
    `Éplucher les 600 g de pommes de terre, les couper en morceaux et les cuire 20 minutes dans une casserole d'eau salée.
     Les écraser au presse-purée avec 30 g de beurre et 150 ml de lait chaud. Saler et râper un peu de muscade. Garder au chaud.
     Éplucher l'échalote et la ciseler finement.
     Faire fondre le reste du beurre (10 g) dans une poêle à feu moyen et faire suer l'échalote 2 minutes.
     Poser les 4 tranches de jambon pliées en deux dans la poêle et les réchauffer 1 minute de chaque côté.
     Verser 100 ml de vin blanc et laisser réduire de moitié 3 minutes, en arrosant le jambon.
     Ajouter 50 g de crème fraîche et laisser épaissir 1 minute.
     Servir le jambon nappé de sauce, avec la purée.`,
  ),

  // ---------------------------------------------------------------- monde, encore
  recipe(
    'Poulet satay & riz',
    '🥜 plat volaille 30 facile 2 poele,casserole 2',
    'Blanc de poulet 2, Beurre de cacahuète 50, Lait de coco 150, Sauce soja 20, Curry, Citron vert 1, Riz 150, Concombre 0.5, Cacahuètes 20',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Couper les 2 blancs de poulet en lanières d'1 cm.
     Chauffer un filet d'huile dans une poêle à feu vif et saisir le poulet 5 minutes avec 1 c. à c. de curry : il doit être doré.
     Baisser le feu et ajouter 50 g de beurre de cacahuète, 150 ml de lait de coco et 20 g de sauce soja.
     Remuer 3 minutes : le beurre de cacahuète fond et la sauce devient onctueuse et nappante.
     Couper le demi-concombre en bâtonnets. Concasser les 20 g de cacahuètes.
     Servir le poulet sur le riz, parsemé de cacahuètes, avec le concombre et le citron vert en quartiers.`,
  ),
  recipe(
    'Laab, salade thaïe au poulet haché',
    '🌿 plat volaille 20 facile 1 poele,casserole 2',
    'Blanc de poulet 2, Oignon rouge 0.5, Menthe 1, Coriandre 1, Citron vert 2, Nuoc-mâm, Piment, Salade verte 0.5, Riz 150',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Couper les 2 blancs de poulet en morceaux et les hacher finement au couteau (ou au mixeur par à-coups).
     Cuire le poulet haché dans une poêle à sec à feu moyen 6 minutes en l'émiettant : il doit être cuit sans dorer. Ajouter 2 c. à s. d'eau s'il attache.
     Éplucher le demi-oignon rouge et l'émincer très finement. Effeuiller la menthe et la coriandre.
     Hors du feu, ajouter le jus des 2 citrons verts, 1 c. à s. de nuoc-mâm, une pincée de piment, l'oignon et les herbes. Mélanger.
     Goûter : le laab doit être acidulé, salé et relevé.
     Séparer les feuilles de la demi-salade et servir le poulet dedans, à rouler à la main, avec le riz.`,
  ),
  recipe(
    'Soupe japonaise aux nouilles & tofu',
    '🍜 plat vege 20 facile 1 casserole 2',
    'Tofu 200, Nouilles chinoises 120, Bouillon cube 1, Sauce soja 30, Pak choï 2, Champignon de Paris 100, Oignon nouveau 1, Gingembre frais 10',
    `Couper les 10 g de gingembre en fines rondelles sans l'éplucher.
     Dans une casserole, porter 1 litre d'eau à frémissement avec le cube de bouillon, 30 g de sauce soja et le gingembre.
     Nettoyer les 100 g de champignons et les émincer. Couper les 2 pak choï en quatre dans la longueur.
     Ajouter les champignons et le pak choï au bouillon et cuire 3 minutes.
     Couper les 200 g de tofu en cubes d'1,5 cm et les ajouter délicatement 2 minutes.
     Pendant ce temps, cuire les 120 g de nouilles dans une autre casserole d'eau bouillante, puis les égoutter et les répartir dans deux grands bols.
     Verser la soupe sur les nouilles (sans le gingembre) et parsemer d'oignon nouveau émincé.`,
  ),
  recipe(
    'Okonomiyaki, galette japonaise au chou',
    '🥞 plat viande 30 moyen 1 poele 2',
    'Chou vert 0.25, Farine 100, Œuf 2, Bacon 4, Oignon nouveau 1, Mayonnaise, Sauce Worcestershire, Ketchup',
    `Émincer le quart de chou très finement (2 mm). Émincer l'oignon nouveau.
     Dans un saladier, fouetter les 100 g de farine avec les 2 œufs et 10 cl d'eau jusqu'à une pâte lisse.
     Ajouter le chou et l'oignon nouveau et bien mélanger : il doit y avoir plus de chou que de pâte.
     Chauffer 1 c. à s. d'huile dans une poêle de 24 cm à feu moyen. Verser la préparation et l'aplatir en galette de 2 cm d'épaisseur.
     Poser les 4 tranches de bacon sur le dessus. Cuire 5 minutes : le dessous doit être doré.
     Retourner à l'aide d'une assiette (bacon contre la poêle) et cuire 5 minutes : le bacon doit croustiller.
     Sauce : mélanger 2 c. à s. de ketchup et 1 c. à s. de sauce Worcestershire.
     Napper la galette de sauce, tracer des zébrures de mayonnaise et couper en parts.`,
  ),
  recipe(
    'Pâtes à la puttanesca',
    '🍝 plat vege 20 facile 1 casserole 2',
    'Spaghetti 200, Tomates concassées 1, Olives noires 50, Câpres 20, Ail 2, Piment, Persil 1, Huile d\'olive, Sel',
    `Porter une grande casserole d'eau à ébullition et la saler.
     Éplucher les 2 gousses d'ail et les émincer finement.
     Dans une sauteuse, chauffer 3 c. à s. d'huile d'olive à feu doux avec l'ail et une pincée de piment, 2 minutes, sans colorer.
     Ajouter la boîte de tomates concassées, les 50 g d'olives noires et les 20 g de câpres égouttées. Laisser réduire 10 minutes à feu moyen : la sauce doit être épaisse. Saler peu (olives et câpres sont salées).
     Pendant ce temps, cuire les 200 g de spaghetti le temps indiqué sur le paquet, puis les égoutter.
     Mélanger les pâtes à la sauce 1 minute sur le feu, ajouter le persil haché et servir.`,
  ),
  recipe(
    'Gnocchis à la sorrentine',
    '🍅 plat vege 30 facile 1 casserole,four 2',
    'Gnocchis 500, Coulis de tomate 300, Mozzarella 1, Basilic 1, Parmesan 20, Ail 1, Huile d\'olive, Sel',
    `Éplucher la gousse d'ail et la hacher.
     Dans une casserole, chauffer un filet d'huile d'olive avec l'ail 1 minute à feu doux, puis ajouter 300 g de coulis de tomate et du sel. Laisser réduire 10 minutes.
     Allumer le gril du four.
     Cuire les 500 g de gnocchis dans une grande casserole d'eau bouillante salée : ils sont cuits dès qu'ils remontent à la surface. Les égoutter à l'écumoire.
     Les mélanger à la sauce et verser dans un plat à gratin.
     Égoutter la mozzarella, la déchirer en morceaux et la répartir sur le dessus. Parsemer de 20 g de parmesan râpé.
     Gratiner 10 minutes sous le gril : la mozzarella doit fondre et dorer par endroits.
     Parsemer de feuilles de basilic à la sortie du four.`,
  ),
  recipe(
    'Tortilla wraps mexicains au bœuf haché',
    '🌯 plat viande 25 facile 1 poele 2',
    'Tortilla de blé 4, Steak haché 250, Haricots rouges 1, Maïs en boîte 0.5, Cheddar 60, Salade verte 0.25, Tomate 1, Cumin, Paprika, Crème fraîche 50, Sel',
    `Chauffer une poêle à feu vif et faire dorer les 250 g de viande hachée 5 minutes avec 1 c. à c. de cumin, 1 c. à c. de paprika et du sel, en l'émiettant.
     Ajouter les haricots rouges égouttés et rincés et la demi-boîte de maïs égouttée, et réchauffer 3 minutes. Verser dans un plat et essuyer la poêle.
     Râper les 60 g de cheddar. Couper la tomate en dés et le quart de salade en lanières.
     Garnir le tiers bas de chaque tortilla de viande, de cheddar, de salade, de tomate et d'une cuillère de crème fraîche.
     Replier les côtés, puis rouler serré.
     Poser les wraps dans la poêle à feu moyen, jointure en dessous, et les dorer 1 minute par face : la tortilla devient croustillante et le cheddar fond.`,
  ),
  recipe(
    'Chakchouka aux merguez',
    '🌶️ plat viande 30 facile 1 poele 2',
    'Merguez 4, Œuf 4, Poivron 2, Tomates concassées 1, Oignon 1, Cumin, Pain pita 2, Huile d\'olive, Sel',
    `Couper les 4 merguez en tronçons de 3 cm.
     Chauffer une poêle à feu moyen et dorer les merguez 5 minutes en les retournant. Les réserver en laissant leur gras dans la poêle.
     Éplucher l'oignon et l'émincer. Épépiner les 2 poivrons et les couper en lanières de 5 mm.
     Faire fondre l'oignon et les poivrons 8 minutes dans le gras des merguez, à feu moyen.
     Ajouter la boîte de tomates concassées et 1 c. à c. de cumin, saler et cuire 12 minutes : la sauce doit être épaisse.
     Remettre les merguez, creuser 4 puits et y casser les œufs.
     Couvrir et cuire 6 minutes à feu doux : les blancs pris, les jaunes coulants.
     Servir dans la poêle, avec les pitas réchauffées.`,
  ),
  recipe(
    'Moules à la provençale',
    '🦪 plat poisson 30 facile 2 casserole 2',
    'Moules 1500, Tomates concassées 1, Ail 3, Oignon 1, Vin blanc 100, Herbes de Provence, Persil 1, Baguette 0.5, Huile d\'olive',
    `Gratter les 1,5 kg de moules pour retirer les filaments, puis les rincer dans plusieurs eaux. Jeter celles qui sont cassées ou qui restent ouvertes quand on tapote dessus.
     Éplucher l'oignon et les 3 gousses d'ail et les hacher.
     Dans une grande casserole, chauffer 2 c. à s. d'huile d'olive à feu moyen et faire revenir l'oignon et l'ail 3 minutes.
     Ajouter la boîte de tomates concassées et 1 c. à c. d'herbes de Provence, et cuire 10 minutes : la sauce doit épaissir.
     Verser 100 ml de vin blanc, monter à feu vif, ajouter les moules et couvrir.
     Cuire 6 minutes en secouant la casserole 2 ou 3 fois : toutes les moules doivent s'ouvrir. Jeter celles qui restent fermées.
     Parsemer de persil haché et servir dans des bols avec la sauce, et la baguette pour saucer.`,
  ),
]
