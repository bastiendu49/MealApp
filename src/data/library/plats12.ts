import { recipe } from './dsl'

/** Lot 12 : un peu de tout, avec des assiettes sportives glissées dans le lot. */
export const PLATS_12 = [
  // ---------------------------------------------------------------- assiettes sportives
  recipe(
    'Poulet grillé, riz basmati & guacamole',
    '🥑 plat volaille 25 facile 2 poele,casserole 2 fit',
    'Blanc de poulet 2, Riz 160, Avocat 1, Tomate 1, Oignon rouge 0.25, Citron vert 1, Haricots rouges 1, Coriandre 1, Paprika, Sel',
    `Rincer 160 g de basmati et le cuire dans une casserole d'eau bouillante salée, puis l'égoutter.
     Égoutter et rincer les haricots rouges, et les réchauffer 3 minutes dans une petite casserole avec 2 c. à s. d'eau et du sel.
     Guacamole : ouvrir l'avocat et écraser la chair à la fourchette. Couper la tomate en tout petits dés en retirant les graines. Hacher très finement le quart d'oignon rouge. Mélanger avec le jus du citron vert, la coriandre ciselée et du sel.
     Saupoudrer les 2 blancs de poulet de paprika et de sel.
     Les griller dans une poêle à feu moyen avec un filet d'huile, 6 minutes par face : ils doivent être marqués et le jus clair.
     Les laisser reposer 3 minutes, puis les trancher en biais.
     Servir le poulet avec le riz, les haricots et une grosse cuillère de guacamole.`,
  ),
  recipe(
    'Bowl dinde, patate douce & chou sauté',
    '🥬 plat volaille 30 facile 1 four,poele 2 fit',
    'Escalope de dinde 2, Patate douce 2, Chou vert 0.25, Pois chiches 1, Yaourt grec 80, Citron 1, Paprika, Huile d\'olive, Sel',
    `Préchauffer le four à 210 °C.
     Éplucher les 2 patates douces et les couper en cubes de 2 cm. Égoutter, rincer et sécher les pois chiches.
     Les mélanger avec 1 c. à s. d'huile d'olive, 1 c. à c. de paprika et du sel, et les rôtir 25 minutes en remuant à mi-cuisson.
     Couper le quart de chou en fines lanières de 5 mm. Le faire sauter 4 minutes dans une poêle à feu vif avec un filet d'huile : il doit être tendre et légèrement doré. Saler et réserver.
     Saler les 2 escalopes de dinde et les cuire dans la même poêle 4 minutes par face. Les trancher.
     Mélanger les 80 g de yaourt grec avec le jus du citron et une pincée de sel.
     Répartir dans deux bols la patate douce, les pois chiches, le chou et la dinde, et napper de sauce.`,
  ),
  recipe(
    'Pâtes complètes au saumon & brocoli',
    '🐟 plat poisson 25 facile 2 casserole,poele 2 fit',
    'Penne 160, Pavé de saumon 2, Brocoli 1, Fromage blanc 100, Citron 1, Ail 1, Sel',
    `Porter une grande casserole d'eau à ébullition et la saler. Détacher le brocoli en petits bouquets de 2 cm.
     Cuire les 160 g de penne, en ajoutant le brocoli 5 minutes avant la fin. Garder une demi-tasse d'eau de cuisson, puis égoutter.
     Retirer la peau des 2 pavés de saumon et les couper en dés de 2 cm. Éplucher la gousse d'ail et la hacher.
     Chauffer un filet d'huile dans une poêle à feu moyen-vif et saisir le saumon 3 minutes avec l'ail, en le retournant délicatement. Saler.
     Laver le citron, râper son zeste et presser son jus.
     Hors du feu, ajouter les pâtes, le brocoli, les 100 g de fromage blanc, le zeste et le jus, et 2 c. à s. d'eau de cuisson. Mélanger délicatement.`,
  ),
  recipe(
    'Bœuf, quinoa & légumes rôtis au four',
    '🥩 plat viande 35 facile 2 four,casserole,poele 2 fit',
    'Steak de bœuf 2, Quinoa 140, Courgette 1, Poivron 1, Oignon rouge 1, Tomate cerise 150, Huile d\'olive, Herbes de Provence, Sel',
    `Préchauffer le four à 210 °C.
     Couper la courgette en demi-rondelles d'1 cm, le poivron épépiné en lanières et l'oignon rouge en quartiers. Les étaler sur une plaque avec les 150 g de tomates cerises, 2 c. à s. d'huile d'olive, 1 c. à c. d'herbes de Provence et du sel.
     Rôtir 25 minutes en remuant à mi-cuisson : les légumes doivent être tendres et caramélisés.
     Pendant ce temps, rincer 140 g de quinoa et le cuire dans 280 ml d'eau salée, 12 minutes à feu doux et à couvert. Laisser gonfler 5 minutes.
     Sortir les 2 steaks du réfrigérateur 10 minutes avant.
     Les saisir dans une poêle très chaude avec un filet d'huile, 2 à 3 minutes par face. Saler et laisser reposer 3 minutes.
     Trancher les steaks en lamelles et servir sur le quinoa et les légumes rôtis.`,
  ),
  recipe(
    'Crevettes, nouilles de riz & légumes sautés',
    '🦐 plat poisson 20 facile 2 poele 2 fit',
    'Crevette 350, Nouilles de riz 140, Brocoli 1, Carotte 1, Poivron 1, Sauce soja 30, Gingembre frais 10, Ail 1, Huile de sésame',
    `Couvrir les 140 g de nouilles de riz d'eau très chaude 10 minutes, puis les égoutter et les rincer à l'eau froide.
     Détacher le brocoli en petits bouquets. Éplucher la carotte et la tailler en fins bâtonnets. Épépiner le poivron et le couper en lanières.
     Éplucher la gousse d'ail et gratter les 10 g de gingembre, puis les hacher.
     Décortiquer les 350 g de crevettes si besoin.
     Chauffer 1 c. à s. d'huile de sésame dans une grande poêle à feu vif et faire sauter les légumes 5 minutes avec l'ail, le gingembre et 3 c. à s. d'eau.
     Ajouter les crevettes et cuire 3 minutes : elles deviennent roses.
     Ajouter les nouilles et 30 g de sauce soja, mélanger 1 minute et finir d'un filet d'huile de sésame.`,
  ),
  recipe(
    'Omelette au thon, pommes de terre & haricots verts',
    '🍳 plat poisson 25 facile 1 poele,casserole 2 fit',
    'Œuf 6, Thon en boîte 1, Pomme de terre 350, Haricot vert 200, Ciboulette 1, Huile d\'olive, Sel',
    `Laver les 350 g de pommes de terre et les cuire entières 20 minutes dans une casserole d'eau froide salée portée à ébullition.
     Équeuter les 200 g de haricots verts et les ajouter dans la même casserole pour les 8 dernières minutes. Égoutter. Couper les pommes de terre en rondelles.
     Battre les 6 œufs avec le thon égoutté et émietté, la ciboulette ciselée et une pincée de sel.
     Chauffer 1 c. à s. d'huile d'olive dans une poêle antiadhésive à feu moyen et verser les œufs.
     Baisser à feu doux et cuire 6 à 8 minutes à couvert : l'omelette doit être prise sur les bords et à peine tremblante au centre.
     Servir avec les pommes de terre et les haricots verts arrosés d'un filet d'huile.`,
  ),
  recipe(
    'Bowl poulet, riz & haricots rouges façon cajun',
    '🍗 plat volaille 30 facile 1 poele,casserole 2 fit',
    'Blanc de poulet 2, Riz 140, Haricots rouges 1, Poivron 1, Maïs en boîte 0.5, Paprika, Cumin, Yaourt grec 80, Sel',
    `Cuire 140 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Couper les 2 blancs de poulet en dés de 2 cm. Épépiner le poivron et le couper en dés.
     Chauffer un filet d'huile dans une poêle à feu vif et saisir le poulet 5 minutes avec 1 c. à c. de paprika, ½ c. à c. de cumin et du sel.
     Ajouter le poivron et cuire 3 minutes, puis les haricots rouges égouttés et rincés 2 minutes.
     Égoutter la demi-boîte de maïs.
     Répartir dans deux bols le riz, le poulet aux haricots et le maïs, et ajouter une cuillère de yaourt grec salé (80 g au total).`,
  ),
  recipe(
    'Cabillaud, lentilles corail & épinards',
    '🐟 plat poisson 25 facile 2 casserole,poele 2 fit',
    'Cabillaud 350, Lentilles corail 140, Épinard frais 120, Oignon 1, Cumin, Citron 1, Huile d\'olive, Sel',
    `Éplucher l'oignon et le hacher. Le faire revenir 3 minutes dans une casserole avec un filet d'huile d'olive et 1 c. à c. de cumin.
     Rincer les 140 g de lentilles corail, les ajouter avec 30 cl d'eau et cuire 12 minutes à feu doux : elles doivent être tendres mais pas en purée. Saler.
     Ajouter les 120 g d'épinards et remuer 1 minute jusqu'à ce qu'ils tombent.
     Éponger et saler les 350 g de cabillaud en 2 portions.
     Chauffer 1 c. à s. d'huile d'olive dans une poêle à feu moyen-vif et cuire le poisson 3 minutes par face sans le bouger : il doit se détacher en lamelles nacrées.
     Servir le cabillaud sur les lentilles, arrosé de jus de citron.`,
  ),
  recipe(
    'Salade de bœuf thaï & nouilles de riz',
    '🥗 plat viande 25 facile 2 poele 2 fit',
    'Steak de bœuf 2, Nouilles de riz 120, Concombre 1, Carotte 1, Menthe 1, Coriandre 1, Citron vert 2, Nuoc-mâm, Cacahuètes 20',
    `Couvrir les 120 g de nouilles de riz d'eau très chaude 10 minutes, puis les égoutter et les rincer à l'eau froide.
     Sortir les 2 steaks du réfrigérateur. Les saisir dans une poêle très chaude avec un filet d'huile, 2 minutes par face : ils doivent rester saignants. Les laisser reposer 5 minutes, puis les trancher très finement.
     Couper le concombre et la carotte épluchée en julienne (fins bâtonnets). Effeuiller la menthe et la coriandre.
     Sauce : le jus des 2 citrons verts, 2 c. à s. de nuoc-mâm et 2 c. à s. d'eau.
     Mélanger les nouilles, les crudités, les herbes et la sauce.
     Ajouter le bœuf et parsemer des 20 g de cacahuètes concassées.`,
  ),
  recipe(
    'Œufs, épinards & patates douces rôties',
    '🍠 plat vege 30 facile 1 four,poele 2 fit',
    'Œuf 6, Patate douce 2, Épinard frais 120, Feta 60, Fromage blanc 100, Paprika, Huile d\'olive, Sel',
    `Préchauffer le four à 210 °C.
     Éplucher les 2 patates douces et les couper en cubes de 2 cm. Les mélanger avec 1 c. à s. d'huile d'olive, 1 c. à c. de paprika et du sel, et les rôtir 25 minutes en remuant à mi-cuisson.
     Dans une grande poêle à feu moyen, faire tomber les 120 g d'épinards 2 minutes avec un filet d'huile. Saler.
     Creuser 6 puits dans les épinards et y casser les œufs.
     Couvrir et cuire 5 minutes à feu doux : blancs pris, jaunes coulants.
     Servir les œufs aux épinards avec les patates douces, la feta émiettée (60 g) et le fromage blanc (100 g).`,
  ),
  recipe(
    'Wok de tofu, quinoa & légumes',
    '🌱 plat vege 25 facile 1 poele,casserole 2 fit',
    'Tofu 400, Quinoa 150, Poivron 1, Courgette 1, Brocoli 0.5, Sauce soja 30, Gingembre frais 10, Graines de sésame 15',
    `Rincer 150 g de quinoa et le cuire dans 300 ml d'eau salée, 12 minutes à feu doux et à couvert. Laisser gonfler 5 minutes.
     Égoutter les 400 g de tofu, le presser entre deux feuilles d'essuie-tout et le couper en cubes de 2 cm.
     Chauffer 1 c. à s. d'huile dans une grande poêle à feu moyen-vif et dorer le tofu 8 minutes en le retournant.
     Couper le poivron épépiné et la courgette en lanières, et le demi-brocoli en petits bouquets.
     Ajouter les légumes dans la poêle avec 3 c. à s. d'eau et faire sauter 6 minutes à feu vif : ils doivent rester croquants.
     Ajouter 30 g de sauce soja et les 10 g de gingembre râpé, et mélanger 1 minute.
     Servir sur le quinoa, parsemé de 15 g de graines de sésame.`,
  ),
  recipe(
    'Escalope de dinde, boulgour & ratatouille',
    '🦃 plat volaille 40 facile 1 casserole,poele 2 fit',
    'Escalope de dinde 2, Boulgour 160, Aubergine 1, Courgette 1, Tomates concassées 1, Oignon 1, Herbes de Provence, Huile d\'olive, Sel',
    `Couper l'aubergine et la courgette en dés d'1,5 cm. Éplucher l'oignon et l'émincer.
     Chauffer 2 c. à s. d'huile d'olive dans une casserole à feu moyen et faire revenir l'oignon 3 minutes, puis l'aubergine 5 minutes, puis la courgette 3 minutes.
     Ajouter la boîte de tomates concassées et 1 c. à c. d'herbes de Provence, saler, couvrir et mijoter 25 minutes : les légumes doivent être fondants.
     Pendant ce temps, cuire 160 g de boulgour dans une autre casserole avec 320 ml d'eau salée, 10 minutes à feu doux et à couvert, puis laisser gonfler 5 minutes.
     Saler les 2 escalopes de dinde et les saisir dans une poêle à feu moyen-vif avec un filet d'huile, 4 minutes par face.
     Servir les escalopes avec le boulgour et la ratatouille.`,
  ),

  // ---------------------------------------------------------------- pâtes & riz
  recipe(
    'Pâtes à la carbonara de courgettes',
    '🥒 plat viande 20 facile 1 casserole,poele 2',
    'Spaghetti 200, Courgette 1, Lardons 80, Œuf 2, Parmesan 40, Poivre',
    `Porter une grande casserole d'eau à ébullition et la saler.
     Tailler la courgette en julienne (fins bâtonnets de 3 mm) ou en spaghetti à l'économe.
     Dans une poêle à feu moyen, dorer les 80 g de lardons 4 minutes, puis ajouter la courgette et cuire 3 minutes : elle doit rester un peu croquante. Couper le feu.
     Battre les 2 œufs avec 40 g de parmesan râpé et beaucoup de poivre.
     Cuire les 200 g de spaghetti le temps indiqué sur le paquet. Garder une louche d'eau de cuisson avant d'égoutter.
     Verser les pâtes dans la poêle hors du feu, attendre 30 secondes, puis ajouter les œufs et 3 c. à s. d'eau de cuisson en remuant vivement : la sauce doit devenir crémeuse sans coaguler.
     Servir aussitôt.`,
  ),
  recipe(
    'Pâtes au chorizo & poivrons',
    '🌶️ plat viande 20 facile 1 casserole,poele 2',
    'Penne 200, Chorizo 80, Poivron 1, Coulis de tomate 200, Crème liquide 50, Parmesan 20',
    `Porter une grande casserole d'eau à ébullition et la saler.
     Retirer la peau des 80 g de chorizo et le couper en rondelles fines. Épépiner le poivron et le couper en lanières fines.
     Dans une poêle à feu moyen, faire revenir le chorizo 2 minutes, puis le poivron 5 minutes dans l'huile rouge qu'il rend.
     Ajouter les 200 g de coulis de tomate et 50 ml de crème liquide, et laisser mijoter 5 minutes.
     Pendant ce temps, cuire les 200 g de penne le temps indiqué sur le paquet, puis les égoutter.
     Mélanger les pâtes à la sauce et servir avec 20 g de parmesan râpé.`,
  ),
  recipe(
    'Tagliatelles aux poireaux & lardons',
    '🧄 plat viande 20 facile 1 casserole,poele 2',
    'Tagliatelles 200, Poireau 2, Lardons 100, Crème fraîche 80, Parmesan 20, Poivre',
    `Porter une grande casserole d'eau à ébullition et la saler.
     Couper la racine et le vert foncé des 2 poireaux, les fendre, les rincer et les émincer en fines demi-rondelles.
     Dans une poêle à feu moyen, dorer les 100 g de lardons 3 minutes, puis ajouter les poireaux et les faire fondre 10 minutes à couvert, en remuant.
     Ajouter 80 g de crème fraîche, poivrer et laisser épaissir 2 minutes.
     Pendant ce temps, cuire les 200 g de tagliatelles le temps indiqué sur le paquet, puis les égoutter.
     Mélanger les pâtes à la sauce et servir avec 20 g de parmesan râpé.`,
  ),
  recipe(
    'Riz sauté au porc & ananas',
    '🍍 plat viande 25 facile 1 poele,casserole 2',
    'Riz 150, Échine de porc 200, Ananas 0.25, Œuf 2, Petits pois surgelés 80, Sauce soja 30, Oignon nouveau 1, Huile de tournesol',
    `Idéalement la veille, cuire 150 g de riz dans une casserole d'eau bouillante salée, l'égoutter et le garder au frais.
     Battre les 2 œufs et les brouiller 1 minute dans une grande poêle à feu moyen avec 1 c. à c. d'huile. Les réserver.
     Couper les 200 g d'échine en petits dés d'1 cm. Couper le quart d'ananas en dés.
     Chauffer 1 c. à s. d'huile dans la poêle à feu vif et saisir le porc 5 minutes : il doit être doré.
     Ajouter l'ananas et les 80 g de petits pois et faire sauter 2 minutes.
     Ajouter le riz froid et 30 g de sauce soja, et faire sauter 3 minutes en écrasant les mottes.
     Remettre les œufs, ajouter l'oignon nouveau émincé et servir.`,
  ),
  recipe(
    'Risotto au chorizo & petits pois',
    '🍚 plat viande 35 moyen 1 casserole 2',
    'Riz arborio 160, Chorizo 60, Petits pois surgelés 120, Oignon 1, Bouillon cube 1, Parmesan 30',
    `Dissoudre le cube de bouillon dans 75 cl d'eau et le garder chaud.
     Retirer la peau des 60 g de chorizo et le couper en petits dés. Éplucher l'oignon et le hacher.
     Dans une grande casserole à feu moyen, dorer le chorizo 2 minutes, puis l'oignon 3 minutes.
     Ajouter les 160 g de riz arborio et remuer 2 minutes pour l'enrober d'huile rouge.
     Verser le bouillon louche par louche en remuant, en attendant que chaque louche soit absorbée, pendant 18 minutes. Ajouter les 120 g de petits pois à mi-cuisson.
     Hors du feu, incorporer 30 g de parmesan râpé et servir : le risotto doit être crémeux.`,
  ),
  recipe(
    'Pâtes aux crevettes, citron & ail',
    '🍋 plat poisson 20 facile 2 casserole,poele 2',
    'Spaghetti 200, Crevette 200, Citron 1, Ail 2, Persil 1, Beurre 20, Huile d\'olive',
    `Porter une grande casserole d'eau à ébullition et la saler.
     Éplucher les 2 gousses d'ail et les émincer. Laver le citron, râper son zeste et presser son jus. Hacher le persil.
     Cuire les 200 g de spaghetti le temps indiqué sur le paquet. Garder une demi-tasse d'eau de cuisson, puis égoutter.
     Pendant ce temps, chauffer 20 g de beurre et 1 c. à s. d'huile d'olive dans une poêle à feu moyen. Ajouter l'ail 1 minute, puis les 200 g de crevettes décortiquées 3 minutes : elles deviennent roses.
     Ajouter les pâtes, le zeste, le jus de citron, le persil et 3 c. à s. d'eau de cuisson. Mélanger 1 minute et saler.`,
  ),
  recipe(
    'Gratin de coquillettes au thon & tomates',
    '🐟 plat poisson 30 facile 1 casserole,four 4',
    'Coquillettes 300, Thon en boîte 2, Tomates concassées 1, Crème fraîche 100, Gruyère râpé 80, Origan',
    `Préchauffer le four à 200 °C.
     Cuire les 300 g de coquillettes dans une grande casserole d'eau bouillante salée, 2 minutes de moins qu'indiqué. Les égoutter.
     Mélanger les pâtes avec les 2 boîtes de thon égouttées et émiettées, la boîte de tomates concassées, 100 g de crème fraîche, 1 c. à c. d'origan et du sel.
     Verser dans un plat à gratin et couvrir de 80 g de gruyère râpé.
     Gratiner 15 minutes : le dessus doit être doré et la sauce bouillonner.`,
  ),
  recipe(
    'Riz au curry, poulet & raisins secs',
    '🍛 plat volaille 30 facile 1 casserole 2',
    'Riz 150, Blanc de poulet 2, Oignon 1, Curry, Raisins secs 30, Amandes effilées 20, Bouillon cube 1, Huile de tournesol, Sel',
    `Couper les 2 blancs de poulet en dés de 2 cm. Éplucher l'oignon et l'émincer.
     Dissoudre le cube de bouillon dans 35 cl d'eau chaude.
     Dans une casserole à feu moyen-vif avec 1 c. à s. d'huile, dorer le poulet 4 minutes avec l'oignon et 2 c. à c. de curry.
     Ajouter les 150 g de riz et remuer 1 minute, puis les 30 g de raisins secs et le bouillon.
     Couvrir et cuire 18 minutes à feu doux sans remuer : le riz doit absorber tout le bouillon. Laisser reposer 5 minutes.
     Pendant ce temps, griller les 20 g d'amandes effilées 2 minutes à sec dans une poêle.
     Servir le riz parsemé d'amandes.`,
  ),

  // ---------------------------------------------------------------- grillades à la poêle-gril
  recipe(
    'Brochettes d\'agneau & ratatouille',
    '🍢 plat viande 40 moyen 3 poele,casserole 2',
    'Épaule d\'agneau 400, Romarin, Ail 1, Aubergine 1, Courgette 1, Poivron 1, Tomates concassées 1, Huile d\'olive, Sel',
    `Couper l'aubergine, la courgette et le poivron épépiné en dés d'1,5 cm.
     Dans une casserole à feu moyen avec 2 c. à s. d'huile d'olive, faire revenir l'aubergine 5 minutes, puis la courgette et le poivron 3 minutes.
     Ajouter la boîte de tomates concassées, saler, couvrir et mijoter 25 minutes à feu doux.
     Pendant ce temps, couper les 400 g d'épaule en cubes de 3 cm. Les mélanger avec la gousse d'ail râpée, du romarin, 1 c. à s. d'huile d'olive et du sel. Laisser mariner 15 minutes.
     Enfiler l'agneau sur les piques.
     Les griller 8 minutes dans une poêle-gril très chaude, en les tournant sur toutes les faces : la viande doit rester rosée.
     Servir les brochettes sur la ratatouille.`,
  ),
  recipe(
    'Filet mignon grillé & pommes sautées',
    '🐖 plat viande 30 moyen 2 poele,casserole 2',
    'Filet mignon de porc 350, Pomme de terre 500, Thym, Ail 1, Haricot vert 200, Huile d\'olive, Sel',
    `Éplucher les 500 g de pommes de terre et les couper en dés d'1,5 cm. Les rincer et les sécher.
     Chauffer 2 c. à s. d'huile d'olive dans une poêle à feu moyen, ajouter les pommes de terre salées, couvrir et cuire 20 minutes en remuant toutes les 3 minutes.
     Pendant ce temps, équeuter les 200 g de haricots verts et les cuire 8 minutes dans une casserole d'eau bouillante salée. Les égoutter.
     Retirer la fine peau blanche des 350 g de filet mignon et le couper en médaillons de 2 cm. Les saler.
     Dans une autre poêle à feu moyen-vif avec un filet d'huile, cuire les médaillons 3 minutes par face avec la gousse d'ail écrasée et du thym : ils doivent être juste rosés.
     Servir avec les pommes de terre et les haricots verts.`,
  ),
  recipe(
    'Saucisses grillées, lentilles & moutarde',
    '🌭 plat viande 35 facile 1 poele,casserole 2',
    'Saucisse 4, Lentilles 150, Carotte 1, Oignon 1, Moutarde, Thym, Sel',
    `Éplucher la carotte et l'oignon et les couper en petits dés.
     Rincer les 150 g de lentilles et les mettre dans une casserole avec la carotte, l'oignon, du thym et trois fois leur volume d'eau.
     Cuire 20 minutes à petits frémissements : elles doivent être tendres. Saler et égoutter.
     Pendant ce temps, piquer les 4 saucisses et les griller 12 minutes dans une poêle à feu moyen en les retournant : elles doivent être dorées de tous côtés.
     Servir les saucisses sur les lentilles, avec la moutarde.`,
  ),
  recipe(
    'Brochettes de poulet au curry & riz coco',
    '🥥 plat volaille 30 facile 1 poele,casserole 2',
    'Blanc de poulet 2, Curry, Yaourt nature 1, Riz 150, Lait de coco 150, Poivron 1, Coriandre 1, Sel',
    `Couper les 2 blancs de poulet en cubes de 3 cm.
     Mélanger le yaourt avec 2 c. à c. de curry et du sel, et y laisser mariner le poulet au moins 15 minutes.
     Cuire 150 g de riz dans une casserole avec 150 ml de lait de coco, 150 ml d'eau et du sel, 15 minutes à feu doux et à couvert : il doit absorber tout le liquide.
     Épépiner le poivron et le couper en carrés de 3 cm.
     Enfiler sur les piques, en alternant, le poulet égoutté et le poivron.
     Les griller 10 minutes dans une poêle-gril (ou une poêle) à feu moyen-vif, en les tournant : le poulet doit être doré et cuit à cœur.
     Servir sur le riz coco, parsemé de coriandre.`,
  ),
  recipe(
    'Steak haché maison, frites de patate douce & salade',
    '🍔 plat viande 30 facile 1 airfryer,poele 2',
    'Steak haché 300, Patate douce 2, Salade verte 0.5, Tomate 1, Paprika, Huile d\'olive, Sel',
    `Éplucher les 2 patates douces et les couper en bâtonnets d'1 cm.
     Les enrober d'1 c. à s. d'huile d'olive, 1 c. à c. de paprika et du sel.
     Les cuire 18 minutes à 200 °C à l'airfryer en secouant toutes les 6 minutes : elles doivent être dorées sur les bords.
     Pendant ce temps, former 2 steaks d'1,5 cm d'épaisseur avec les 300 g de viande, en la tassant sans trop la travailler. Saler.
     Chauffer une poêle à feu vif et cuire les steaks 3 minutes par face pour une cuisson à point.
     Laver la demi-salade, couper la tomate en quartiers et assaisonner d'huile et de sel.
     Servir les steaks avec les frites et la salade.`,
  ),

  // ---------------------------------------------------------------- variés
  recipe(
    'Pain de viande aux légumes',
    '🍞 plat viande 60 facile 1 four 4',
    'Steak haché 500, Œuf 1, Chapelure 50, Oignon 1, Carotte 1, Ketchup 40, Pomme de terre 600, Salade verte 1, Sel',
    `Préchauffer le four à 180 °C.
     Éplucher l'oignon et la carotte et les râper finement.
     Mélanger à la main les 500 g de viande hachée avec l'œuf, 50 g de chapelure, l'oignon, la carotte et du sel.
     Tasser la préparation dans un moule à cake huilé et lisser le dessus.
     Napper le dessus de 40 g de ketchup.
     Éplucher les 600 g de pommes de terre, les couper en quartiers et les mélanger avec un filet d'huile et du sel dans un plat à côté.
     Cuire 45 minutes : le pain de viande doit être ferme et le jus clair quand on pique au centre, et les pommes de terre dorées.
     Laisser reposer 10 minutes avant de démouler et trancher. Servir avec la salade.`,
  ),
  recipe(
    'Poulet tikka en wraps',
    '🌯 plat volaille 25 facile 1 poele 2',
    'Blanc de poulet 2, Yaourt nature 1, Garam masala, Tortilla de blé 4, Concombre 0.5, Oignon rouge 0.5, Menthe 1, Salade verte 0.25, Sel',
    `Couper les 2 blancs de poulet en lanières d'1 cm.
     Mélanger la moitié du yaourt avec 2 c. à c. de garam masala et du sel, et y laisser mariner le poulet au moins 15 minutes.
     Chauffer un filet d'huile dans une poêle à feu vif et saisir le poulet égoutté 6 minutes : il doit être doré et légèrement grillé.
     Râper le demi-concombre, le presser dans les mains et le mélanger au reste du yaourt avec la menthe ciselée et une pincée de sel.
     Émincer le demi-oignon rouge très finement. Laver le quart de salade et le couper en lanières.
     Réchauffer les 4 tortillas 30 secondes par face.
     Garnir de poulet, de salade, d'oignon et de sauce, et rouler serré.`,
  ),
  recipe(
    'Tarte salée aux champignons & lardons',
    '🥧 plat viande 50 facile 1 poele,four 4',
    'Pâte brisée 1, Champignon de Paris 300, Lardons 120, Œuf 3, Crème fraîche 200, Gruyère râpé 60, Sel',
    `Préchauffer le four à 180 °C.
     Dérouler la pâte brisée dans un moule à tarte avec son papier et la piquer à la fourchette.
     Nettoyer les 300 g de champignons et les émincer.
     Dans une poêle à feu moyen-vif, dorer les 120 g de lardons 3 minutes, puis ajouter les champignons et les faire sauter 6 minutes : leur eau doit s'évaporer.
     Les répartir sur la pâte.
     Battre les 3 œufs avec 200 g de crème fraîche et une pincée de sel (peu, les lardons le sont), et verser sur la garniture.
     Parsemer de 60 g de gruyère râpé.
     Cuire 35 minutes : la tarte doit être dorée et prise au centre.`,
  ),
  recipe(
    'Velouté de courgettes au fromage frais',
    '🥒 plat vege 25 facile 1 casserole 2',
    'Courgette 4, Oignon 1, Bouillon cube 1, Fromage frais 80, Pain de campagne 2, Sel',
    `Couper les bouts des 4 courgettes et les couper en rondelles, sans les éplucher. Éplucher l'oignon et l'émincer.
     Dans une casserole, mettre les courgettes et l'oignon avec 50 cl d'eau et le cube de bouillon.
     Cuire 15 minutes à frémissements : les courgettes doivent être tendres.
     Mixer longuement avec les 80 g de fromage frais jusqu'à un velouté lisse. Saler.
     Griller les 2 tranches de pain et servir avec le velouté.`,
  ),
  recipe(
    'Gratin de patates douces au poulet & curry',
    '🍠 plat volaille 45 facile 1 poele,four 4',
    'Patate douce 3, Blanc de poulet 3, Lait de coco 200, Curry, Oignon 1, Gruyère râpé 60, Sel',
    `Préchauffer le four à 190 °C.
     Couper les 3 blancs de poulet en dés de 2 cm. Éplucher l'oignon et l'émincer.
     Dans une poêle à feu moyen-vif avec un filet d'huile, dorer le poulet 4 minutes avec l'oignon et 2 c. à c. de curry. Saler.
     Éplucher les 3 patates douces et les trancher en rondelles fines de 3 mm.
     Dans un plat à gratin, alterner une couche de patates douces et une couche de poulet, en finissant par les patates douces. Saler chaque couche.
     Verser les 200 ml de lait de coco et couvrir de 60 g de gruyère râpé.
     Cuire 35 minutes : la pointe d'un couteau doit traverser les patates douces sans résistance et le dessus être doré.`,
  ),
  recipe(
    'Salade de pommes de terre, saumon & œufs',
    '🥗 plat poisson 25 facile 2 casserole 2',
    'Pomme de terre 400, Pavé de saumon 2, Œuf 2, Roquette 50, Câpres 10, Fromage blanc 80, Aneth 1, Sel',
    `Laver les 400 g de pommes de terre et les cuire entières 20 minutes dans une casserole d'eau froide salée portée à ébullition. Ajouter les 2 œufs pour les 10 dernières minutes.
     Posez un panier vapeur sur la casserole pour les 8 dernières minutes et y cuire les 2 pavés de saumon, couvercle fermé : ils doivent être rose pâle à cœur.
     Refroidir les œufs, les écaler et les couper en quartiers. Couper les pommes de terre tièdes en rondelles. Effeuiller le saumon en gros morceaux.
     Sauce : mélanger les 80 g de fromage blanc avec l'aneth ciselé, les 10 g de câpres hachées et une pincée de sel.
     Disposer la roquette dans les assiettes, puis les pommes de terre, le saumon et les œufs, et napper de sauce.`,
  ),
  recipe(
    'Chou-fleur rôti entier au parmesan',
    '🥦 plat vege 50 facile 1 four,casserole 2',
    'Chou-fleur 1, Beurre 30, Parmesan 40, Ail 1, Paprika, Pois chiches 1, Yaourt grec 100, Sel',
    `Préchauffer le four à 200 °C.
     Retirer les feuilles du chou-fleur et couper le trognon à ras pour qu'il tienne droit.
     Le plonger entier 8 minutes dans une grande casserole d'eau bouillante salée, puis bien l'égoutter : le cœur sera tendre.
     Faire fondre 30 g de beurre avec la gousse d'ail râpée, 1 c. à c. de paprika et du sel.
     Poser le chou-fleur dans un plat, le badigeonner de beurre épicé en le faisant couler entre les bouquets, et disposer autour les pois chiches égouttés.
     Rôtir 35 minutes en badigeonnant une fois : il doit être doré.
     Parsemer de 40 g de parmesan râpé pour les 5 dernières minutes.
     Couper en parts et servir avec les 100 g de yaourt grec salé.`,
  ),
  recipe(
    'Moules au chorizo & tomates',
    '🦪 plat poisson 30 facile 2 casserole 2',
    'Moules 1500, Chorizo 60, Tomates concassées 1, Oignon 1, Vin blanc 100, Persil 1, Baguette 0.5',
    `Gratter et rincer les 1,5 kg de moules. Jeter celles qui sont cassées ou qui restent ouvertes.
     Éplucher l'oignon et l'émincer. Retirer la peau des 60 g de chorizo et le couper en petits dés.
     Dans une grande casserole à feu moyen, faire revenir le chorizo 2 minutes, puis l'oignon 3 minutes.
     Ajouter la boîte de tomates concassées et 100 ml de vin blanc, et laisser bouillonner 3 minutes.
     Ajouter les moules, monter à feu vif et couvrir. Cuire 6 minutes en secouant la casserole : toutes les moules doivent s'ouvrir. Jeter celles qui restent fermées.
     Parsemer de persil haché et servir avec la baguette.`,
  ),
  recipe(
    'Cuisses de poulet au four, sauce barbecue maison',
    '🍗 plat volaille 50 facile 1 four 2',
    'Cuisse de poulet 2, Ketchup 60, Miel 20, Sauce soja 20, Paprika, Vinaigre de cidre, Pomme de terre 500, Chou vert 0.25, Huile d\'olive, Sel',
    `Préchauffer le four à 200 °C.
     Sauce barbecue : mélanger 60 g de ketchup, 20 g de miel, 20 g de sauce soja, 1 c. à c. de paprika et 1 c. à s. de vinaigre de cidre.
     Saler les 2 cuisses et les badigeonner généreusement de sauce (en garder un peu).
     Laver les 500 g de pommes de terre, les couper en quartiers et les mélanger avec un filet d'huile et du sel dans un plat. Poser les cuisses par-dessus.
     Rôtir 45 minutes en badigeonnant les cuisses du reste de sauce à mi-cuisson : elles doivent être laquées et le jus clair près de l'os.
     Pendant ce temps, émincer le quart de chou très finement et l'assaisonner d'huile d'olive, d'un trait de vinaigre de cidre et de sel.
     Servir le poulet avec les pommes de terre et la salade de chou.`,
  ),
  recipe(
    'Feuilletés jambon-fromage & salade',
    '🥐 plat viande 30 facile 1 four 2',
    'Pâte feuilletée 1, Jambon blanc 3, Gruyère râpé 80, Moutarde, Œuf 1, Salade verte 0.5',
    `Préchauffer le four à 200 °C.
     Dérouler la pâte feuilletée et la couper en 4 carrés.
     Tartiner le centre de chaque carré d'un peu de moutarde.
     Y poser une tranche de jambon pliée (3 tranches pour 4 carrés : couper la troisième en deux) et 20 g de gruyère râpé.
     Replier en triangle et souder les bords en appuyant avec une fourchette.
     Poser sur une plaque couverte de papier cuisson, badigeonner d'œuf battu et cuire 20 minutes : ils doivent être gonflés et dorés.
     Servir chaud avec la demi-salade.`,
  ),
  recipe(
    'Cabillaud à la crème de poivrons',
    '🫑 plat poisson 30 facile 2 poele,casserole 2',
    'Cabillaud 300, Poivron 2, Crème liquide 100, Ail 1, Paprika, Riz 150, Huile d\'olive, Sel',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Épépiner les 2 poivrons et les couper en lanières. Éplucher la gousse d'ail.
     Chauffer 1 c. à s. d'huile d'olive dans une poêle à feu moyen et faire fondre les poivrons et l'ail 12 minutes à couvert : ils doivent être très tendres.
     Les mixer avec 100 ml de crème liquide, 1 c. à c. de paprika et du sel, jusqu'à une sauce lisse. La réserver au chaud.
     Éponger et saler les 300 g de cabillaud en 2 portions. Les cuire dans la poêle rincée avec un filet d'huile, 3 minutes par face.
     Servir le cabillaud nappé de crème de poivrons, avec le riz.`,
  ),
  recipe(
    'Couscous de poulet aux légumes d\'hiver',
    '🥕 plat volaille 50 facile 1 casserole 4',
    'Cuisse de poulet 4, Carotte 3, Navet 2, Courge butternut 0.5, Pois chiches 1, Oignon 1, Ras el hanout, Semoule 300, Beurre 20, Sel',
    `Éplucher l'oignon et l'émincer.
     Dans un faitout à feu moyen-vif avec un filet d'huile, dorer les 4 cuisses 8 minutes avec l'oignon et 2 c. à c. de ras el hanout.
     Verser 1,5 litre d'eau et saler.
     Éplucher les 3 carottes et les 2 navets et les couper en tronçons de 4 cm. Les ajouter et cuire 25 minutes.
     Éplucher la demi-butternut, retirer les graines et couper la chair en cubes de 4 cm. L'ajouter avec les pois chiches égouttés et cuire 15 minutes : la courge doit être fondante.
     Verser les 300 g de semoule dans un saladier avec 20 g de beurre et du sel, couvrir de 300 ml de bouillon bouillant prélevé dans le faitout, couvrir 5 minutes et égrener.
     Servir la semoule avec le poulet, les légumes et le bouillon.`,
  ),
]
