import { recipe } from './dsl'

/** Lot 14 : dernier lot varié — sportif, airfryer, végé, poisson, cocottes. */
export const PLATS_14 = [
  // ---------------------------------------------------------------- sportif
  recipe(
    'Poulet mariné citron-paprika, quinoa & courgettes',
    '💪 plat volaille 30 facile 1 poele,casserole 2 fit',
    'Blanc de poulet 2, Citron 1, Paprika, Quinoa 160, Courgette 2, Yaourt grec 80, Ail 1, Huile d\'olive, Sel',
    `Couper les 2 blancs de poulet en lanières d'1 cm.
     Éplucher la gousse d'ail et la râper. La mélanger avec le jus du citron, 1 c. à c. de paprika, 1 c. à s. d'huile d'olive et du sel, et y laisser mariner le poulet au moins 10 minutes.
     Pendant ce temps, rincer 160 g de quinoa et le cuire dans 320 ml d'eau salée, 12 minutes à feu doux et à couvert. Laisser gonfler 5 minutes.
     Couper les 2 courgettes en deux dans la longueur, puis en demi-rondelles de 5 mm.
     Chauffer une poêle à feu vif et saisir le poulet égoutté 5 minutes : il doit être doré. Le réserver.
     Dans la même poêle avec un filet d'huile, faire sauter les courgettes 6 minutes à feu vif : elles doivent dorer sans ramollir. Saler.
     Servir le poulet et les courgettes sur le quinoa, avec une cuillère de yaourt grec salé (80 g au total).`,
  ),
  recipe(
    'Steak haché, purée de patate douce & brocoli',
    '🥩 plat viande 30 facile 1 poele,casserole 2 fit',
    'Steak haché 350, Patate douce 2, Brocoli 1, Lait 50, Sel, Poivre',
    `Éplucher les 2 patates douces et les couper en morceaux de 3 cm. Les cuire 15 minutes dans une casserole d'eau salée.
     Détacher le brocoli en bouquets et l'ajouter dans la casserole pour les 6 dernières minutes.
     Sortir le brocoli à l'écumoire, puis égoutter les patates douces et les écraser avec 50 ml de lait chaud, du sel et du poivre.
     Façonner les 350 g de viande en 2 steaks d'1,5 cm d'épaisseur si besoin. Les saler.
     Chauffer une poêle à feu vif et cuire les steaks 3 minutes par face pour une cuisson à point.
     Servir les steaks avec la purée et le brocoli.`,
  ),
  recipe(
    'Bowl thon, quinoa, œuf & avocat',
    '🥑 plat poisson 20 facile 1 casserole 2 fit',
    'Thon en boîte 1, Quinoa 140, Œuf 2, Avocat 1, Tomate cerise 150, Épinard frais 60, Citron 1, Huile d\'olive, Sel',
    `Rincer 140 g de quinoa et le cuire dans 280 ml d'eau salée, 12 minutes à feu doux et à couvert. Laisser gonfler 5 minutes, puis tiédir.
     Cuire les 2 œufs 7 minutes dans une casserole d'eau bouillante, les refroidir dans de l'eau froide et les écaler : le jaune reste fondant.
     Ouvrir l'avocat, retirer le noyau et couper la chair en lamelles. Couper les 150 g de tomates cerises en deux.
     Égoutter le thon et l'émietter en gros morceaux.
     Mélanger le jus du citron avec 2 c. à s. d'huile d'olive et du sel.
     Répartir dans deux bols les 60 g d'épinards, le quinoa, les tomates, l'avocat et le thon. Ajouter les œufs coupés en deux et arroser de sauce.`,
  ),
  recipe(
    'Dinde sautée aux légumes & riz complet',
    '🦃 plat volaille 25 facile 1 poele,casserole 2 fit',
    'Escalope de dinde 2, Riz 160, Poivron 1, Courgette 1, Carotte 1, Sauce soja 30, Gingembre frais 10, Huile de tournesol',
    `Cuire 160 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Couper les 2 escalopes de dinde en lanières d'1 cm.
     Épépiner le poivron, et couper le poivron, la courgette et la carotte épluchée en julienne (fins bâtonnets de 3 mm). Gratter et râper les 10 g de gingembre.
     Chauffer 1 c. à s. d'huile dans une grande poêle à feu vif et saisir la dinde 4 minutes : elle doit être dorée.
     Ajouter les légumes et le gingembre, et faire sauter 4 minutes : ils doivent rester croquants.
     Arroser de 30 g de sauce soja, mélanger 1 minute et servir sur le riz.`,
  ),
  recipe(
    'Crevettes, patate douce rôtie & haricots rouges',
    '🦐 plat poisson 30 facile 2 four,poele 2 fit',
    'Crevette 350, Patate douce 2, Haricots rouges 1, Avocat 1, Citron vert 1, Paprika, Cumin, Huile d\'olive, Sel',
    `Préchauffer le four à 210 °C.
     Éplucher les 2 patates douces et les couper en cubes de 2 cm. Les mélanger avec 1 c. à s. d'huile d'olive, 1 c. à c. de paprika, ½ c. à c. de cumin et du sel, et les rôtir 25 minutes en remuant à mi-cuisson.
     Égoutter et rincer les haricots rouges.
     Ouvrir l'avocat et couper la chair en dés.
     Décortiquer les 350 g de crevettes si besoin. Les saisir 3 minutes dans une poêle à feu vif avec un filet d'huile et une pincée de paprika : elles doivent être roses. Saler.
     Assembler dans les assiettes la patate douce, les haricots, l'avocat et les crevettes, et arroser du jus du citron vert.`,
  ),
  recipe(
    'Œufs, lentilles & légumes verts',
    '🥚 plat vege 30 facile 1 casserole 2 fit',
    'Lentilles 160, Œuf 4, Brocoli 1, Haricot vert 150, Moutarde, Vinaigre de cidre, Huile d\'olive, Sel',
    `Rincer les 160 g de lentilles et les cuire 20 minutes à petits frémissements dans une casserole d'eau froide non salée portée à ébullition. Saler en fin de cuisson et égoutter.
     Détacher le brocoli en petits bouquets. Équeuter les 150 g de haricots verts.
     Cuire brocoli et haricots 6 minutes dans une autre casserole d'eau bouillante salée : ils doivent rester croquants. Les sortir à l'écumoire.
     Dans la même eau, cuire les 4 œufs 7 minutes, les refroidir et les écaler.
     Vinaigrette : 1 c. à c. de moutarde, 1 c. à s. de vinaigre de cidre, 3 c. à s. d'huile d'olive et du sel. En assaisonner les lentilles tièdes.
     Servir les lentilles avec les légumes verts et les œufs coupés en deux.`,
  ),
  recipe(
    'Saumon, boulgour & concombre au yaourt',
    '🐟 plat poisson 25 facile 2 poele,casserole 2 fit',
    'Pavé de saumon 2, Boulgour 150, Concombre 1, Yaourt grec 120, Menthe 1, Citron 1, Sel',
    `Cuire 150 g de boulgour dans une casserole avec 300 ml d'eau salée, 10 minutes à feu doux et à couvert, puis laisser gonfler 5 minutes.
     Saler les 2 pavés de saumon. Les poser côté peau dans une poêle à feu moyen avec un filet d'huile et les cuire 7 minutes sans les retourner : la peau doit croustiller et le dessus rester nacré.
     Râper le concombre, le presser dans les mains pour retirer son eau.
     Le mélanger aux 120 g de yaourt grec avec la menthe ciselée, le jus du citron et une pincée de sel.
     Servir le saumon sur le boulgour, avec le concombre au yaourt.`,
  ),
  recipe(
    'Bœuf, haricots verts & pommes de terre vapeur',
    '🥩 plat viande 25 facile 2 poele,casserole 2 fit',
    'Steak de bœuf 2, Pomme de terre 500, Haricot vert 300, Ail 1, Persil 1, Huile d\'olive, Sel',
    `Laver les 500 g de pommes de terre, les couper en deux et les cuire 20 minutes à la vapeur ou dans une casserole d'eau salée.
     Équeuter les 300 g de haricots verts et les cuire 8 minutes dans une autre casserole d'eau bouillante salée. Les égoutter.
     Sortir les 2 steaks du réfrigérateur 10 minutes avant. Les saisir dans une poêle très chaude avec un filet d'huile, 2 à 3 minutes par face. Saler et réserver.
     Éplucher la gousse d'ail et la hacher avec le persil.
     Dans la même poêle à feu moyen, faire sauter les haricots verts 2 minutes avec un filet d'huile, l'ail et le persil.
     Servir les steaks avec les pommes de terre et les haricots.`,
  ),

  // ---------------------------------------------------------------- airfryer
  recipe(
    'Chipolatas & légumes rôtis à l\'airfryer',
    '🌭 plat viande 25 facile 1 airfryer 2',
    'Chipolata 6, Courgette 1, Poivron 1, Oignon rouge 1, Herbes de Provence, Semoule 120, Huile d\'olive, Sel',
    `Couper la courgette en demi-rondelles d'1 cm, le poivron épépiné en carrés de 2 cm et l'oignon rouge en quartiers.
     Les enrober d'1 c. à s. d'huile d'olive, d'1 c. à c. d'herbes de Provence et de sel.
     Cuire 10 minutes à 200 °C à l'airfryer.
     Piquer les 6 chipolatas, les poser sur les légumes et poursuivre 12 minutes en secouant à mi-cuisson : elles doivent être dorées.
     Pendant ce temps, verser les 120 g de semoule dans un saladier avec un filet d'huile et du sel, couvrir de 120 ml d'eau bouillante, couvrir 5 minutes et égrener.
     Servir les chipolatas et les légumes sur la semoule, arrosés du jus de cuisson.`,
  ),
  recipe(
    'Pommes de terre rôties au paprika & œufs mollets',
    '🥔 plat vege 30 facile 1 airfryer,casserole 2',
    'Pomme de terre 500, Paprika, Œuf 4, Yaourt grec 80, Ciboulette 1, Huile d\'olive, Sel',
    `Laver les 500 g de pommes de terre et les couper en dés de 2 cm.
     Les enrober d'1 c. à s. d'huile d'olive, 1 c. à c. de paprika et du sel.
     Les rôtir 20 minutes à 200 °C à l'airfryer en secouant toutes les 5 minutes : elles doivent être dorées et croustillantes.
     Pendant ce temps, cuire les 4 œufs 6 minutes dans une casserole d'eau bouillante, les plonger dans l'eau froide et les écaler délicatement.
     Mélanger les 80 g de yaourt grec avec la ciboulette ciselée et une pincée de sel.
     Servir les pommes de terre avec les œufs mollets ouverts dessus et la sauce au yaourt.`,
  ),
  recipe(
    'Cabillaud & légumes méditerranéens à l\'airfryer',
    '🐟 plat poisson 25 facile 2 airfryer 2',
    'Cabillaud 350, Courgette 1, Tomate cerise 150, Olives noires 30, Citron 1, Origan, Huile d\'olive, Sel',
    `Couper la courgette en demi-rondelles d'1 cm.
     L'enrober avec les 150 g de tomates cerises d'1 c. à s. d'huile d'olive et de sel.
     Cuire 8 minutes à 200 °C à l'airfryer.
     Saler les 350 g de cabillaud en 2 portions. Les poser sur les légumes avec les 30 g d'olives noires.
     Arroser d'un filet d'huile, saupoudrer d'origan et couvrir de fines rondelles de citron.
     Poursuivre 9 minutes : le poisson doit être nacré et se détacher en lamelles.`,
  ),
  recipe(
    'Wings de chou-fleur à l\'airfryer',
    '🥦 plat vege 30 facile 1 airfryer 2',
    'Chou-fleur 1, Farine 60, Paprika, Sauce barbecue 60, Yaourt grec 100, Pain pita 2, Sel',
    `Détacher le chou-fleur en bouquets de 4 cm.
     Dans un saladier, délayer 60 g de farine avec 1 c. à c. de paprika, du sel et 8 cl d'eau jusqu'à une pâte épaisse comme une pâte à crêpes.
     Y enrober les bouquets et les égoutter un à un.
     Les poser dans le panier sans qu'ils se touchent et les cuire 18 minutes à 200 °C en les retournant à mi-cuisson : ils doivent être dorés et croustillants.
     Les enrober des 60 g de sauce barbecue dans un saladier et les remettre 3 minutes : la sauce caramélise.
     Servir avec les 100 g de yaourt grec salé et les pitas réchauffées.`,
  ),
  recipe(
    'Côtes de porc & pommes à l\'airfryer',
    '🍎 plat viande 30 facile 1 airfryer 2',
    'Côte de porc 2, Pomme 2, Thym, Moutarde, Pomme de terre 300, Huile d\'olive, Sel',
    `Éplucher les 300 g de pommes de terre et les couper en dés de 2 cm. Les enrober d'un filet d'huile et de sel.
     Les cuire 10 minutes à 200 °C à l'airfryer.
     Saler les 2 côtes de porc et les badigeonner d'une fine couche de moutarde.
     Couper les 2 pommes en quartiers et retirer le cœur, sans les éplucher.
     Ajouter les côtes, les pommes et du thym dans le panier.
     Poursuivre 14 minutes en retournant les côtes à mi-cuisson : elles doivent être dorées et juste cuites, et les pommes fondantes.`,
  ),
  recipe(
    'Mini-pizzas pita à l\'airfryer',
    '🍕 plat vege 15 facile 1 airfryer 2',
    'Pain pita 2, Coulis de tomate 80, Mozzarella 1, Champignon de Paris 60, Olives noires 20, Roquette 30, Origan',
    `Nettoyer les 60 g de champignons et les émincer très finement. Couper les 20 g d'olives en rondelles. Égoutter la mozzarella et la couper en petits dés.
     Étaler 40 g de coulis de tomate sur chaque pita, jusqu'aux bords.
     Répartir la mozzarella, les champignons et les olives, et saupoudrer d'origan.
     Cuire 7 minutes à 190 °C à l'airfryer : le fromage doit être fondu et le bord croustillant.
     Ajouter la roquette à la sortie et servir aussitôt.`,
  ),

  // ---------------------------------------------------------------- végé
  recipe(
    'Curry de lentilles & épinards au lait de coco',
    '🍛 plat vege 30 facile 1 casserole 2',
    'Lentilles 150, Lait de coco 200, Épinards surgelés 200, Tomates concassées 1, Oignon 1, Curry, Riz 150, Sel',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Éplucher l'oignon et le hacher.
     Dans une autre casserole à feu moyen avec un filet d'huile, faire revenir l'oignon 4 minutes avec 2 c. à c. de curry.
     Rincer les 150 g de lentilles et les ajouter avec la boîte de tomates concassées, les 200 ml de lait de coco et 40 cl d'eau.
     Cuire 25 minutes à feu doux en remuant de temps en temps : les lentilles doivent être tendres. Ajouter de l'eau si ça attache.
     Ajouter les 200 g d'épinards surgelés et cuire 5 minutes en remuant. Saler.
     Servir avec le riz.`,
  ),
  recipe(
    'Pâtes aux légumes rôtis & feta',
    '🍝 plat vege 35 facile 1 four,casserole 2',
    'Penne 200, Courgette 1, Poivron 1, Tomate cerise 150, Oignon rouge 1, Feta 100, Basilic 1, Huile d\'olive, Sel',
    `Préchauffer le four à 210 °C.
     Couper la courgette en dés, le poivron épépiné en lanières et l'oignon rouge en quartiers. Les mettre dans un plat avec les 150 g de tomates cerises.
     Poser le bloc de 100 g de feta entier au milieu, arroser le tout de 3 c. à s. d'huile d'olive et saler légèrement.
     Rôtir 25 minutes : les légumes doivent être tendres et la feta fondante et dorée.
     Pendant ce temps, cuire les 200 g de penne dans une grande casserole d'eau bouillante salée. Garder une demi-tasse d'eau de cuisson, puis égoutter.
     À la sortie du four, écraser la feta à la fourchette dans le plat et la mélanger aux légumes : elle fait une sauce crémeuse.
     Ajouter les pâtes, 2 c. à s. d'eau de cuisson et le basilic, et mélanger.`,
  ),
  recipe(
    'Omelette aux légumes du jardin',
    '🍳 plat vege 20 facile 1 poele 2',
    'Œuf 5, Courgette 1, Tomate 1, Oignon nouveau 1, Fromage frais 40, Salade verte 0.5, Huile d\'olive, Sel',
    `Couper la courgette en petits dés d'1 cm. Couper la tomate en dés en retirant les graines. Émincer l'oignon nouveau.
     Chauffer 1 c. à s. d'huile d'olive dans une poêle antiadhésive à feu moyen et faire revenir la courgette 4 minutes, puis la tomate et l'oignon nouveau 2 minutes. Saler.
     Battre les 5 œufs avec une pincée de sel et les verser sur les légumes.
     Déposer les 40 g de fromage frais par petites cuillerées.
     Couvrir et cuire 6 à 8 minutes à feu doux : l'omelette doit être prise sur les bords et à peine tremblante au centre.
     Servir avec la demi-salade assaisonnée.`,
  ),
  recipe(
    'Galettes de pois chiches & salade de tomates',
    '🧆 plat vege 30 facile 1 poele 2',
    'Pois chiches 1, Farine 30, Œuf 1, Cumin, Persil 1, Tomate 3, Oignon rouge 0.5, Yaourt grec 80, Huile d\'olive, Sel',
    `Égoutter, rincer et sécher les pois chiches, puis les écraser grossièrement à la fourchette.
     Ajouter 30 g de farine, l'œuf, 1 c. à c. de cumin, le persil haché et du sel. Mélanger : la pâte doit se tenir.
     Former 6 galettes d'1,5 cm d'épaisseur avec les mains humides.
     Les cuire 4 minutes par face dans une poêle à feu moyen avec 2 c. à s. d'huile d'olive : elles doivent être dorées.
     Couper les 3 tomates en quartiers et émincer le demi-oignon rouge. Assaisonner d'huile d'olive et de sel.
     Servir les galettes avec la salade de tomates et une cuillère de yaourt grec salé (80 g au total).`,
  ),
  recipe(
    'Risotto de petit pois, menthe & citron',
    '🫛 plat vege 30 moyen 1 casserole 2',
    'Riz arborio 160, Petits pois surgelés 200, Oignon 1, Bouillon cube 1, Menthe 1, Citron 1, Parmesan 30, Beurre 15',
    `Dissoudre le cube de bouillon dans 75 cl d'eau et le garder chaud.
     Éplucher l'oignon et le hacher finement. Le faire suer 3 minutes dans une grande casserole avec 5 g de beurre, à feu moyen.
     Ajouter les 160 g de riz arborio et remuer 2 minutes : les grains deviennent translucides sur les bords.
     Verser le bouillon louche par louche en remuant, en attendant que chaque louche soit absorbée, pendant 18 minutes. Ajouter les 200 g de petits pois à mi-cuisson.
     Laver le citron et râper son zeste.
     Hors du feu, incorporer le reste du beurre (10 g), 30 g de parmesan râpé, le zeste et la menthe ciselée. Couvrir 2 minutes et servir.`,
  ),
  recipe(
    'Gratin de brocoli & pommes de terre au cheddar',
    '🥦 plat vege 45 facile 1 casserole,four 4',
    'Brocoli 1, Pomme de terre 500, Crème liquide 200, Cheddar 100, Ail 1, Sel',
    `Préchauffer le four à 200 °C.
     Détacher le brocoli en bouquets de 3 cm. Éplucher les 500 g de pommes de terre et les couper en rondelles d'1 cm.
     Cuire pommes de terre et brocoli 10 minutes dans une grande casserole d'eau bouillante salée : ils doivent être à peine tendres. Bien égoutter.
     Les disposer dans un plat à gratin.
     Éplucher la gousse d'ail, la râper et la mélanger aux 200 ml de crème liquide avec du sel. Verser sur les légumes.
     Couvrir de 100 g de cheddar râpé.
     Cuire 25 minutes : le dessus doit être doré et la crème bouillonner.`,
  ),

  // ---------------------------------------------------------------- poissons
  recipe(
    'Papillote de saumon aux légumes & riz',
    '🐟 plat poisson 30 facile 2 four,casserole 2',
    'Pavé de saumon 2, Courgette 1, Carotte 1, Citron 1, Aneth 1, Riz 150, Huile d\'olive, Sel',
    `Préchauffer le four à 200 °C.
     Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Éplucher la carotte et la tailler en julienne (fins bâtonnets de 2 mm), ainsi que la courgette.
     Préparer deux grandes feuilles de papier cuisson. Au centre de chacune, étaler la moitié des légumes et saler.
     Poser un pavé de saumon dessus, saler, ajouter 2 rondelles de citron, de l'aneth et un filet d'huile d'olive.
     Refermer les papillotes en repliant les bords plusieurs fois pour qu'elles soient bien étanches.
     Cuire 18 minutes : le saumon doit être rose pâle à cœur et les légumes tendres.
     Ouvrir les papillotes à table et servir avec le riz.`,
  ),
  recipe(
    'Crevettes à la provençale & riz',
    '🦐 plat poisson 25 facile 2 poele,casserole 2',
    'Crevette 250, Tomates concassées 1, Ail 2, Herbes de Provence, Persil 1, Riz 150, Huile d\'olive, Sel',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Éplucher les 2 gousses d'ail et les hacher.
     Chauffer 2 c. à s. d'huile d'olive dans une poêle à feu moyen et faire revenir l'ail 1 minute.
     Ajouter la boîte de tomates concassées et 1 c. à c. d'herbes de Provence, saler et laisser réduire 8 minutes : la sauce doit épaissir.
     Décortiquer les 250 g de crevettes si besoin et les ajouter 3 minutes : elles deviennent roses.
     Parsemer de persil haché et servir sur le riz.`,
  ),
  recipe(
    'Thon à la tomate & pâtes',
    '🐟 plat poisson 20 facile 1 casserole 2',
    'Spaghetti 200, Thon en boîte 1, Coulis de tomate 250, Oignon 1, Basilic 1, Huile d\'olive, Sel',
    `Porter une grande casserole d'eau à ébullition et la saler.
     Éplucher l'oignon et le hacher. Le faire revenir 4 minutes dans une sauteuse avec 1 c. à s. d'huile d'olive, à feu moyen.
     Ajouter les 250 g de coulis de tomate et le thon égoutté et émietté. Saler et mijoter 8 minutes à feu doux.
     Pendant ce temps, cuire les 200 g de spaghetti le temps indiqué sur le paquet, puis les égoutter.
     Mélanger les pâtes à la sauce et servir avec les feuilles de basilic.`,
  ),
  recipe(
    'Colin en croûte d\'herbes & purée',
    '🐟 plat poisson 30 facile 1 four,casserole 2',
    'Filet de colin 300, Chapelure 30, Persil 1, Ail 1, Beurre 20, Pomme de terre 500, Lait 120, Sel',
    `Éplucher les 500 g de pommes de terre, les couper en morceaux et les cuire 20 minutes dans une casserole d'eau salée. Les écraser avec 120 ml de lait chaud et une noix de beurre. Saler.
     Préchauffer le four à 200 °C.
     Éplucher la gousse d'ail et la hacher avec le persil. Mélanger avec 30 g de chapelure et le reste du beurre fondu (20 g au total).
     Poser les 300 g de colin en 2 portions sur une plaque couverte de papier cuisson et les saler.
     Couvrir le dessus du poisson du mélange aux herbes en tassant.
     Cuire 14 minutes : la croûte doit être dorée et le poisson nacré.
     Servir avec la purée.`,
  ),

  // ---------------------------------------------------------------- cocottes & familial
  recipe(
    'Poulet aux poivrons & chorizo en cocotte',
    '🌶️ plat volaille 50 facile 1 casserole 4',
    'Cuisse de poulet 4, Chorizo 80, Poivron 2, Oignon 1, Tomates concassées 1, Paprika, Riz 300, Huile d\'olive, Sel',
    `Saler les 4 cuisses de poulet. Retirer la peau des 80 g de chorizo et le couper en rondelles.
     Chauffer 1 c. à s. d'huile d'olive dans une cocotte à feu moyen-vif et dorer les cuisses 5 minutes par face avec le chorizo.
     Éplucher l'oignon et l'émincer. Épépiner les 2 poivrons et les couper en lanières.
     Les ajouter et cuire 5 minutes, puis ajouter la boîte de tomates concassées et 1 c. à c. de paprika.
     Couvrir et cuire 35 minutes à feu doux : le poulet doit se détacher de l'os.
     Pendant ce temps, cuire 300 g de riz dans une grande casserole d'eau bouillante salée, et servir avec le poulet.`,
  ),
  recipe(
    'Sauté de porc aux champignons & crème',
    '🍄 plat viande 40 facile 1 casserole 2',
    'Échine de porc 350, Champignon de Paris 200, Oignon 1, Vin blanc 80, Crème fraîche 80, Tagliatelles 200, Sel',
    `Couper les 350 g d'échine en cubes de 3 cm. Éplucher l'oignon et l'émincer.
     Dans une cocotte à feu vif avec un filet d'huile, dorer le porc 5 minutes, puis ajouter l'oignon 3 minutes.
     Verser 80 ml de vin blanc en grattant le fond. Saler, couvrir et cuire 25 minutes à feu doux.
     Nettoyer les 200 g de champignons et les couper en quatre. Les ajouter avec 80 g de crème fraîche et cuire 8 minutes à découvert : la sauce doit épaissir.
     Pendant ce temps, cuire les 200 g de tagliatelles dans une grande casserole d'eau bouillante salée, et servir avec le sauté.`,
  ),
  recipe(
    'Bœuf aux légumes façon pot-au-feu express',
    '🥕 plat viande 60 facile 2 casserole 4',
    'Steak de bœuf 3, Carotte 3, Poireau 2, Pomme de terre 500, Navet 2, Bouillon cube 2, Moutarde, Cornichons 30',
    `Éplucher les 3 carottes, les 2 navets et les 500 g de pommes de terre, et les couper en gros morceaux de 4 cm. Couper la racine et le vert foncé des 2 poireaux, les rincer et les couper en tronçons de 5 cm.
     Dans une grande casserole, porter 1,5 litre d'eau à ébullition avec les 2 cubes de bouillon.
     Ajouter tous les légumes et cuire 35 minutes à frémissements : ils doivent être fondants.
     Couper les 3 steaks en gros cubes de 4 cm.
     Les plonger dans le bouillon frémissant (pas bouillant) 5 minutes : ils doivent rester rosés au centre.
     Servir la viande et les légumes dans des assiettes creuses avec un peu de bouillon, la moutarde et les 30 g de cornichons.`,
  ),
  recipe(
    'Gratin de pâtes aux légumes & mozzarella',
    '🧀 plat vege 35 facile 1 casserole,four 4',
    'Penne 300, Courgette 1, Poivron 1, Coulis de tomate 400, Mozzarella 2, Origan',
    `Préchauffer le four à 200 °C.
     Cuire les 300 g de penne dans une grande casserole d'eau bouillante salée, 2 minutes de moins qu'indiqué. Les égoutter.
     Couper la courgette et le poivron épépiné en dés d'1 cm.
     Dans la casserole vidée, avec un filet d'huile, faire revenir les légumes 6 minutes à feu moyen-vif.
     Ajouter les 400 g de coulis de tomate et 1 c. à c. d'origan, saler et cuire 3 minutes.
     Mélanger avec les pâtes et verser dans un plat à gratin.
     Couvrir des 2 mozzarellas en tranches et gratiner 15 minutes : la mozzarella doit fondre et dorer.`,
  ),
  recipe(
    'Poulet à la crème de parmesan & épinards',
    '🧀 plat volaille 25 facile 1 poele,casserole 2',
    'Blanc de poulet 2, Crème liquide 150, Parmesan 40, Épinard frais 100, Ail 1, Tagliatelles 200, Sel',
    `Cuire les 200 g de tagliatelles dans une grande casserole d'eau bouillante salée, puis les égoutter.
     Couper les 2 blancs de poulet en lanières d'1 cm. Éplucher la gousse d'ail et la hacher.
     Chauffer un filet d'huile dans une poêle à feu moyen-vif et dorer le poulet 5 minutes. Saler.
     Ajouter l'ail 30 secondes, puis 150 ml de crème liquide et 40 g de parmesan râpé. Laisser épaissir 2 minutes en remuant.
     Ajouter les 100 g d'épinards et remuer 1 minute jusqu'à ce qu'ils tombent.
     Mélanger avec les tagliatelles et servir.`,
  ),
  recipe(
    'Parmentier de poulet aux champignons',
    '🥔 plat volaille 50 facile 1 casserole,four 4',
    'Cuisse de poulet 3, Champignon de Paris 200, Oignon 1, Pomme de terre 900, Lait 200, Beurre 40, Gruyère râpé 60, Sel',
    `Mettre les 3 cuisses dans une casserole, couvrir d'eau froide salée et porter à ébullition. Pocher 25 minutes à frémissements.
     Les égoutter, retirer la peau et les os, et effilocher la viande.
     Pendant ce temps, éplucher les 900 g de pommes de terre, les cuire 20 minutes dans une autre casserole d'eau salée et les écraser avec 40 g de beurre et 200 ml de lait chaud.
     Éplucher l'oignon et l'émincer. Nettoyer les 200 g de champignons et les émincer.
     Dans la casserole vidée, avec un filet d'huile, faire revenir l'oignon 3 minutes, puis les champignons 5 minutes. Ajouter le poulet et 3 c. à s. de bouillon de cuisson. Saler.
     Préchauffer le four à 200 °C.
     Étaler le poulet aux champignons dans un plat, couvrir de purée et parsemer de 60 g de gruyère râpé.
     Gratiner 20 minutes : le dessus doit être doré.`,
  ),
  recipe(
    'Escalopes de dinde panées au sésame & riz',
    '🦃 plat volaille 25 facile 1 poele,casserole 2',
    'Escalope de dinde 2, Œuf 1, Graines de sésame 40, Chapelure 30, Riz 150, Brocoli 1, Sauce soja 20, Huile de tournesol',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, en ajoutant le brocoli détaché en petits bouquets 6 minutes avant la fin. Égoutter.
     Aplatir les 2 escalopes à 5 mm entre deux feuilles de papier cuisson. Les saler.
     Battre l'œuf dans une assiette creuse. Dans une autre, mélanger 40 g de graines de sésame et 30 g de chapelure.
     Passer chaque escalope dans l'œuf, puis dans le mélange au sésame en appuyant des deux côtés.
     Chauffer un fond d'huile (3 mm) dans une poêle à feu moyen et dorer les escalopes 3 minutes par face : le sésame doit être doré, pas brûlé.
     Les égoutter sur du papier absorbant et servir avec le riz, le brocoli et 20 g de sauce soja.`,
  ),
  recipe(
    'Soupe de légumes au pistou & croûtons',
    '🌿 plat vege 40 facile 1 casserole 4',
    'Courgette 2, Carotte 2, Pomme de terre 300, Tomate 2, Haricots blancs 1, Pesto 50, Pain de campagne 4, Sel',
    `Couper les 2 courgettes en dés d'1 cm. Éplucher les 2 carottes et les 300 g de pommes de terre et les couper en dés d'1 cm.
     Plonger les 2 tomates 30 secondes dans l'eau bouillante, les peler et les couper en dés.
     Mettre tous les légumes dans une grande casserole avec 1,5 litre d'eau et 2 c. à c. de sel.
     Cuire 25 minutes à frémissements.
     Ajouter les haricots blancs égouttés et cuire 5 minutes.
     Couper les 4 tranches de pain en cubes et les griller 3 minutes dans une poêle avec un filet d'huile : ils doivent être croustillants.
     Servir la soupe avec une cuillère de pesto dans chaque bol (50 g au total) et les croûtons.`,
  ),
  recipe(
    'Poêlée de pâtes, saucisses & légumes',
    '🌭 plat viande 25 facile 1 poele,casserole 2',
    'Penne 180, Saucisse 3, Courgette 1, Poivron 1, Coulis de tomate 200, Parmesan 20',
    `Cuire les 180 g de penne dans une grande casserole d'eau bouillante salée, puis les égoutter.
     Couper les 3 saucisses en rondelles de 1,5 cm. Couper la courgette et le poivron épépiné en dés d'1 cm.
     Dans une grande poêle à feu moyen-vif, dorer les rondelles de saucisse 5 minutes.
     Ajouter les légumes et faire sauter 5 minutes : ils doivent être tendres et dorés.
     Ajouter les 200 g de coulis de tomate, saler et cuire 3 minutes.
     Ajouter les pâtes, mélanger 1 minute et servir avec 20 g de parmesan râpé.`,
  ),
  recipe(
    'Riz au poulet & légumes en cocotte',
    '🍚 plat volaille 40 facile 1 casserole 4',
    'Cuisse de poulet 4, Riz 300, Carotte 2, Petits pois surgelés 150, Oignon 1, Bouillon cube 1, Curcuma, Sel',
    `Éplucher l'oignon et l'émincer. Éplucher les 2 carottes et les couper en petits dés.
     Dissoudre le cube de bouillon dans 70 cl d'eau chaude.
     Dans une cocotte à feu moyen-vif avec un filet d'huile, dorer les 4 cuisses 5 minutes par face avec l'oignon.
     Ajouter les 300 g de riz, 1 c. à c. de curcuma et les carottes, et remuer 1 minute.
     Verser le bouillon, saler, couvrir et cuire 20 minutes à feu doux sans remuer.
     Ajouter les 150 g de petits pois 5 minutes avant la fin.
     Laisser reposer 5 minutes à couvert avant de servir : le riz doit avoir absorbé tout le bouillon.`,
  ),
  recipe(
    'Salade de pâtes poulet-pesto & mozzarella',
    '🥗 plat volaille 20 facile 1 casserole,poele 2',
    'Penne 180, Blanc de poulet 1, Pesto 50, Mozzarella 1, Tomate cerise 200, Roquette 40',
    `Cuire les 180 g de penne dans une grande casserole d'eau bouillante salée, puis les égoutter et les rincer à l'eau froide.
     Saler le blanc de poulet et le cuire dans une poêle à feu moyen avec un filet d'huile, 6 minutes par face. Le laisser tiédir et le couper en dés.
     Couper les 200 g de tomates cerises en deux. Égoutter la mozzarella et la couper en dés.
     Mélanger les pâtes avec 50 g de pesto.
     Ajouter le poulet, la mozzarella et les tomates, et mélanger.
     Ajouter les 40 g de roquette au moment de servir.`,
  ),
  recipe(
    'Gratin de chou-fleur & lardons',
    '🥦 plat viande 40 facile 1 casserole,poele,four 4',
    'Chou-fleur 1, Lardons 120, Crème liquide 200, Gruyère râpé 80, Muscade, Sel',
    `Préchauffer le four à 200 °C.
     Détacher le chou-fleur en bouquets de 4 cm et les cuire 10 minutes dans une grande casserole d'eau bouillante salée. Bien les égoutter.
     Pendant ce temps, dorer les 120 g de lardons 5 minutes dans une poêle à sec, à feu moyen.
     Mélanger le chou-fleur et les lardons dans un plat à gratin.
     Assaisonner les 200 ml de crème liquide de muscade et d'un peu de sel (les lardons sont salés), et les verser dans le plat.
     Couvrir de 80 g de gruyère râpé et gratiner 20 minutes : le dessus doit être doré.`,
  ),
  recipe(
    'Wrap saumon, avocat & quinoa',
    '🌯 plat poisson 20 facile 2 casserole 2',
    'Tortilla de blé 2, Saumon fumé 4, Avocat 1, Quinoa 60, Fromage frais 60, Roquette 30, Citron 0.5',
    `Rincer les 60 g de quinoa et le cuire dans 120 ml d'eau salée, 12 minutes à feu doux et à couvert. Le laisser refroidir.
     Mélanger les 60 g de fromage frais avec le jus du demi-citron.
     Ouvrir l'avocat et couper la chair en lamelles.
     Tartiner les 2 tortillas de fromage frais citronné en laissant 2 cm de bord.
     Répartir sur le tiers bas le quinoa, 2 tranches de saumon fumé, l'avocat et la roquette.
     Replier les côtés et rouler serré, puis couper en deux en biais.`,
  ),
  recipe(
    'Velouté de champignons & poulet',
    '🍄 plat volaille 30 facile 1 casserole 2',
    'Champignon de Paris 300, Blanc de poulet 1, Oignon 1, Bouillon cube 1, Crème liquide 60, Persil 1',
    `Éplucher l'oignon et l'émincer. Nettoyer les 300 g de champignons et les couper en quatre.
     Chauffer un filet d'huile dans une casserole à feu moyen et faire revenir l'oignon 3 minutes, puis les champignons 5 minutes.
     Verser 60 cl d'eau chaude avec le cube de bouillon et ajouter le blanc de poulet entier.
     Cuire 15 minutes à frémissements : le poulet doit être cuit à cœur.
     Sortir le poulet et le couper en petits dés.
     Mixer la soupe avec 60 ml de crème liquide jusqu'à un velouté lisse. Saler.
     Ajouter les dés de poulet et le persil haché, et servir.`,
  ),
  recipe(
    'Tartines de houmous, œufs & légumes croquants',
    '🥚 plat vege 15 facile 1 casserole 2',
    'Pain de campagne 4, Pois chiches 1, Citron 1, Ail 1, Œuf 3, Radis 0.5, Concombre 0.5, Cumin, Huile d\'olive, Sel',
    `Cuire les 3 œufs 10 minutes dans une casserole d'eau bouillante, les refroidir dans de l'eau froide, les écaler et les couper en rondelles.
     Houmous : égoutter et rincer les pois chiches. Éplucher la gousse d'ail. Mixer avec le jus du citron, ½ c. à c. de cumin, 3 c. à s. d'huile d'olive, du sel et 3 à 4 c. à s. d'eau, jusqu'à une crème lisse.
     Couper les radis et le demi-concombre en fines rondelles.
     Griller les 4 tranches de pain.
     Les tartiner généreusement de houmous.
     Garnir de rondelles d'œuf, de radis et de concombre, et finir d'un filet d'huile d'olive et d'une pincée de cumin.`,
  ),
  recipe(
    'Cuisses de poulet à la tomate & olives, semoule',
    '🫒 plat volaille 45 facile 1 casserole 2',
    'Cuisse de poulet 2, Tomates concassées 1, Olives noires 40, Oignon 1, Ail 1, Herbes de Provence, Semoule 150, Huile d\'olive, Sel',
    `Éplucher l'oignon et la gousse d'ail et les émincer.
     Dans une cocotte à feu moyen-vif avec un filet d'huile d'olive, dorer les 2 cuisses 5 minutes par face avec l'oignon et l'ail.
     Ajouter la boîte de tomates concassées, les 40 g d'olives noires et 1 c. à c. d'herbes de Provence. Saler.
     Couvrir et cuire 30 minutes à feu doux : le poulet doit se détacher de l'os.
     Pendant ce temps, verser les 150 g de semoule dans un saladier avec un filet d'huile et du sel, couvrir de 150 ml d'eau bouillante, couvrir 5 minutes et égrener.
     Servir le poulet et sa sauce sur la semoule.`,
  ),
  recipe(
    'Pâtes aux épinards, ail & parmesan',
    '🥬 plat vege 15 facile 1 casserole 2',
    'Spaghetti 200, Épinard frais 150, Ail 2, Parmesan 40, Citron 0.5, Huile d\'olive, Sel',
    `Porter une grande casserole d'eau à ébullition et la saler.
     Éplucher les 2 gousses d'ail et les émincer en lamelles.
     Cuire les 200 g de spaghetti le temps indiqué sur le paquet. Garder une demi-tasse d'eau de cuisson, puis égoutter.
     Dans la casserole vidée, chauffer 3 c. à s. d'huile d'olive à feu doux avec l'ail 2 minutes : il doit à peine blondir.
     Ajouter les 150 g d'épinards et remuer 1 minute jusqu'à ce qu'ils tombent. Saler.
     Ajouter les pâtes, 40 g de parmesan râpé, le jus du demi-citron et 3 c. à s. d'eau de cuisson, et mélanger vivement : la sauce doit enrober les pâtes.`,
  ),
  recipe(
    'Boulettes de saumon & riz au citron',
    '🐟 plat poisson 30 facile 2 poele,casserole 2',
    'Pavé de saumon 2, Œuf 1, Chapelure 30, Aneth 1, Riz 150, Citron 1, Yaourt grec 80, Sel',
    `Laver le citron et râper son zeste. Cuire 150 g de riz dans une casserole d'eau bouillante salée avec la moitié du zeste, puis l'égoutter.
     Retirer la peau des 2 pavés de saumon et les hacher au couteau en petits morceaux de 5 mm.
     Mélanger le saumon avec l'œuf, 30 g de chapelure, l'aneth ciselé et du sel.
     Former des boulettes de 3 cm entre les paumes mouillées.
     Les dorer 8 minutes dans une poêle à feu moyen avec un filet d'huile, en les faisant rouler délicatement.
     Mélanger les 80 g de yaourt grec avec le reste du zeste, le jus du citron et une pincée de sel.
     Servir les boulettes sur le riz, avec la sauce.`,
  ),
  recipe(
    'Fondue de poireaux, œufs mollets & pain grillé',
    '🧄 plat vege 25 facile 1 poele,casserole 2',
    'Poireau 3, Crème fraîche 60, Œuf 4, Pain de campagne 4, Beurre 15, Sel',
    `Couper la racine et le vert foncé des 3 poireaux, les fendre, les rincer et les émincer en fines demi-rondelles.
     Faire fondre 15 g de beurre dans une poêle à feu doux et y faire fondre les poireaux 15 minutes à couvert, en remuant : ils doivent être très tendres sans colorer.
     Ajouter 60 g de crème fraîche, saler et laisser épaissir 2 minutes.
     Pendant ce temps, cuire les 4 œufs 6 minutes dans une casserole d'eau bouillante, les plonger dans l'eau froide et les écaler.
     Griller les 4 tranches de pain.
     Étaler la fondue de poireaux sur le pain et poser un œuf mollet ouvert sur chaque tartine.`,
  ),
  recipe(
    'Bœuf haché, riz & haricots verts à l\'asiatique',
    '🥢 plat viande 25 facile 1 poele,casserole 2',
    'Steak haché 300, Riz 150, Haricot vert 250, Sauce soja 30, Ail 1, Gingembre frais 10, Huile de sésame',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Équeuter les 250 g de haricots verts et les couper en tronçons de 3 cm. Éplucher la gousse d'ail et gratter les 10 g de gingembre, puis les hacher.
     Chauffer un filet d'huile dans une poêle à feu vif et saisir les 300 g de viande hachée 4 minutes avec l'ail et le gingembre, en l'émiettant.
     Ajouter les haricots et 5 c. à s. d'eau, couvrir et cuire 6 minutes : ils doivent rester croquants.
     Arroser de 30 g de sauce soja et d'un filet d'huile de sésame, mélanger 1 minute à découvert.
     Servir sur le riz.`,
  ),
  recipe(
    'Feuilleté au chèvre, miel & noix, salade',
    '🥐 plat vege 25 facile 2 four 2',
    'Pâte feuilletée 1, Bûche de chèvre 150, Miel 20, Noix 30, Salade verte 0.5, Vinaigre balsamique, Huile d\'olive',
    `Préchauffer le four à 200 °C.
     Dérouler la pâte feuilletée et la couper en 4 carrés. Les poser sur une plaque couverte de papier cuisson et les piquer à la fourchette.
     Couper les 150 g de chèvre en rondelles et les répartir au centre des carrés.
     Arroser d'un filet de miel (20 g au total) et parsemer des 30 g de noix concassées.
     Cuire 15 minutes : la pâte doit être gonflée et dorée, et le chèvre fondant.
     Assaisonner la demi-salade avec 1 c. à s. de vinaigre balsamique et 2 c. à s. d'huile d'olive, et servir avec les feuilletés chauds.`,
  ),
  recipe(
    'Poulet sauté aux brocolis & noix de cajou, riz',
    '🥦 plat volaille 25 facile 2 poele,casserole 2 fit',
    'Blanc de poulet 2, Brocoli 1, Noix de cajou 30, Riz 160, Sauce soja 30, Ail 1, Gingembre frais 10, Huile de tournesol',
    `Cuire 160 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Griller les 30 g de noix de cajou 3 minutes dans une poêle à sec : elles doivent blondir. Les réserver.
     Couper les 2 blancs de poulet en dés de 2 cm. Détacher le brocoli en petits bouquets. Éplucher la gousse d'ail et gratter les 10 g de gingembre, puis les hacher.
     Chauffer 1 c. à s. d'huile dans la poêle à feu vif et saisir le poulet 5 minutes.
     Ajouter le brocoli, l'ail, le gingembre et 4 c. à s. d'eau, couvrir et cuire 4 minutes : le brocoli doit rester croquant.
     Ajouter 30 g de sauce soja et les noix de cajou, mélanger 1 minute et servir sur le riz.`,
  ),
  recipe(
    'Galettes de sarrasin au saumon & poireaux',
    '🥞 plat poisson 25 facile 2 poele 2',
    'Galette de sarrasin 2, Pavé de saumon 1, Poireau 1, Crème fraîche 40, Beurre 10, Sel',
    `Couper la racine et le vert foncé du poireau, le rincer et l'émincer finement.
     Faire fondre 5 g de beurre dans une poêle à feu doux et y faire fondre le poireau 10 minutes. Ajouter 40 g de crème fraîche et saler.
     Cuire le pavé de saumon côté peau dans une autre poêle à feu moyen, 7 minutes. Retirer la peau et l'effeuiller.
     Mélanger le saumon à la fondue de poireaux.
     Chauffer une galette dans une grande poêle à feu moyen avec un peu du reste de beurre.
     Garnir le centre de la moitié de la préparation, replier les 4 bords en carré et laisser 2 minutes. Recommencer avec la seconde galette.`,
  ),
  recipe(
    'Tomates mozzarella rôties & pâtes au basilic',
    '🍅 plat vege 25 facile 1 four,casserole 2',
    'Tomate cerise 300, Mozzarella 1, Spaghetti 200, Basilic 1, Ail 1, Huile d\'olive, Sel',
    `Préchauffer le four à 210 °C.
     Mettre les 300 g de tomates cerises dans un plat avec la gousse d'ail écrasée, 3 c. à s. d'huile d'olive et du sel.
     Rôtir 15 minutes : les tomates doivent éclater et rendre leur jus.
     Pendant ce temps, cuire les 200 g de spaghetti dans une grande casserole d'eau bouillante salée, puis les égoutter.
     Verser les pâtes dans le plat et les mélanger avec les tomates éclatées et leur jus, en écrasant quelques tomates à la fourchette.
     Ajouter la mozzarella déchirée et le basilic, et servir aussitôt.`,
  ),
  recipe(
    'Escalopes de dinde aux champignons & purée de carottes',
    '🦃 plat volaille 30 facile 1 poele,casserole 2',
    'Escalope de dinde 2, Champignon de Paris 150, Crème fraîche 60, Carotte 4, Beurre 20, Sel',
    `Éplucher les 4 carottes, les couper en rondelles et les cuire 20 minutes dans une casserole d'eau salée.
     Les égoutter et les écraser avec 15 g de beurre et du sel jusqu'à une purée lisse.
     Saler les 2 escalopes de dinde. Les dorer 3 minutes par face dans une poêle à feu moyen-vif avec le reste du beurre. Les réserver.
     Nettoyer les 150 g de champignons et les émincer. Les faire sauter 5 minutes dans la même poêle.
     Ajouter 60 g de crème fraîche, saler et remettre les escalopes 2 minutes dans la sauce.
     Servir avec la purée de carottes.`,
  ),
  recipe(
    'Soupe de patate douce, gingembre & coco',
    '🍠 plat vege 30 facile 1 casserole 2',
    'Patate douce 2, Gingembre frais 15, Oignon 1, Lait de coco 200, Bouillon cube 1, Citron vert 1, Coriandre 1',
    `Éplucher l'oignon et l'émincer. Gratter les 15 g de gingembre et le râper.
     Chauffer un filet d'huile dans une casserole à feu moyen et faire revenir l'oignon et le gingembre 3 minutes.
     Éplucher les 2 patates douces et les couper en cubes de 2 cm. Les ajouter avec 60 cl d'eau chaude et le cube de bouillon.
     Cuire 20 minutes à frémissements : la patate douce doit s'écraser facilement.
     Mixer avec les 200 ml de lait de coco jusqu'à une soupe veloutée.
     Finir avec le jus du citron vert et servir parsemé de coriandre.`,
  ),
  recipe(
    'Poêlée de crevettes, chorizo & riz',
    '🦐 plat poisson 25 facile 2 poele 2',
    'Crevette 200, Chorizo 60, Riz 150, Poivron 1, Petits pois surgelés 80, Paprika, Bouillon cube 1, Huile d\'olive',
    `Retirer la peau des 60 g de chorizo et le couper en dés. Épépiner le poivron et le couper en dés.
     Dissoudre le cube de bouillon dans 35 cl d'eau chaude.
     Dans une poêle à bords hauts à feu moyen, dorer le chorizo 2 minutes, puis le poivron 3 minutes.
     Ajouter les 150 g de riz et 1 c. à c. de paprika et remuer 1 minute.
     Verser le bouillon, couvrir et cuire 15 minutes à feu doux sans remuer.
     Ajouter les 200 g de crevettes décortiquées et les 80 g de petits pois, couvrir et cuire 5 minutes : les crevettes doivent être roses et le riz avoir absorbé le bouillon.`,
  ),
  recipe(
    'Clafoutis salé courgettes & lardons',
    '🥒 plat viande 40 facile 1 poele,four 4',
    'Courgette 2, Lardons 120, Œuf 4, Farine 60, Lait 250, Gruyère râpé 60, Salade verte 1, Sel',
    `Préchauffer le four à 180 °C.
     Couper les 2 courgettes en rondelles de 5 mm.
     Dans une poêle à feu moyen, dorer les 120 g de lardons 3 minutes, puis ajouter les courgettes et cuire 6 minutes : elles doivent rendre leur eau et dorer.
     Les étaler dans un plat à gratin huilé.
     Fouetter les 4 œufs avec les 60 g de farine, puis ajouter les 250 ml de lait petit à petit jusqu'à une pâte lisse. Saler peu (les lardons le sont).
     Verser la pâte sur les légumes et parsemer de 60 g de gruyère râpé.
     Cuire 30 minutes : le clafoutis doit être gonflé, doré et pris au centre.
     Servir tiède avec la salade.`,
  ),
]
