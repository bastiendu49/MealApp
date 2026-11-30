import { recipe } from './dsl'

/** Lot 7 : express (moins de 20 minutes), plats que les enfants aiment, sandwichs et salades. */
export const PLATS_7 = [
  // ---------------------------------------------------------------- express
  recipe(
    'Pâtes au thon & crème citronnée',
    '🍋 plat poisson 15 facile 1 casserole 2',
    'Penne 200, Thon en boîte 1, Crème fraîche 80, Citron 1, Persil 1, Sel, Poivre',
    `Porter une grande casserole d'eau à ébullition et la saler.
     Laver le citron, râper finement son zeste et presser son jus.
     Dans un saladier, mélanger le thon égoutté et émietté avec 80 g de crème fraîche, le zeste, la moitié du jus, du sel et du poivre.
     Cuire les 200 g de penne le temps indiqué sur le paquet. Garder une demi-tasse d'eau de cuisson, puis égoutter.
     Ajouter les pâtes chaudes dans le saladier avec 2 c. à s. d'eau de cuisson et mélanger : la crème doit enrober les pâtes.
     Goûter, ajouter du jus de citron si besoin, et servir parsemé de persil haché.`,
  ),
  recipe(
    'Omelette jambon-fromage & salade',
    '🍳 plat viande 10 facile 1 poele 2',
    'Œuf 5, Jambon blanc 2, Gruyère râpé 50, Beurre 10, Salade verte 0.5, Vinaigre de vin, Huile d\'olive, Sel',
    `Couper les 2 tranches de jambon en lanières d'1 cm.
     Battre les 5 œufs à la fourchette avec une pincée de sel, juste assez pour mélanger blancs et jaunes.
     Faire fondre 10 g de beurre dans une poêle à feu moyen. Verser les œufs et remuer à la spatule 1 minute en ramenant les bords vers le centre.
     Quand le dessous est pris et le dessus encore baveux, répartir le jambon et 50 g de gruyère râpé sur une moitié.
     Replier l'omelette en deux et laisser 30 secondes pour que le fromage fonde. La faire glisser sur l'assiette.
     Assaisonner la demi-salade avec 1 c. à s. de vinaigre de vin, 2 c. à s. d'huile d'olive et du sel, et servir avec l'omelette.`,
  ),
  recipe(
    'Nouilles sautées express aux œufs & légumes',
    '🍜 plat vege 15 facile 1 poele,casserole 2',
    'Nouilles chinoises 150, Œuf 3, Carotte 1, Chou vert 0.25, Sauce soja 30, Oignon nouveau 1, Huile de sésame, Huile de tournesol',
    `Cuire les 150 g de nouilles dans une casserole d'eau bouillante le temps indiqué sur le paquet, puis les égoutter et les rincer à l'eau froide.
     Éplucher la carotte et la tailler en julienne (fins bâtonnets de 2 mm). Émincer le quart de chou en lanières de 5 mm.
     Chauffer 1 c. à s. d'huile dans une grande poêle à feu vif et faire sauter la carotte et le chou 3 minutes : ils doivent rester croquants.
     Pousser les légumes sur le côté, casser les 3 œufs dans l'espace libre et les brouiller 1 minute à la spatule.
     Ajouter les nouilles, 30 g de sauce soja et un filet d'huile de sésame, et mélanger 2 minutes avec deux spatules.
     Parsemer d'oignon nouveau émincé et servir.`,
  ),
  recipe(
    'Quesadillas jambon & cheddar',
    '🫓 plat viande 10 facile 1 poele 2',
    'Tortilla de blé 4, Jambon blanc 3, Cheddar 100, Salade verte 0.5',
    `Râper les 100 g de cheddar. Couper les 3 tranches de jambon en lanières.
     Sur 2 tortillas, répartir la moitié du cheddar, le jambon, puis le reste du cheddar. Couvrir des 2 autres tortillas en appuyant.
     Chauffer une grande poêle à feu moyen, sans matière grasse.
     Cuire chaque quesadilla 2 minutes par face : elle doit être dorée et le fromage fondu. La retourner à l'aide d'une assiette.
     Couper en 4 parts et servir avec la demi-salade assaisonnée.`,
  ),
  recipe(
    'Couscous express aux légumes & pois chiches',
    '🥘 plat vege 15 facile 1 poele 2',
    'Semoule 150, Pois chiches 1, Courgette 1, Poivron 1, Ras el hanout, Raisins secs 20, Menthe 1, Huile d\'olive, Sel',
    `Couper la courgette et le poivron épépiné en dés d'1 cm.
     Chauffer 2 c. à s. d'huile d'olive dans une poêle à feu moyen-vif et faire sauter les légumes 6 minutes avec 1 c. à c. de ras el hanout : ils doivent être tendres et légèrement dorés. Saler.
     Pendant ce temps, verser les 150 g de semoule dans un saladier avec un filet d'huile et du sel, couvrir de 150 ml d'eau bouillante, couvrir d'une assiette 5 minutes et égrener à la fourchette.
     Égoutter et rincer les pois chiches.
     Mélanger la semoule avec les légumes, les pois chiches et les 20 g de raisins secs.
     Parsemer de menthe ciselée et servir chaud ou tiède.`,
  ),
  recipe(
    'Wrap œuf, avocat & bacon',
    '🥑 plat viande 15 facile 1 poele 2',
    'Tortilla de blé 2, Œuf 3, Bacon 4, Avocat 1, Tomate 1, Salade verte 0.25, Sel',
    `Griller les 4 tranches de bacon 2 minutes par face dans une poêle à feu moyen, jusqu'à ce qu'elles soient croustillantes. Les réserver sur du papier absorbant.
     Battre les 3 œufs avec une pincée de sel. Les verser dans la même poêle à feu doux et les brouiller 2 minutes en remuant : ils doivent rester crémeux.
     Couper l'avocat en fines lamelles et la tomate en dés. Laver le quart de salade.
     Réchauffer les 2 tortillas 30 secondes par face.
     Garnir le tiers bas de chaque tortilla de salade, d'œufs brouillés, de bacon, d'avocat et de tomate.
     Replier les côtés, puis rouler serré et couper en deux en biais.`,
  ),
  recipe(
    'Toasts avocat, œuf poché & graines',
    '🥑 plat vege 15 facile 1 casserole 2',
    'Pain de campagne 4, Avocat 2, Œuf 4, Citron 0.5, Graines de sésame 10, Piment, Vinaigre de vin, Sel',
    `Porter une casserole d'eau à petits frémissements avec 2 c. à s. de vinaigre de vin (sans sel).
     Ouvrir les 2 avocats, retirer le noyau et écraser la chair à la fourchette avec le jus du demi-citron et du sel.
     Griller les 4 tranches de pain.
     Casser un œuf dans une tasse, créer un léger tourbillon dans l'eau avec une cuillère et y glisser l'œuf au centre.
     Pocher 3 minutes : le blanc doit être pris et le jaune coulant. Le sortir à l'écumoire et le poser sur de l'essuie-tout. Recommencer avec les autres (2 à la fois au plus).
     Tartiner le pain d'avocat écrasé, poser un œuf poché sur chaque toast.
     Parsemer de 10 g de graines de sésame, d'une pincée de piment et de sel.`,
  ),
  recipe(
    'Poêlée de gnocchis aux lardons & champignons',
    '🥓 plat viande 15 facile 1 poele 2',
    'Gnocchis 500, Lardons 100, Champignon de Paris 150, Crème fraîche 60, Persil 1',
    `Chauffer un filet d'huile dans une grande poêle à feu moyen-vif et dorer les 500 g de gnocchis 6 minutes en remuant : ils doivent être croustillants. Les réserver.
     Nettoyer les 150 g de champignons et les émincer en lamelles.
     Dans la même poêle, faire dorer les 100 g de lardons 3 minutes, puis ajouter les champignons et les faire sauter 5 minutes : ils doivent dorer.
     Remettre les gnocchis, ajouter 60 g de crème fraîche et mélanger 1 minute.
     Parsemer de persil haché et servir.`,
  ),
  recipe(
    'Pâtes pesto, petits pois & jambon cru',
    '🍝 plat viande 15 facile 1 casserole 2',
    'Spaghetti 200, Pesto 60, Petits pois surgelés 120, Jambon cru 4, Parmesan 20',
    `Porter une grande casserole d'eau à ébullition et la saler.
     Cuire les 200 g de spaghetti, en ajoutant les 120 g de petits pois 4 minutes avant la fin. Garder une demi-tasse d'eau de cuisson, puis égoutter.
     Remettre dans la casserole hors du feu avec 60 g de pesto et 2 c. à s. d'eau de cuisson, et mélanger : la sauce doit enrober les pâtes.
     Répartir dans les assiettes et poser par-dessus les 4 tranches de jambon cru déchirées en lanières.
     Parsemer de 20 g de parmesan râpé et servir.`,
  ),
  recipe(
    'Croque-galette jambon, œuf & fromage',
    '🥞 plat viande 10 facile 1 poele 2',
    'Galette de sarrasin 2, Jambon blanc 2, Œuf 2, Gruyère râpé 60, Beurre 10',
    `Faire fondre un peu de beurre dans une grande poêle à feu moyen et y poser une galette.
     Quand elle est chaude (1 minute), casser un œuf au centre et l'étaler légèrement avec le dos d'une cuillère, en gardant le jaune intact.
     Disposer une tranche de jambon déchirée et la moitié des 60 g de gruyère autour du jaune.
     Replier les 4 bords de la galette vers le centre pour former un carré, en laissant le jaune visible.
     Couvrir et cuire 2 minutes : le blanc doit être pris, le fromage fondu et le dessous croustillant.
     Faire glisser sur l'assiette et recommencer avec la seconde galette.`,
  ),
  recipe(
    'Salade de riz express au thon & maïs',
    '🍚 plat poisson 15 facile 1 casserole 2',
    'Riz 120, Thon en boîte 1, Maïs en boîte 0.5, Tomate 2, Œuf 2, Mayonnaise, Ciboulette 1, Sel',
    `Cuire 120 g de riz dans une casserole d'eau bouillante salée, en y plongeant les 2 œufs pour les 10 dernières minutes.
     Égoutter, refroidir le riz sous l'eau froide et bien l'égoutter. Refroidir les œufs, les écaler et les couper en morceaux.
     Couper les 2 tomates en dés. Égoutter le thon et la demi-boîte de maïs.
     Mélanger le riz, le thon, le maïs, les tomates et les œufs.
     Lier d'une cuillère de mayonnaise, saler et parsemer de ciboulette ciselée.`,
  ),
  recipe(
    'Crevettes au curry express & riz',
    '🦐 plat poisson 20 facile 2 poele,casserole 2',
    'Crevette 250, Crème liquide 100, Curry, Oignon 0.5, Riz 150, Coriandre 1, Huile de tournesol',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Éplucher le demi-oignon et le hacher finement. Décortiquer les 250 g de crevettes si besoin.
     Chauffer 1 c. à s. d'huile dans une poêle à feu moyen et faire revenir l'oignon 3 minutes avec 2 c. à c. de curry.
     Ajouter les crevettes et les cuire 2 minutes à feu vif : elles deviennent roses.
     Verser 100 ml de crème liquide, saler et laisser napper 2 minutes.
     Servir sur le riz, parsemé de coriandre ciselée.`,
  ),

  // ---------------------------------------------------------------- les enfants aiment
  recipe(
    'Coquillettes jambon-fromage gratinées',
    '🧀 plat viande 25 facile 1 casserole,four 2',
    'Coquillettes 200, Jambon blanc 3, Crème fraîche 60, Gruyère râpé 80, Beurre 10',
    `Allumer le gril du four.
     Cuire les 200 g de coquillettes dans une grande casserole d'eau bouillante salée le temps indiqué sur le paquet, puis les égoutter.
     Couper les 3 tranches de jambon en carrés d'1 cm.
     Remettre les pâtes dans la casserole avec le jambon, 60 g de crème fraîche, 10 g de beurre et la moitié des 80 g de gruyère râpé. Mélanger jusqu'à ce que le fromage fonde.
     Verser dans un plat à gratin et couvrir du reste de gruyère.
     Gratiner 10 minutes sous le gril : le dessus doit être doré et croustillant.`,
  ),
  recipe(
    'Mini-pizzas sur pain de mie',
    '🍕 plat viande 15 facile 1 four,airfryer 2',
    'Pain de mie 4, Coulis de tomate 80, Jambon blanc 2, Mozzarella 1, Origan, Salade verte 0.5',
    `Préchauffer le four à 200 °C (ou l'airfryer).
     Tartiner les 4 tranches de pain de mie de coulis de tomate (80 g au total), jusqu'aux bords pour qu'ils ne brûlent pas.
     Couper les 2 tranches de jambon en morceaux et la mozzarella égouttée en petits dés.
     Répartir le jambon et la mozzarella, et saupoudrer d'origan.
     Cuire 8 minutes au four (5 minutes à l'airfryer) : le fromage doit être fondu et le pain croustillant.
     Servir avec la demi-salade assaisonnée.`,
  ),
  recipe(
    'Purée, steak haché & petits pois',
    '🥔 plat viande 30 facile 1 casserole,poele 2',
    'Pomme de terre 500, Lait 120, Beurre 30, Steak haché 250, Petits pois surgelés 200, Sel',
    `Éplucher les 500 g de pommes de terre, les couper en morceaux et les cuire 20 minutes dans une casserole d'eau froide salée portée à ébullition.
     Les écraser au presse-purée avec 20 g de beurre et 120 ml de lait chaud. Saler et garder au chaud.
     Dans une petite casserole, cuire les 200 g de petits pois 5 minutes avec le reste du beurre (10 g) et 3 c. à s. d'eau, à couvert. Saler.
     Chauffer une poêle à feu vif avec un filet d'huile et cuire les steaks 3 minutes par face pour une cuisson à point. Saler.
     Servir les steaks avec la purée et les petits pois.`,
  ),
  recipe(
    'Hachis de poisson & purée gratinée',
    '🐟 plat poisson 35 facile 1 casserole,four 2',
    'Filet de colin 300, Pomme de terre 500, Lait 200, Beurre 30, Gruyère râpé 50, Persil 1, Sel',
    `Éplucher les 500 g de pommes de terre, les couper en morceaux et les cuire 20 minutes dans une casserole d'eau salée.
     Pendant ce temps, porter les 200 ml de lait à frémissement dans une autre casserole et y pocher les 300 g de colin 6 minutes à feu doux. L'égoutter en gardant le lait, et l'émietter en retirant les arêtes.
     Écraser les pommes de terre avec 30 g de beurre et le lait de cuisson du poisson. Saler.
     Préchauffer le four à 210 °C.
     Mélanger le poisson avec le persil haché et l'étaler dans un plat à gratin.
     Couvrir de purée et parsemer de 50 g de gruyère râpé.
     Gratiner 15 minutes : le dessus doit être doré.`,
  ),
  recipe(
    'Bâtonnets de poisson maison & purée de carottes',
    '🐠 plat poisson 30 facile 1 airfryer,casserole 2',
    'Filet de colin 300, Chapelure 50, Œuf 1, Carotte 4, Pomme de terre 200, Beurre 20, Sel',
    `Éplucher les 4 carottes et la pomme de terre (200 g), les couper en morceaux et les cuire 20 minutes dans une casserole d'eau salée.
     Les égoutter et les écraser finement avec 20 g de beurre et du sel. Garder au chaud.
     Pendant ce temps, éponger les 300 g de colin et les couper en bâtonnets de 2 cm sur 8 cm. Saler.
     Battre l'œuf dans une assiette creuse et mettre 50 g de chapelure dans une autre.
     Passer chaque bâtonnet dans l'œuf, puis dans la chapelure en appuyant.
     Les cuire 10 minutes à 200 °C à l'airfryer, vaporisés d'un peu d'huile, en les retournant à mi-cuisson : la panure doit être dorée.
     Servir avec la purée de carottes.`,
  ),
  recipe(
    'Gratin de pâtes au poulet & brocoli',
    '🥦 plat volaille 35 facile 1 casserole,poele,four 4',
    'Penne 300, Blanc de poulet 2, Brocoli 1, Crème liquide 200, Gruyère râpé 100, Sel',
    `Préchauffer le four à 200 °C.
     Détacher le brocoli en petits bouquets de 2 cm.
     Cuire les 300 g de penne dans une grande casserole d'eau bouillante salée, en ajoutant le brocoli 5 minutes avant la fin. Égoutter.
     Pendant ce temps, couper les 2 blancs de poulet en dés d'1,5 cm et les dorer 5 minutes dans une poêle à feu moyen-vif avec un filet d'huile. Saler.
     Mélanger les pâtes, le brocoli et le poulet avec 200 ml de crème liquide et du sel, et verser dans un plat à gratin.
     Couvrir de 100 g de gruyère râpé.
     Gratiner 15 minutes : le dessus doit être doré et la crème bouillonner.`,
  ),
  recipe(
    'Boulettes de poulet & riz à la tomate',
    '🍗 plat volaille 30 facile 1 poele,casserole 2',
    'Blanc de poulet 2, Œuf 1, Chapelure 30, Coulis de tomate 300, Riz 150, Parmesan 20, Sel',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Couper les 2 blancs de poulet en morceaux et les hacher au mixeur par à-coups (ou finement au couteau).
     Mélanger le poulet avec l'œuf, 30 g de chapelure, 20 g de parmesan râpé et du sel.
     Former des boulettes de 3 cm entre les paumes mouillées.
     Chauffer un filet d'huile dans une poêle à feu moyen et dorer les boulettes 5 minutes en les faisant rouler.
     Ajouter 300 g de coulis de tomate, couvrir et mijoter 12 minutes à feu doux.
     Servir les boulettes et leur sauce sur le riz.`,
  ),
  recipe(
    'Croque-monsieur au poulet',
    '🥪 plat volaille 15 facile 1 poele,four,airfryer 2',
    'Pain de mie 4, Blanc de poulet 1, Fromage frais 40, Gruyère râpé 60, Salade verte 0.5',
    `Saler le blanc de poulet et le cuire dans une poêle à feu moyen avec un filet d'huile, 6 minutes par face.
     Le laisser tiédir et l'émincer en fines lamelles.
     Préchauffer le four à 200 °C (ou l'airfryer).
     Tartiner 2 tranches de pain de mie de fromage frais (40 g au total).
     Garnir de poulet et de la moitié des 60 g de gruyère, puis refermer avec les 2 autres tranches. Parsemer le dessus du reste de gruyère.
     Cuire 8 minutes au four (6 minutes à l'airfryer) : le pain doit être doré et le fromage fondu.
     Servir avec la demi-salade.`,
  ),
  recipe(
    'Penne aux courgettes fondantes & fromage frais',
    '🥒 plat vege 20 facile 1 casserole,poele 2',
    'Penne 200, Courgette 2, Fromage frais 80, Parmesan 20, Sel',
    `Porter une grande casserole d'eau à ébullition et la saler.
     Râper les 2 courgettes avec la grosse grille.
     Cuire les 200 g de penne le temps indiqué sur le paquet. Garder une demi-tasse d'eau de cuisson, puis égoutter.
     Pendant ce temps, chauffer un filet d'huile dans une poêle à feu moyen et faire fondre les courgettes râpées 5 minutes en remuant : elles doivent rendre leur eau et devenir fondantes. Saler.
     Hors du feu, ajouter les 80 g de fromage frais et 2 c. à s. d'eau de cuisson : c'est la sauce.
     Ajouter les pâtes et mélanger, puis servir avec 20 g de parmesan râpé.`,
  ),
  recipe(
    'Mini-quiches au jambon',
    '🥧 plat viande 35 facile 1 four 4',
    'Pâte brisée 1, Jambon blanc 2, Œuf 2, Crème fraîche 100, Lait 50, Gruyère râpé 60, Salade verte 1, Sel',
    `Préchauffer le four à 180 °C.
     Dérouler la pâte brisée et y découper 12 disques avec un verre (un peu plus grands que les alvéoles du moule).
     Garnir les alvéoles d'un moule à muffins beurré avec les disques, en remontant sur les bords.
     Couper les 2 tranches de jambon en petits dés et les répartir au fond.
     Battre les 2 œufs avec 100 g de crème fraîche, 50 ml de lait et un peu de sel. Remplir les alvéoles aux trois quarts.
     Parsemer de 60 g de gruyère râpé.
     Cuire 20 minutes : les quiches doivent être gonflées et dorées. Laisser tiédir 5 minutes avant de démouler.
     Servir avec la salade assaisonnée.`,
  ),

  // ---------------------------------------------------------------- sandwichs & burgers
  recipe(
    'Bagel saumon fumé & fromage frais',
    '🥯 plat poisson 10 facile 2 sans-cuisson 2',
    'Pain à burger 2, Saumon fumé 4, Fromage frais 80, Concombre 0.5, Oignon rouge 0.25, Aneth 1, Citron 0.5',
    `Couper les 2 pains en deux et les toaster légèrement.
     Ciseler l'aneth. Le mélanger aux 80 g de fromage frais avec le jus du demi-citron.
     Couper le demi-concombre en fines rondelles. Éplucher le quart d'oignon rouge et l'émincer très finement.
     Tartiner les deux faces de chaque pain de fromage frais à l'aneth.
     Garnir de 2 tranches de saumon fumé, de concombre et d'oignon, puis refermer.`,
  ),
  recipe(
    'Panini mozzarella, tomate & pesto',
    '🥪 plat vege 15 facile 1 poele 2',
    'Baguette 1, Mozzarella 1, Tomate 2, Pesto 40, Roquette 30',
    `Couper la baguette en 2 tronçons et les ouvrir en deux sans séparer les moitiés.
     Couper la mozzarella et les 2 tomates en tranches fines. Égoutter les tomates sur de l'essuie-tout.
     Tartiner l'intérieur des pains de pesto (40 g au total), puis garnir de mozzarella, de tomate et de roquette. Refermer.
     Chauffer une poêle à feu moyen sans matière grasse et y poser les paninis.
     Poser une casserole lourde dessus pour les presser, et cuire 3 minutes : ils doivent être dorés et aplatis.
     Les retourner, remettre la casserole et cuire encore 3 minutes : la mozzarella doit être fondue.`,
  ),
  recipe(
    'Burger végétarien aux pois chiches',
    '🍔 plat vege 30 facile 1 poele 2',
    'Pois chiches 1, Carotte 1, Oignon 0.5, Cumin, Chapelure 40, Œuf 1, Pain à burger 2, Cheddar 40, Salade verte 0.25, Tomate 1, Mayonnaise, Sel',
    `Égoutter et rincer les pois chiches, les sécher, puis les écraser grossièrement à la fourchette.
     Éplucher la carotte et la râper finement. Éplucher le demi-oignon et le hacher très finement.
     Mélanger les pois chiches avec la carotte, l'oignon, ½ c. à c. de cumin, l'œuf, 40 g de chapelure et du sel : la pâte doit se tenir quand on la presse.
     Former 2 galettes de 1,5 cm d'épaisseur, un peu plus larges que les pains.
     Les dorer 4 minutes par face dans une poêle à feu moyen avec 2 c. à s. d'huile, en les retournant délicatement. Poser 20 g de cheddar sur chacune la dernière minute et couvrir.
     Toaster les pains dans la poêle 30 secondes.
     Monter les burgers : mayonnaise, salade, galette au cheddar et rondelles de tomate.`,
  ),
  recipe(
    'Sandwich poulet, crudités & sauce yaourt',
    '🥪 plat volaille 15 facile 1 poele 2',
    'Baguette 1, Blanc de poulet 1, Carotte 1, Salade verte 0.25, Tomate 1, Yaourt grec 60, Moutarde',
    `Saler le blanc de poulet et le cuire dans une poêle à feu moyen avec un filet d'huile, 6 minutes par face. Le laisser tiédir et le trancher finement.
     Mélanger les 60 g de yaourt grec avec 1 c. à c. de moutarde.
     Éplucher la carotte et la râper. Couper la tomate en rondelles. Laver le quart de salade.
     Couper la baguette en deux tronçons et les ouvrir.
     Tartiner de sauce, puis garnir de salade, de poulet, de carotte râpée et de tomate.`,
  ),
  recipe(
    'Croque tomate-chèvre au four',
    '🧀 plat vege 15 facile 1 four,airfryer 2',
    'Pain de mie 4, Bûche de chèvre 100, Tomate 1, Miel 10, Thym, Salade verte 0.5',
    `Préchauffer le four à 200 °C (ou l'airfryer).
     Couper la tomate en fines rondelles et l'égoutter sur de l'essuie-tout. Couper les 100 g de chèvre en rondelles.
     Sur 2 tranches de pain de mie, poser les rondelles de tomate et de chèvre, un filet de miel et une pincée de thym.
     Refermer avec les 2 autres tranches.
     Cuire 8 minutes au four (6 minutes à l'airfryer) en retournant à mi-cuisson : le pain doit être doré et le chèvre fondant.
     Servir avec la demi-salade.`,
  ),
  recipe(
    'Burger de saumon & sauce tartare',
    '🍔 plat poisson 25 facile 2 poele 2',
    'Pavé de saumon 2, Pain à burger 2, Mayonnaise, Cornichons 30, Câpres 10, Salade verte 0.25, Tomate 1, Citron 0.5',
    `Retirer la peau des 2 pavés de saumon et les saler.
     Chauffer un filet d'huile dans une poêle à feu moyen-vif et cuire le saumon 3 minutes par face : il doit être doré dehors et rose pâle à cœur.
     Sauce tartare : hacher finement les 30 g de cornichons et les 10 g de câpres. Les mélanger avec 3 c. à s. de mayonnaise et le jus du demi-citron.
     Couper la tomate en rondelles. Laver le quart de salade.
     Toaster les pains 30 secondes dans la poêle.
     Monter les burgers : sauce tartare sur les deux faces, salade, saumon, tomate.`,
  ),
  recipe(
    'Wrap aux pois chiches épicés',
    '🌯 plat vege 15 facile 1 poele 2',
    'Tortilla de blé 2, Pois chiches 1, Cumin, Paprika, Yaourt grec 80, Concombre 0.5, Tomate 1, Salade verte 0.25, Huile d\'olive, Sel',
    `Égoutter, rincer et sécher la boîte de pois chiches dans un torchon.
     Chauffer 2 c. à s. d'huile d'olive dans une poêle à feu moyen-vif et faire sauter les pois chiches 8 minutes avec ½ c. à c. de cumin, ½ c. à c. de paprika et du sel, jusqu'à ce qu'ils croustillent.
     Couper le demi-concombre en bâtonnets et la tomate en dés. Laver le quart de salade.
     Réchauffer les 2 tortillas 30 secondes par face.
     Tartiner chaque tortilla de yaourt grec (80 g au total), puis garnir de crudités et de pois chiches.
     Replier les côtés et rouler serré.`,
  ),

  // ---------------------------------------------------------------- salades-repas
  recipe(
    'Salade de pommes de terre, saucisses & cornichons',
    '🥔 plat viande 25 facile 1 casserole 2',
    'Pomme de terre 500, Saucisse de Strasbourg 4, Cornichons 40, Oignon rouge 0.5, Moutarde, Vinaigre de vin, Huile de tournesol, Persil 1, Sel',
    `Laver les 500 g de pommes de terre et les cuire entières 20 minutes dans une casserole d'eau froide salée portée à ébullition.
     Les égoutter, les peler tièdes et les couper en rondelles d'1 cm.
     Dans la même casserole, réchauffer les 4 saucisses de Strasbourg 5 minutes dans de l'eau frémissante (pas bouillante, elles éclateraient). Les couper en rondelles.
     Vinaigrette : 1 c. à c. de moutarde, 1 c. à s. de vinaigre de vin, 3 c. à s. d'huile et du sel.
     Éplucher le demi-oignon rouge et l'émincer finement. Couper les 40 g de cornichons en rondelles. Hacher le persil.
     Mélanger les pommes de terre tièdes avec la vinaigrette, puis ajouter les saucisses, l'oignon, les cornichons et le persil.`,
  ),
  recipe(
    'Salade de lentilles au saumon fumé',
    '🥗 plat poisson 25 facile 2 casserole 2',
    'Lentilles 150, Saumon fumé 4, Échalote 1, Aneth 1, Moutarde, Vinaigre de cidre, Huile d\'olive, Sel',
    `Rincer les 150 g de lentilles et les cuire 20 minutes à petits frémissements dans une casserole d'eau froide non salée portée à ébullition. Saler en fin de cuisson et égoutter.
     Éplucher l'échalote et la ciseler très finement.
     Vinaigrette : dans un saladier, mélanger 1 c. à c. de moutarde, 1 c. à s. de vinaigre de cidre, l'échalote, du sel et 3 c. à s. d'huile d'olive.
     Ajouter les lentilles encore tièdes et mélanger.
     Couper les 4 tranches de saumon fumé en lanières d'1 cm.
     Servir les lentilles tièdes, couvertes de saumon et d'aneth ciselé.`,
  ),
  recipe(
    'Salade de chou rouge, pommes & noix',
    '🥗 plat vege 15 facile 1 sans-cuisson 2',
    'Chou rouge 0.5, Pomme 1, Noix 40, Bûche de chèvre 80, Vinaigre de cidre, Miel 10, Huile d\'olive, Pain de campagne 2, Sel',
    `Couper le demi-chou rouge en deux, retirer le trognon et l'émincer très finement (2 mm) au couteau.
     Couper la pomme en quatre, retirer le cœur et la tailler en fines lamelles sans l'éplucher.
     Vinaigrette : mélanger 1 c. à s. de vinaigre de cidre, 10 g de miel, 3 c. à s. d'huile d'olive et du sel.
     Mélanger le chou et la pomme avec la vinaigrette et laisser reposer 10 minutes : le chou s'attendrit.
     Concasser les 40 g de noix et émietter les 80 g de chèvre par-dessus.
     Servir avec le pain.`,
  ),
  recipe(
    'Salade d\'endives, roquefort & noix',
    '🥬 plat vege 10 facile 1 sans-cuisson 2',
    'Endive 4, Roquefort 80, Noix 40, Pomme 1, Vinaigre de vin, Huile de tournesol, Pain de campagne 2',
    `Retirer les feuilles abîmées des 4 endives et creuser un petit cône à la base pour enlever la partie amère.
     Les couper en rondelles d'1 cm.
     Couper la pomme en quatre, retirer le cœur et la tailler en fines lamelles.
     Vinaigrette : 1 c. à s. de vinaigre de vin, 3 c. à s. d'huile et une pincée de sel (peu : le roquefort est salé).
     Mélanger les endives et la pomme avec la vinaigrette.
     Ajouter les 80 g de roquefort émietté et les 40 g de noix concassées.
     Servir avec le pain.`,
  ),
  recipe(
    'Salade de poulet, quinoa & avocat',
    '🥑 plat volaille 25 facile 1 poele,casserole 2',
    'Blanc de poulet 2, Quinoa 120, Avocat 1, Tomate cerise 150, Maïs en boîte 0.5, Citron vert 1, Coriandre 1, Huile d\'olive, Sel',
    `Rincer 120 g de quinoa et le cuire dans 240 ml d'eau salée, 12 minutes à feu doux et à couvert. Le laisser gonfler 5 minutes, puis l'étaler pour qu'il tiédisse.
     Saler les 2 blancs de poulet et les cuire à la poêle à feu moyen avec un filet d'huile, 6 minutes par face. Les laisser tiédir et les couper en dés.
     Ouvrir l'avocat, retirer le noyau et couper la chair en dés. Couper les 150 g de tomates cerises en deux. Égoutter la demi-boîte de maïs.
     Mélanger le jus du citron vert avec 2 c. à s. d'huile d'olive et du sel.
     Dans un saladier, mélanger le quinoa, le poulet, l'avocat, les tomates et le maïs avec la sauce.
     Parsemer de coriandre ciselée.`,
  ),
  recipe(
    'Salade de pâtes au thon & poivrons',
    '🥗 plat poisson 20 facile 1 casserole 2',
    'Penne 180, Thon en boîte 1, Poivron 1, Olives noires 30, Tomate 2, Oignon rouge 0.5, Vinaigre de vin, Huile d\'olive, Sel',
    `Cuire les 180 g de penne dans une grande casserole d'eau bouillante salée, puis les égoutter et les rincer à l'eau froide.
     Épépiner le poivron et le couper en petits dés. Couper les 2 tomates en dés. Éplucher le demi-oignon rouge et l'émincer finement.
     Égoutter et émietter le thon.
     Vinaigrette : 1 c. à s. de vinaigre de vin, 3 c. à s. d'huile d'olive et du sel.
     Mélanger les pâtes, le thon, le poivron, les tomates, l'oignon et les 30 g d'olives noires avec la vinaigrette.
     Servir frais.`,
  ),
  recipe(
    'Salade de betterave, chèvre & noix',
    '🍠 plat vege 10 facile 1 sans-cuisson 2',
    'Betterave cuite 2, Chèvre frais 100, Noix 30, Mâche 80, Vinaigre balsamique, Huile d\'olive, Pain de campagne 2, Sel',
    `Couper les 2 betteraves cuites en dés d'1,5 cm (avec des gants si on ne veut pas se colorer les mains).
     Rincer et égoutter les 80 g de mâche.
     Émietter les 100 g de chèvre frais. Concasser les 30 g de noix.
     Disposer la mâche dans les assiettes, puis la betterave, le chèvre et les noix.
     Arroser d'1 c. à s. de vinaigre balsamique et de 2 c. à s. d'huile d'olive, saler.
     Servir avec le pain.`,
  ),
  recipe(
    'Taboulé de semoule au poulet',
    '🌿 plat volaille 20 facile 1 poele 2',
    'Semoule 150, Blanc de poulet 1, Tomate 2, Concombre 0.5, Menthe 1, Persil 1, Citron 2, Huile d\'olive, Sel',
    `Verser les 150 g de semoule dans un saladier avec le jus des 2 citrons, 3 c. à s. d'huile d'olive, du sel et 100 ml d'eau froide.
     Mélanger et laisser gonfler 20 minutes au frais, en égrenant à la fourchette à mi-temps.
     Pendant ce temps, saler le blanc de poulet et le cuire à la poêle à feu moyen avec un filet d'huile, 6 minutes par face. Le laisser tiédir et le couper en petits dés.
     Couper les 2 tomates et le demi-concombre en petits dés de 5 mm.
     Hacher finement la menthe et le persil.
     Mélanger la semoule avec le poulet, les légumes et les herbes. Servir frais.`,
  ),
]
