import { recipe } from './dsl'

/** Lot 10 : tour du monde, deuxième étape, et poissons. */
export const PLATS_10 = [
  // ---------------------------------------------------------------- Asie
  recipe(
    'Poulet au citron à la chinoise',
    '🍋 plat volaille 30 moyen 1 poele,casserole 2',
    'Blanc de poulet 2, Maïzena 30, Œuf 1, Citron 2, Sucre 30, Sauce soja 15, Riz 150, Oignon nouveau 1, Huile de tournesol',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Couper les 2 blancs de poulet en morceaux de 2,5 cm.
     Battre l'œuf dans une assiette creuse et mettre 25 g de maïzena dans une autre. Passer le poulet dans l'œuf, puis dans la maïzena.
     Chauffer un fond d'huile (5 mm) dans une poêle à feu moyen-vif et frire le poulet 6 minutes en le retournant : il doit être doré et croustillant. L'égoutter sur du papier absorbant.
     Laver les 2 citrons, râper le zeste d'un citron et presser les deux.
     Dans une petite casserole, chauffer le jus, le zeste, 30 g de sucre, 15 g de sauce soja et 5 cl d'eau. Délayer le reste de maïzena (5 g) dans une cuillère d'eau et l'ajouter en fouettant : la sauce épaissit et devient brillante en 1 minute.
     Napper le poulet de sauce, parsemer d'oignon nouveau émincé et servir sur le riz.`,
  ),
  recipe(
    'Bœuf bulgogi & riz',
    '🥩 plat viande 30 moyen 2 poele,casserole 2',
    'Bœuf émincé 300, Sauce soja 40, Sucre roux 15, Poire 0.5, Ail 2, Huile de sésame, Oignon 1, Riz 150, Graines de sésame 10, Salade verte 0.5',
    `Éplucher la demi-poire et les 2 gousses d'ail. Les mixer avec 40 g de sauce soja, 15 g de sucre roux et 1 c. à c. d'huile de sésame : la poire attendrit la viande.
     Y mariner les 300 g de bœuf émincé au moins 15 minutes.
     Pendant ce temps, cuire 150 g de riz dans une casserole d'eau bouillante salée et l'égoutter.
     Éplucher l'oignon et l'émincer en demi-lunes.
     Chauffer une grande poêle à feu très vif avec un filet d'huile. Saisir le bœuf égoutté et l'oignon 3 minutes en une seule couche : la viande doit caraméliser.
     Parsemer de 10 g de graines de sésame.
     Servir avec le riz et les feuilles de salade : on enveloppe une bouchée de bœuf et de riz dans une feuille.`,
  ),
  recipe(
    'Yakitori de poulet & riz',
    '🍢 plat volaille 30 facile 1 airfryer,poele,casserole 2',
    'Cuisse de poulet 3, Oignon nouveau 2, Sauce soja 40, Miel 20, Gingembre frais 10, Riz 150',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Désosser les 3 cuisses en incisant le long de l'os, et couper la chair en cubes de 3 cm en gardant la peau.
     Couper les 2 oignons nouveaux en tronçons de 3 cm.
     Enfiler sur les piques en alternant poulet et oignon nouveau.
     Sauce : dans une petite casserole, chauffer 40 g de sauce soja, 20 g de miel et le gingembre râpé (10 g) 3 minutes, jusqu'à ce qu'elle épaississe légèrement.
     Cuire les brochettes 12 minutes à 200 °C à l'airfryer (ou à la poêle à feu moyen-vif), en les badigeonnant de sauce 3 fois pendant la cuisson : elles doivent être laquées et légèrement grillées.
     Servir sur le riz, arrosées du reste de sauce.`,
  ),
  recipe(
    'Curry massaman de bœuf',
    '🥜 plat viande 120 moyen 2 casserole 4',
    'Bœuf à braiser 700, Lait de coco 400, Pâte de curry 40, Pomme de terre 500, Oignon 1, Cacahuètes 50, Cannelle, Nuoc-mâm, Sucre roux 15, Riz 300',
    `Couper les 700 g de bœuf en cubes de 4 cm. Éplucher l'oignon et l'émincer.
     Dans une cocotte à feu moyen, chauffer 3 c. à s. de la crème épaisse du dessus de la boîte de lait de coco avec 40 g de pâte de curry, 2 minutes en remuant.
     Ajouter le bœuf et l'oignon et les enrober de pâte 5 minutes.
     Verser le reste des 400 ml de lait de coco, 20 cl d'eau et une pincée de cannelle.
     Couvrir et mijoter 1 h 15 à feu doux.
     Éplucher les 500 g de pommes de terre et les couper en gros cubes de 4 cm. Les ajouter avec les 50 g de cacahuètes et cuire 30 minutes : la viande doit être fondante et les pommes de terre tendres.
     Assaisonner d'1 c. à s. de nuoc-mâm et de 15 g de sucre roux : la sauce doit être à la fois douce, salée et parfumée.
     Pendant ce temps, cuire 300 g de riz dans une grande casserole d'eau bouillante salée et servir avec le curry.`,
  ),
  recipe(
    'Larb de bœuf & riz',
    '🌿 plat viande 20 facile 2 poele,casserole 2',
    'Steak haché 300, Citron vert 2, Nuoc-mâm, Oignon rouge 0.5, Menthe 1, Coriandre 1, Piment, Riz rond 150, Salade verte 0.5',
    `Rincer 150 g de riz rond et le cuire dans 225 ml d'eau, 12 minutes à feu doux et à couvert. Le laisser reposer 10 minutes.
     Chauffer une poêle à feu moyen-vif, sans matière grasse, et cuire les 300 g de viande hachée 6 minutes en l'émiettant : elle doit être cuite et légèrement dorée.
     Éplucher le demi-oignon rouge et l'émincer très finement. Effeuiller la menthe et la coriandre.
     Hors du feu, ajouter le jus des 2 citrons verts, 1 c. à s. de nuoc-mâm, une pincée de piment, l'oignon et les herbes. Mélanger.
     Goûter : le larb doit être acidulé, salé et relevé.
     Séparer les feuilles de la demi-salade et servir la viande dedans, avec le riz.`,
  ),
  recipe(
    'Nouilles sautées au bœuf, champignons & pak choï',
    '🍜 plat viande 25 facile 2 poele,casserole 2',
    'Nouilles chinoises 180, Bœuf émincé 250, Champignon de Paris 120, Pak choï 2, Sauce soja 40, Miel 10, Ail 1, Gingembre frais 10, Huile de tournesol',
    `Cuire les 180 g de nouilles dans une casserole d'eau bouillante le temps indiqué sur le paquet, puis les égoutter et les rincer à l'eau froide.
     Nettoyer les 120 g de champignons et les émincer. Couper la base des 2 pak choï et les émincer en lanières d'1 cm. Éplucher la gousse d'ail et gratter les 10 g de gingembre, puis les hacher.
     Mélanger 40 g de sauce soja et 10 g de miel.
     Chauffer 1 c. à s. d'huile dans une grande poêle à feu très vif et saisir les 250 g de bœuf émincé 2 minutes. Le réserver.
     Dans la même poêle, faire sauter les champignons 3 minutes, puis le pak choï, l'ail et le gingembre 2 minutes.
     Ajouter les nouilles, le bœuf et la sauce, et mélanger 1 minute avec deux spatules.`,
  ),
  recipe(
    'Poisson vapeur au gingembre & soja',
    '🐟 plat poisson 25 facile 2 casserole 2',
    'Cabillaud 350, Gingembre frais 20, Oignon nouveau 2, Sauce soja 30, Huile de sésame, Riz 150, Pak choï 2',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Gratter la peau des 20 g de gingembre et le tailler en julienne très fine. Couper les 2 oignons nouveaux en fins tronçons, puis en lanières.
     Couper les 2 pak choï en deux dans la longueur.
     Porter de l'eau à ébullition dans une grande casserole et poser un panier vapeur (ou une passoire couverte) par-dessus.
     Disposer le pak choï dans le panier, poser les 350 g de cabillaud salé par-dessus et couvrir de gingembre et d'oignon nouveau.
     Couvrir et cuire 10 minutes à la vapeur : le poisson doit être nacré et se détacher en lamelles.
     Disposer dans les assiettes et arroser de 30 g de sauce soja.
     Chauffer 2 c. à s. d'huile de sésame jusqu'à ce qu'elle fume légèrement et la verser sur le gingembre : il grésille et embaume. Servir avec le riz.`,
  ),
  recipe(
    'Soupe de nouilles au porc & champignons',
    '🍜 plat viande 30 facile 1 casserole 2',
    'Échine de porc 200, Nouilles chinoises 120, Champignon de Paris 120, Bouillon cube 2, Sauce soja 30, Gingembre frais 10, Pak choï 2, Œuf 2, Oignon nouveau 1',
    `Gratter les 10 g de gingembre et le couper en rondelles.
     Dans une casserole, porter 1 litre d'eau à frémissement avec les 2 cubes de bouillon, 30 g de sauce soja et le gingembre.
     Couper les 200 g d'échine en fines lanières de 3 mm. Nettoyer les 120 g de champignons et les émincer.
     Ajouter le porc et les champignons et cuire 6 minutes, puis les 2 pak choï coupés en quatre 2 minutes.
     Pendant ce temps, cuire les 2 œufs 6 min 30 dans une autre casserole d'eau bouillante, les refroidir et les écaler.
     Dans la même eau, cuire les 120 g de nouilles le temps indiqué sur le paquet, et les répartir dans deux grands bols.
     Verser le bouillon avec le porc et les légumes sur les nouilles (sans le gingembre).
     Ajouter un œuf coupé en deux et l'oignon nouveau émincé dans chaque bol.`,
  ),
  recipe(
    'Mapo tofu, tofu au porc pimenté',
    '🌶️ plat viande 25 moyen 1 poele,casserole 2',
    'Tofu 300, Échine de porc 150, Ail 2, Gingembre frais 10, Piment, Sauce soja 30, Maïzena 5, Oignon nouveau 1, Riz 150, Huile de tournesol',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Hacher les 150 g d'échine au couteau. Éplucher les 2 gousses d'ail et gratter les 10 g de gingembre, puis les hacher.
     Égoutter les 300 g de tofu (soyeux de préférence) et le couper en cubes de 2 cm.
     Chauffer 1 c. à s. d'huile dans une poêle à feu vif et faire sauter le porc 4 minutes avec l'ail, le gingembre et une pincée de piment (ou plus si on aime fort).
     Ajouter 30 g de sauce soja et 15 cl d'eau, puis le tofu. Mijoter 5 minutes à feu doux, en secouant la poêle plutôt que de remuer pour ne pas casser le tofu.
     Délayer 5 g de maïzena dans une cuillère d'eau froide et l'ajouter : la sauce épaissit et devient brillante en 1 minute.
     Parsemer d'oignon nouveau émincé et servir avec le riz.`,
  ),

  // ---------------------------------------------------------------- Inde
  recipe(
    'Poulet korma',
    '🍛 plat volaille 40 facile 2 casserole 2',
    'Blanc de poulet 2, Oignon 1, Ail 1, Gingembre frais 10, Garam masala, Curcuma, Poudre d\'amande 40, Yaourt nature 1, Crème liquide 80, Riz 150, Sel',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Éplucher l'oignon et le hacher. Éplucher la gousse d'ail et gratter les 10 g de gingembre, puis les râper.
     Chauffer un filet d'huile dans une cocotte à feu moyen et faire revenir l'oignon 5 minutes, puis l'ail, le gingembre, 2 c. à c. de garam masala et ½ c. à c. de curcuma 1 minute.
     Couper les 2 blancs de poulet en cubes de 2,5 cm et les ajouter 3 minutes.
     Ajouter le yaourt, 40 g de poudre d'amande et 10 cl d'eau. Saler.
     Mijoter 15 minutes à feu doux : la sauce doit épaissir et devenir veloutée.
     Ajouter 80 ml de crème liquide et réchauffer 2 minutes.
     Servir avec le riz.`,
  ),
  recipe(
    'Keema, curry de bœuf haché aux petits pois',
    '🍛 plat viande 30 facile 1 poele,casserole 2',
    'Steak haché 300, Petits pois surgelés 150, Oignon 1, Ail 1, Gingembre frais 10, Tomates concassées 1, Garam masala, Riz 150, Coriandre 1, Huile de tournesol, Sel',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Éplucher l'oignon et le hacher. Éplucher la gousse d'ail et gratter les 10 g de gingembre, puis les râper.
     Chauffer un filet d'huile dans une poêle à feu moyen et faire revenir l'oignon 5 minutes, puis l'ail, le gingembre et 2 c. à c. de garam masala 1 minute.
     Ajouter les 300 g de viande hachée, monter à feu vif et la dorer 5 minutes en l'émiettant.
     Ajouter la boîte de tomates concassées et les 150 g de petits pois. Saler.
     Cuire 15 minutes à feu moyen-doux : la sauce doit réduire et enrober la viande.
     Servir avec le riz et la coriandre ciselée.`,
  ),
  recipe(
    'Dahl makhani aux haricots rouges',
    '🫘 plat vege 35 facile 1 casserole 2',
    'Haricots rouges 2, Lentilles 60, Tomates concassées 1, Oignon 1, Ail 2, Gingembre frais 10, Garam masala, Beurre 20, Crème liquide 60, Riz 150, Sel',
    `Rincer les 60 g de lentilles et les cuire 20 minutes dans une casserole d'eau à petits frémissements. Les égoutter.
     Pendant ce temps, cuire 150 g de riz dans une autre casserole d'eau bouillante salée et l'égoutter.
     Éplucher l'oignon et le hacher. Éplucher les 2 gousses d'ail et gratter les 10 g de gingembre, puis les râper.
     Faire fondre 20 g de beurre dans une cocotte à feu moyen et faire revenir l'oignon 5 minutes, puis l'ail, le gingembre et 2 c. à c. de garam masala 1 minute.
     Ajouter la boîte de tomates concassées, les 2 boîtes de haricots rouges égouttées et rincées, et les lentilles. Saler.
     Mijoter 15 minutes à feu doux en écrasant quelques haricots contre la paroi pour épaissir.
     Ajouter 60 ml de crème liquide et remuer : le dahl doit être onctueux.
     Servir avec le riz.`,
  ),
  recipe(
    'Samoussas de légumes au four',
    '🥟 plat vege 45 moyen 1 casserole,poele,four 4',
    'Pâte feuilletée 2, Pomme de terre 300, Petits pois surgelés 100, Oignon 1, Curry, Coriandre 1, Yaourt nature 1, Menthe 1, Salade verte 1, Sel',
    `Éplucher les 300 g de pommes de terre, les couper en petits dés de 1 cm et les cuire 8 minutes dans une casserole d'eau salée. Ajouter les 100 g de petits pois pour les 3 dernières minutes. Égoutter.
     Éplucher l'oignon et le hacher. Le faire fondre 5 minutes dans une poêle avec un filet d'huile, puis ajouter 2 c. à c. de curry.
     Mélanger les pommes de terre, les petits pois, l'oignon et la coriandre ciselée. Saler et laisser tiédir.
     Préchauffer le four à 200 °C.
     Couper chaque pâte feuilletée en bandes de 8 cm de large.
     Déposer une cuillerée de farce en bas d'une bande, replier le coin en diagonale pour former un triangle, puis continuer à plier en triangle jusqu'au bout. Souder avec un peu d'eau.
     Poser les samoussas sur une plaque couverte de papier cuisson et cuire 20 minutes : ils doivent être dorés et gonflés.
     Servir avec le yaourt mélangé à la menthe ciselée, et la salade.`,
  ),

  // ---------------------------------------------------------------- Afrique & Orient
  recipe(
    'Poulet DG aux bananes & légumes',
    '🍌 plat volaille 45 moyen 2 poele 4',
    'Cuisse de poulet 4, Banane 2, Carotte 2, Poivron 1, Haricot vert 200, Oignon 1, Tomate 2, Ail 2, Gingembre frais 10, Huile de tournesol, Sel',
    `Saler les 4 cuisses. Les dorer 5 minutes par face dans une grande sauteuse à feu moyen-vif avec 2 c. à s. d'huile. Les réserver.
     Éplucher l'oignon et les 2 gousses d'ail et les hacher. Gratter les 10 g de gingembre et le râper. Couper les 2 tomates en dés.
     Dans la sauteuse, faire revenir l'oignon, l'ail et le gingembre 3 minutes, puis les tomates 3 minutes.
     Éplucher les 2 carottes et les couper en rondelles. Épépiner le poivron et le couper en lanières. Équeuter les 200 g de haricots verts et les couper en deux.
     Ajouter les légumes, remettre le poulet, saler et ajouter un demi-verre d'eau.
     Couvrir et cuire 25 minutes à feu doux.
     Éplucher les 2 bananes (plantains ou bien fermes), les couper en rondelles épaisses et les dorer 4 minutes dans une poêle à part avec un filet d'huile.
     Ajouter les bananes dorées au poulet au moment de servir.`,
  ),
  recipe(
    'Thieboudienne, riz au poisson & légumes',
    '🐟 plat poisson 60 moyen 2 casserole 4',
    'Cabillaud 500, Riz 300, Carotte 3, Chou vert 0.25, Aubergine 1, Patate douce 1, Oignon 2, Concentré de tomate 60, Persil 1, Ail 2, Huile de tournesol, Sel',
    `Éplucher les 2 oignons et les 2 gousses d'ail et les hacher avec le persil.
     Chauffer 3 c. à s. d'huile dans une grande cocotte à feu moyen et faire revenir ce hachis 5 minutes. Ajouter 60 g de concentré de tomate et remuer 2 minutes.
     Verser 1,5 litre d'eau et saler.
     Éplucher les 3 carottes et la patate douce et les couper en gros morceaux. Couper l'aubergine en 4 et le quart de chou en 2. Ajouter les légumes et cuire 25 minutes à frémissements.
     Ajouter les 500 g de cabillaud en gros morceaux et pocher 8 minutes.
     Sortir le poisson et les légumes à l'écumoire et les garder au chaud sous du papier aluminium.
     Rincer les 300 g de riz, le verser dans le bouillon restant (il en faut environ 60 cl : retirer l'excédent) et cuire 20 minutes à feu doux, à couvert : il doit absorber tout le bouillon et devenir rouge.
     Servir le riz dans un grand plat, avec le poisson et les légumes par-dessus.`,
  ),
  recipe(
    'Chorba, soupe orientale à l\'agneau',
    '🥣 plat viande 70 moyen 2 casserole 4',
    'Épaule d\'agneau 400, Tomates concassées 1, Oignon 1, Pois chiches 1, Coquillettes 80, Coriandre 1, Ras el hanout, Citron 1, Huile d\'olive, Sel',
    `Couper les 400 g d'épaule en petits morceaux de 2 cm en retirant le gras. Éplucher l'oignon et le hacher.
     Chauffer 2 c. à s. d'huile d'olive dans une cocotte à feu moyen-vif et dorer l'agneau 5 minutes avec l'oignon et 2 c. à c. de ras el hanout.
     Ajouter la boîte de tomates concassées et 1,5 litre d'eau. Saler.
     Cuire 45 minutes à frémissements, à couvert : la viande doit être tendre.
     Ajouter les pois chiches égouttés et les 80 g de coquillettes, et cuire 10 minutes.
     Parsemer de coriandre ciselée et servir avec le citron coupé en quartiers à presser dans le bol.`,
  ),
  recipe(
    'Mechouia, salade de poivrons grillés & œufs',
    '🫑 plat vege 40 facile 1 four,casserole 2',
    'Poivron 4, Tomate 3, Ail 2, Œuf 2, Thon en boîte 1, Olives noires 30, Cumin, Huile d\'olive, Pain de campagne 2, Sel',
    `Préchauffer le four à 230 °C.
     Poser les 4 poivrons et les 3 tomates entiers sur une plaque et les griller 25 minutes en les retournant : la peau doit noircir et cloquer.
     Les mettre dans un saladier couvert d'une assiette 10 minutes, puis les peler et retirer les graines des poivrons.
     Pendant ce temps, cuire les 2 œufs 10 minutes dans une casserole d'eau bouillante, les refroidir et les écaler.
     Éplucher les 2 gousses d'ail.
     Hacher finement au couteau les poivrons, les tomates et l'ail ensemble.
     Assaisonner avec 1 c. à c. de cumin, 3 c. à s. d'huile d'olive et du sel.
     Servir avec les œufs coupés en quartiers, le thon égoutté, les 30 g d'olives et le pain.`,
  ),
  recipe(
    'Couscous royal poulet, merguez & boulettes',
    '🥘 plat viande 80 moyen 2 casserole,poele 6',
    'Cuisse de poulet 4, Merguez 6, Steak haché 300, Carotte 4, Courgette 3, Navet 2, Pois chiches 1, Oignon 2, Concentré de tomate 40, Ras el hanout, Semoule 500, Beurre 30, Harissa, Sel',
    `Éplucher les 2 oignons et les émincer. Dans un grand faitout à feu moyen-vif avec un filet d'huile, dorer les 4 cuisses 8 minutes avec les oignons.
     Ajouter 40 g de concentré de tomate et 2 c. à c. de ras el hanout et remuer 1 minute. Verser 2 litres d'eau et saler.
     Éplucher les 4 carottes et les 2 navets et les couper en tronçons de 4 cm. Les ajouter et cuire 30 minutes.
     Couper les 3 courgettes en tronçons de 4 cm, puis en deux. Les ajouter avec les pois chiches égouttés et cuire 15 minutes.
     Pendant ce temps, mélanger les 300 g de viande hachée avec 1 c. à c. de ras el hanout et du sel, et former des boulettes de 3 cm.
     Dans une poêle à feu moyen, cuire les 6 merguez et les boulettes 10 minutes en les retournant : elles doivent être dorées de tous côtés.
     Verser les 500 g de semoule dans un grand saladier avec 30 g de beurre et du sel, couvrir de 500 ml de bouillon bouillant prélevé dans le faitout, couvrir 5 minutes et égrener.
     Servir la semoule avec les viandes, les légumes, le bouillon et la harissa à part.`,
  ),
  recipe(
    'Shakshuka verte aux épinards & feta',
    '🥬 plat vege 20 facile 1 poele 2',
    'Œuf 4, Épinard frais 200, Poireau 1, Ail 1, Feta 80, Cumin, Pain pita 2, Huile d\'olive, Sel',
    `Couper la racine et le vert foncé du poireau, le rincer et l'émincer finement. Éplucher la gousse d'ail et la hacher.
     Chauffer 2 c. à s. d'huile d'olive dans une grande poêle à feu moyen et faire fondre le poireau 6 minutes avec l'ail et 1 c. à c. de cumin.
     Ajouter les 200 g d'épinards par poignées et les laisser tomber 3 minutes en remuant. Saler.
     Creuser 4 puits dans les épinards et y casser les œufs.
     Couvrir et cuire 5 minutes à feu doux : les blancs doivent être pris et les jaunes coulants.
     Émietter les 80 g de feta par-dessus et servir dans la poêle, avec les pitas réchauffées.`,
  ),

  // ---------------------------------------------------------------- Amériques
  recipe(
    'Burritos au poulet & riz',
    '🌯 plat volaille 30 facile 1 poele,casserole 2',
    'Tortilla de blé 2, Blanc de poulet 1, Riz 80, Haricots rouges 1, Cheddar 60, Tomate 1, Salade verte 0.25, Cumin, Paprika, Crème fraîche 40, Sel',
    `Cuire 80 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Couper le blanc de poulet en petits dés d'1 cm.
     Chauffer un filet d'huile dans une poêle à feu vif et saisir le poulet 5 minutes avec ½ c. à c. de cumin, ½ c. à c. de paprika et du sel.
     Ajouter les haricots rouges égouttés et rincés et réchauffer 2 minutes. Verser dans un plat et essuyer la poêle.
     Râper les 60 g de cheddar. Couper la tomate en dés et la salade en lanières.
     Garnir le centre de chaque tortilla de riz, de poulet aux haricots, de cheddar, de crudités et de crème fraîche.
     Replier le bas, puis les côtés, et rouler serré pour bien enfermer la garniture.
     Dorer les burritos 1 minute par face dans la poêle, jointure en dessous d'abord pour la souder.`,
  ),
  recipe(
    'Chili blanc au poulet',
    '🤍 plat volaille 40 facile 1 casserole 4',
    'Blanc de poulet 4, Haricots blancs 2, Oignon 1, Ail 2, Bouillon cube 1, Cumin, Crème fraîche 100, Maïs en boîte 1, Citron vert 1, Coriandre 1, Huile d\'olive, Sel',
    `Éplucher l'oignon et les 2 gousses d'ail et les hacher.
     Chauffer 2 c. à s. d'huile d'olive dans une cocotte à feu moyen et faire revenir l'oignon et l'ail 4 minutes avec 2 c. à c. de cumin.
     Couper les 4 blancs de poulet en dés de 2 cm et les ajouter 4 minutes en remuant.
     Ajouter les 2 boîtes de haricots blancs et la boîte de maïs égouttées, et 50 cl d'eau chaude avec le cube de bouillon.
     Cuire 25 minutes à feu doux. Écraser une partie des haricots contre la paroi pour épaissir la sauce.
     Hors du feu, ajouter 100 g de crème fraîche et le jus du citron vert. Saler.
     Servir parsemé de coriandre.`,
  ),
  recipe(
    'Poulet piri-piri & riz',
    '🌶️ plat volaille 40 facile 1 four,casserole 2',
    'Cuisse de poulet 3, Paprika, Piment, Ail 2, Citron 1, Riz 150, Poivron 1, Huile d\'olive, Sel',
    `Éplucher les 2 gousses d'ail et les râper. Les mélanger avec 2 c. à c. de paprika, une bonne pincée de piment, le jus du citron, 2 c. à s. d'huile d'olive et du sel.
     Entailler les 3 cuisses jusqu'à l'os en 2 endroits et les enrober de marinade. Laisser mariner au moins 20 minutes.
     Préchauffer le four à 210 °C.
     Épépiner le poivron et le couper en lanières. Le mettre dans un plat avec les cuisses par-dessus, peau vers le haut.
     Rôtir 35 minutes : la peau doit être bien colorée et le jus clair quand on pique près de l'os.
     Pendant ce temps, cuire 150 g de riz dans une casserole d'eau bouillante salée.
     Servir le poulet avec le poivron rôti, le riz et le jus du plat.`,
  ),
  recipe(
    'Bœuf mijoté à la mexicaine en tacos',
    '🌮 plat viande 150 moyen 2 casserole 4',
    'Bœuf à braiser 800, Tomates concassées 1, Oignon 2, Ail 3, Cumin, Paprika, Piment, Tortilla de blé 8, Chou rouge 0.25, Citron vert 2, Coriandre 1, Sel',
    `Couper les 800 g de bœuf en morceaux de 5 cm. Éplucher les 2 oignons et les 3 gousses d'ail et les émincer.
     Chauffer 2 c. à s. d'huile dans une cocotte à feu vif et dorer la viande en 3 fois. Remettre toute la viande avec les oignons et l'ail, 3 minutes.
     Ajouter 2 c. à c. de cumin, 2 c. à c. de paprika et une pincée de piment, puis la boîte de tomates concassées et 30 cl d'eau. Saler.
     Couvrir et mijoter 2 heures à feu doux : la viande doit se défaire à la fourchette.
     Sortir la viande, l'effilocher à deux fourchettes, et la remettre dans la sauce. Laisser réduire 10 minutes à découvert : elle doit être juste nappée.
     Émincer le quart de chou rouge très finement.
     Réchauffer les 8 tortillas 30 secondes par face dans une poêle sèche.
     Garnir de bœuf effiloché, de chou, de coriandre et d'un trait de citron vert.`,
  ),
  recipe(
    'Arepas, galettes de maïs garnies',
    '🫓 plat vege 40 moyen 1 poele 2',
    'Farine 150, Maïs en boîte 1, Fromage frais 80, Haricots rouges 1, Avocat 1, Cheddar 60, Sel',
    `Égoutter le maïs et le mixer avec les 150 g de farine, une pincée de sel et 2 à 3 c. à s. d'eau, jusqu'à une pâte souple qui ne colle pas aux mains.
     La diviser en 4 boules et les aplatir en galettes épaisses de 1,5 cm et 10 cm de diamètre.
     Chauffer une poêle à feu moyen, sans matière grasse, et cuire les galettes 6 minutes par face : elles doivent être dorées et sonner creux quand on tapote dessus.
     Pendant ce temps, égoutter et rincer les haricots rouges, et les écraser grossièrement avec une pincée de sel. Couper l'avocat en lamelles. Râper les 60 g de cheddar.
     Fendre chaque arepa en deux sur le côté avec un couteau, sans la séparer, comme une pita.
     La garnir de fromage frais, de haricots, d'avocat et de cheddar.`,
  ),

  // ---------------------------------------------------------------- Europe
  recipe(
    'Goulash végétarien aux haricots',
    '🫘 plat vege 45 facile 1 casserole 4',
    'Haricots rouges 2, Pomme de terre 500, Poivron 2, Oignon 2, Paprika, Tomates concassées 1, Crème fraîche 60, Huile de tournesol, Sel',
    `Éplucher les 2 oignons et les émincer. Épépiner les 2 poivrons et les couper en lanières.
     Chauffer 2 c. à s. d'huile dans une cocotte à feu moyen et faire fondre les oignons et les poivrons 8 minutes.
     Ajouter 1 c. à s. de paprika et remuer 30 secondes.
     Éplucher les 500 g de pommes de terre et les couper en dés de 2 cm. Les ajouter avec la boîte de tomates concassées et 40 cl d'eau. Saler.
     Couvrir et cuire 25 minutes à feu doux : les pommes de terre doivent être tendres.
     Ajouter les 2 boîtes de haricots rouges égouttées et rincées, et réchauffer 5 minutes.
     Servir avec une cuillère de crème fraîche (60 g au total).`,
  ),
  recipe(
    'Pierogi pommes de terre & fromage',
    '🥟 plat vege 70 difficile 1 casserole,poele 4',
    'Farine 300, Œuf 1, Pomme de terre 400, Fromage frais 150, Oignon 2, Beurre 30, Crème fraîche 80, Sel',
    `Pâte : mélanger les 300 g de farine avec l'œuf, une pincée de sel et 12 cl d'eau tiède. Pétrir 5 minutes jusqu'à une pâte souple. Couvrir et laisser reposer 30 minutes.
     Farce : éplucher les 400 g de pommes de terre, les cuire 20 minutes dans une casserole d'eau salée et les écraser.
     Éplucher un oignon, le hacher et le faire fondre 5 minutes dans une poêle avec 10 g de beurre. Le mélanger à la purée avec les 150 g de fromage frais et du sel.
     Étaler la pâte finement (2 mm) sur le plan fariné et découper des disques de 8 cm avec un verre.
     Déposer une cuillerée de farce au centre, replier en demi-lune et souder le bord en pinçant fermement.
     Les pocher par fournées dans une grande casserole d'eau bouillante salée 3 minutes après qu'ils sont remontés à la surface. Les égoutter.
     Émincer le second oignon et le dorer dans la poêle avec le reste du beurre, puis y dorer les pierogi 2 minutes par face.
     Servir avec 80 g de crème fraîche.`,
  ),
  recipe(
    'Fish pie, gratin de poisson à l\'anglaise',
    '🐟 plat poisson 50 moyen 2 casserole,four 4',
    'Cabillaud 400, Saumon fumé 4, Crevette 150, Lait 400, Beurre 50, Farine 30, Petits pois surgelés 100, Pomme de terre 900, Persil 1, Sel',
    `Éplucher les 900 g de pommes de terre, les couper en morceaux et les cuire 20 minutes dans une casserole d'eau salée. Les écraser avec 20 g de beurre et un peu d'eau de cuisson. Saler.
     Pendant ce temps, porter les 400 ml de lait à frémissement dans une autre casserole et y pocher les 400 g de cabillaud 5 minutes à feu doux. Sortir le poisson et garder le lait.
     Sauce : faire fondre 30 g de beurre dans une casserole, ajouter 30 g de farine et fouetter 1 minute. Verser le lait de cuisson en fouettant et cuire 4 minutes jusqu'à ce qu'elle nappe. Saler.
     Préchauffer le four à 200 °C.
     Ajouter à la sauce le cabillaud en gros morceaux, les 4 tranches de saumon fumé en lanières, les 150 g de crevettes décortiquées, les 100 g de petits pois et le persil haché.
     Verser dans un plat à gratin et couvrir de purée en lissant, puis tracer des stries à la fourchette.
     Gratiner 25 minutes : le dessus doit être doré et la sauce bouillonner sur les bords.`,
  ),
  recipe(
    'Cottage pie au bœuf & légumes',
    '🥔 plat viande 60 facile 1 casserole,four 4',
    'Steak haché 500, Carotte 2, Oignon 1, Petits pois surgelés 100, Concentré de tomate 20, Sauce Worcestershire, Bouillon cube 1, Pomme de terre 900, Lait 150, Beurre 40, Cheddar 60, Sel',
    `Éplucher les 900 g de pommes de terre, les couper en morceaux et les cuire 20 minutes dans une casserole d'eau salée. Les écraser avec 40 g de beurre et 150 ml de lait chaud. Saler.
     Éplucher l'oignon et les 2 carottes et les couper en petits dés.
     Dans une cocotte à feu moyen avec un filet d'huile, faire revenir l'oignon et les carottes 5 minutes, puis ajouter les 500 g de viande hachée et la dorer 5 minutes en l'émiettant.
     Ajouter 20 g de concentré de tomate, 1 c. à s. de sauce Worcestershire, 20 cl d'eau chaude avec le cube de bouillon et les 100 g de petits pois.
     Cuire 15 minutes à feu doux : la sauce doit être réduite et nappante.
     Préchauffer le four à 200 °C.
     Étaler la viande dans un plat, couvrir de purée et parsemer de 60 g de cheddar râpé.
     Gratiner 20 minutes : le dessus doit être doré.`,
  ),
  recipe(
    'Smørrebrød, tartines danoises au saumon',
    '🥪 plat poisson 15 facile 2 casserole 2',
    'Pain de campagne 4, Saumon fumé 4, Œuf 2, Fromage frais 80, Concombre 0.5, Aneth 1, Radis 0.5, Citron 0.5',
    `Cuire les 2 œufs 10 minutes dans une casserole d'eau bouillante, les refroidir dans de l'eau froide, les écaler et les couper en rondelles.
     Couper le demi-concombre et les radis en très fines rondelles. Effeuiller l'aneth.
     Tartiner les 4 tranches de pain d'une couche généreuse de fromage frais (80 g au total).
     Poser sur chaque tartine une tranche de saumon fumé pliée en vagues.
     Ajouter quelques rondelles d'œuf, de concombre et de radis, en les faisant se chevaucher joliment.
     Finir avec des pluches d'aneth et un trait de jus de citron.`,
  ),
  recipe(
    'Spätzle au fromage & oignons frits',
    '🧀 plat vege 40 moyen 1 casserole,poele 2',
    'Farine 200, Œuf 3, Lait 50, Comté 100, Oignon 2, Beurre 20, Salade verte 0.5, Muscade, Sel',
    `Pâte : dans un saladier, battre les 200 g de farine avec les 3 œufs, 50 ml de lait, du sel et un peu de muscade, jusqu'à une pâte épaisse et élastique qui fait des bulles (5 minutes de fouet).
     Porter une grande casserole d'eau salée à ébullition.
     Faire tomber la pâte dans l'eau en petits morceaux : la poser sur une planche et racler de fines lanières avec un couteau directement dans l'eau, ou la presser à travers une passoire à gros trous.
     Les spätzle sont cuits dès qu'ils remontent à la surface (2 minutes). Les sortir à l'écumoire et les égoutter.
     Pendant ce temps, éplucher les 2 oignons et les émincer en fines demi-lunes. Les dorer 12 minutes dans une poêle avec 20 g de beurre, à feu moyen : ils doivent être bruns et croustillants.
     Râper les 100 g de comté.
     Dans un plat chaud, alterner une couche de spätzle bien chauds et une couche de comté : il fond au contact.
     Couvrir d'oignons frits et servir avec la salade.`,
  ),
  recipe(
    'Tortilla de patatas au chorizo',
    '🥔 plat viande 40 facile 1 poele 2',
    'Œuf 5, Pomme de terre 400, Oignon 1, Chorizo 60, Huile d\'olive 60, Salade verte 0.5, Sel',
    `Éplucher 400 g de pommes de terre, les couper en deux dans la longueur, puis en lamelles fines de 3 mm.
     Éplucher l'oignon, le couper en deux et l'émincer en fines demi-lunes.
     Chauffer 60 ml d'huile d'olive dans une poêle de 20 à 24 cm à feu moyen-doux. Ajouter les pommes de terre et l'oignon salés, et les confire 20 minutes en remuant de temps en temps : ils doivent être tendres, à peine dorés, sans croûte.
     Pendant ce temps, retirer la peau du chorizo et le couper en dés de 5 mm.
     Battre les 5 œufs dans un grand saladier avec une pincée de sel.
     Égoutter les pommes de terre et l'oignon en gardant l'huile, puis les verser avec le chorizo dans les œufs. Mélanger et laisser reposer 5 minutes.
     Remettre 1 c. à s. de cette huile dans la poêle à feu moyen et verser le mélange. Cuire 6 minutes en décollant les bords à la spatule : le dessous doit être doré et le dessus encore baveux.
     Poser une grande assiette sur la poêle et retourner d'un geste rapide, puis faire glisser la tortilla dans la poêle et cuire 3 minutes de l'autre côté.
     Laisser reposer 5 minutes, couper en parts et servir tiède avec la salade assaisonnée.`,
  ),
  recipe(
    'Paella aux fruits de mer',
    '🦐 plat poisson 50 moyen 3 poele 4',
    'Riz rond 300, Crevette 300, Moules 600, Cabillaud 300, Poivron 1, Oignon 1, Tomates concassées 1, Curcuma, Paprika, Petits pois surgelés 100, Bouillon cube 1, Citron 1, Huile d\'olive, Sel',
    `Gratter et rincer les 600 g de moules. Jeter celles qui sont cassées ou ouvertes.
     Éplucher l'oignon et le hacher. Épépiner le poivron et le couper en lanières. Dissoudre le cube de bouillon dans 80 cl d'eau chaude.
     Chauffer 3 c. à s. d'huile d'olive dans une grande poêle à bords hauts à feu moyen et faire revenir l'oignon et le poivron 5 minutes.
     Ajouter la boîte de tomates concassées, 1 c. à c. de curcuma et 1 c. à c. de paprika, puis les 300 g de riz rond. Remuer 1 minute.
     Verser le bouillon, saler, et cuire 12 minutes à feu moyen sans remuer.
     Couper les 300 g de cabillaud en gros morceaux. Les enfoncer dans le riz avec les 300 g de crevettes et les 100 g de petits pois, puis poser les moules par-dessus, côté ouvert vers le bas.
     Poursuivre 8 minutes : les moules doivent s'ouvrir et le riz avoir absorbé le liquide. Couvrir d'un torchon 5 minutes hors du feu.
     Servir avec le citron coupé en quartiers.`,
  ),
  recipe(
    'Gratin de pâtes à la grecque, feta & épinards',
    '🧀 plat vege 35 facile 1 casserole,four 4',
    'Penne 300, Épinards surgelés 300, Feta 150, Tomates concassées 1, Origan, Œuf 2, Yaourt grec 150, Sel',
    `Préchauffer le four à 190 °C.
     Cuire les 300 g de penne dans une grande casserole d'eau bouillante salée, 2 minutes de moins qu'indiqué. Les égoutter.
     Faire décongeler les 300 g d'épinards et les presser fort entre les mains pour retirer l'eau.
     Mélanger les pâtes avec les épinards, la boîte de tomates concassées, les 150 g de feta émiettée et 1 c. à c. d'origan. Verser dans un plat à gratin.
     Battre les 150 g de yaourt grec avec les 2 œufs et une pincée de sel, et étaler sur les pâtes.
     Gratiner 25 minutes : la couche de yaourt doit être prise et dorée par endroits.`,
  ),

  // ---------------------------------------------------------------- poissons
  recipe(
    'Cabillaud rôti, purée de patate douce & épinards',
    '🐟 plat poisson 30 facile 2 four,casserole 2',
    'Cabillaud 350, Patate douce 2, Épinard frais 100, Beurre 15, Citron 1, Sel',
    `Préchauffer le four à 200 °C.
     Éplucher les 2 patates douces, les couper en morceaux et les cuire 15 minutes dans une casserole d'eau salée. Les écraser avec 15 g de beurre et du sel.
     Saler les 350 g de cabillaud en 2 portions, les arroser d'un filet d'huile et les rôtir 12 minutes sur une plaque : le poisson doit être nacré.
     Pendant ce temps, faire tomber les 100 g d'épinards 2 minutes dans la casserole vidée avec 1 c. à s. d'eau. Saler.
     Servir le cabillaud sur la purée, avec les épinards et le citron coupé en quartiers.`,
  ),
  recipe(
    'Saumon grillé, lentilles & sauce yaourt',
    '🐟 plat poisson 30 facile 2 poele,casserole 2',
    'Pavé de saumon 2, Lentilles 120, Échalote 1, Yaourt grec 100, Aneth 1, Citron 1, Sel',
    `Éplucher l'échalote et la ciseler finement.
     Rincer les 120 g de lentilles et les cuire 20 minutes dans une casserole d'eau à petits frémissements avec l'échalote. Saler en fin de cuisson et égoutter.
     Saler les 2 pavés de saumon côté chair. Les poser côté peau dans une poêle à feu moyen avec un filet d'huile et les cuire 7 minutes sans les retourner : la peau doit être croustillante et le dessus encore nacré.
     Sauce : mélanger les 100 g de yaourt grec avec l'aneth ciselé, le jus d'un demi-citron et une pincée de sel.
     Assaisonner les lentilles d'un filet d'huile et du reste du jus de citron.
     Servir le saumon sur les lentilles, avec la sauce au yaourt.`,
  ),
  recipe(
    'Colin à la provençale & semoule',
    '🐟 plat poisson 25 facile 1 poele 2',
    'Filet de colin 300, Tomates concassées 1, Olives noires 30, Ail 1, Herbes de Provence, Semoule 150, Huile d\'olive, Sel',
    `Éplucher la gousse d'ail et la hacher.
     Chauffer 1 c. à s. d'huile d'olive dans une sauteuse à feu moyen et faire revenir l'ail 30 secondes.
     Ajouter la boîte de tomates concassées, 1 c. à c. d'herbes de Provence et les 30 g d'olives noires. Saler et laisser réduire 8 minutes : la sauce doit épaissir.
     Saler les 300 g de colin en 2 portions et les poser dans la sauce.
     Couvrir et cuire 7 minutes à feu doux : le poisson doit être nacré.
     Pendant ce temps, verser les 150 g de semoule dans un saladier avec un filet d'huile et du sel, couvrir de 150 ml d'eau bouillante, couvrir 5 minutes et égrener.
     Servir le poisson et sa sauce sur la semoule.`,
  ),
  recipe(
    'Crevettes sautées au chorizo & pommes de terre',
    '🦐 plat poisson 30 facile 2 poele 2',
    'Crevette 250, Chorizo 60, Pomme de terre 400, Ail 1, Persil 1, Huile d\'olive, Sel',
    `Éplucher les 400 g de pommes de terre et les couper en dés d'1,5 cm. Les rincer et les sécher.
     Chauffer 2 c. à s. d'huile d'olive dans une poêle à feu moyen, ajouter les pommes de terre salées, couvrir et cuire 15 minutes en remuant toutes les 3 minutes : elles doivent être dorées et tendres.
     Retirer la peau des 60 g de chorizo et le couper en dés. Éplucher la gousse d'ail et la hacher.
     Ajouter le chorizo et l'ail et cuire 2 minutes à découvert : le chorizo rend son huile rouge.
     Décortiquer les 250 g de crevettes si besoin et les ajouter 3 minutes à feu vif : elles deviennent roses.
     Parsemer de persil haché et servir.`,
  ),
  recipe(
    'Moules gratinées à l\'ail',
    '🦪 plat poisson 30 moyen 2 casserole,four 2',
    'Moules 1200, Beurre 60, Ail 3, Persil 1, Chapelure 30, Baguette 0.5',
    `Gratter et rincer les 1,2 kg de moules. Jeter celles qui sont cassées ou ouvertes.
     Les mettre dans une grande casserole à sec, couvrir et cuire 5 minutes à feu vif en secouant : elles doivent s'ouvrir. Jeter celles qui restent fermées.
     Les laisser tiédir, puis retirer la coquille vide de chacune et ranger les moules dans leur demi-coquille dans un plat à four.
     Éplucher les 3 gousses d'ail et les hacher finement avec le persil. Les écraser avec les 60 g de beurre mou.
     Déposer une petite noisette de beurre à l'ail sur chaque moule, puis parsemer de 30 g de chapelure.
     Allumer le gril du four et gratiner 5 minutes : le beurre doit grésiller et la chapelure dorer.
     Servir aussitôt avec la baguette pour saucer.`,
  ),
]
