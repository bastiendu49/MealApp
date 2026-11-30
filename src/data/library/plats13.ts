import { recipe } from './dsl'

/** Lot 13 : variés, du quotidien au week-end. */
export const PLATS_13 = [
  recipe(
    'Poulet rôti au citron, olives & thym',
    '🍋 plat volaille 60 facile 2 four 4',
    'Cuisse de poulet 4, Citron 2, Olives vertes 80, Oignon 2, Thym, Pomme de terre 600, Huile d\'olive, Sel',
    `Préchauffer le four à 200 °C.
     Laver les 600 g de pommes de terre et les couper en quartiers. Éplucher les 2 oignons et les couper en 8. Laver les 2 citrons et les couper en 8 quartiers.
     Disposer le tout dans un grand plat avec les 80 g d'olives vertes et du thym.
     Poser les 4 cuisses par-dessus, peau vers le haut. Arroser de 3 c. à s. d'huile d'olive et saler.
     Cuire 50 minutes en arrosant les cuisses de leur jus toutes les 15 minutes : la peau doit être croustillante et le jus clair quand on pique près de l'os.
     Servir avec les pommes de terre, les citrons confits et les olives.`,
  ),
  recipe(
    'Escalopes de dinde au paprika & riz aux légumes',
    '🦃 plat volaille 25 facile 1 poele,casserole 2 fit',
    'Escalope de dinde 2, Paprika, Riz 160, Petits pois surgelés 100, Carotte 1, Oignon 1, Yaourt grec 80, Huile d\'olive, Sel',
    `Éplucher la carotte et l'oignon et les couper en petits dés de 5 mm.
     Dans une casserole à feu moyen avec un filet d'huile, faire revenir l'oignon et la carotte 3 minutes.
     Ajouter les 160 g de riz, remuer 1 minute, puis verser 320 ml d'eau et saler. Couvrir et cuire 12 minutes à feu doux.
     Ajouter les 100 g de petits pois, couvrir et cuire encore 3 minutes, puis laisser reposer 5 minutes hors du feu.
     Saupoudrer les 2 escalopes de dinde de paprika et de sel.
     Les cuire dans une poêle à feu moyen-vif avec un filet d'huile, 4 minutes par face : elles doivent être dorées et blanches à cœur.
     Servir avec le riz aux légumes et une cuillère de yaourt grec salé (80 g au total).`,
  ),
  recipe(
    'Pâtes au saumon fumé & citron',
    '🍋 plat poisson 15 facile 2 casserole 2',
    'Tagliatelles 200, Saumon fumé 4, Crème liquide 100, Citron 1, Aneth 1, Poivre',
    `Porter une grande casserole d'eau à ébullition et la saler.
     Laver le citron et râper finement son zeste. Couper les 4 tranches de saumon fumé en lanières d'1 cm. Ciseler l'aneth.
     Cuire les 200 g de tagliatelles le temps indiqué sur le paquet, puis les égoutter.
     Dans la casserole vidée, chauffer 100 ml de crème liquide avec le zeste 2 minutes à feu doux : elle doit frémir sans bouillir.
     Ajouter les pâtes et mélanger.
     Hors du feu, ajouter le saumon et l'aneth (le saumon ne doit pas cuire), un trait de jus de citron et du poivre.`,
  ),
  recipe(
    'Gratin de gnocchis aux épinards & chèvre',
    '🥬 plat vege 30 facile 1 four 2',
    'Gnocchis 500, Épinard frais 150, Bûche de chèvre 100, Crème liquide 150, Ail 1, Sel',
    `Préchauffer le four à 210 °C.
     Éplucher la gousse d'ail et la râper.
     Dans un plat à gratin, mélanger les 500 g de gnocchis crus, les 150 g d'épinards, l'ail, les 150 ml de crème liquide et du sel : les épinards tombent et les gnocchis cuisent dans la crème.
     Couper les 100 g de chèvre en rondelles et les répartir sur le dessus.
     Cuire 20 minutes : le chèvre doit être doré et la crème bouillonner.`,
  ),
  recipe(
    'Bœuf aux champignons & tagliatelles',
    '🍄 plat viande 25 facile 2 poele,casserole 2',
    'Bœuf émincé 300, Champignon de Paris 200, Échalote 1, Crème fraîche 100, Tagliatelles 200, Thym, Sel',
    `Cuire les 200 g de tagliatelles dans une grande casserole d'eau bouillante salée, puis les égoutter.
     Chauffer un filet d'huile dans une poêle à feu très vif et saisir les 300 g de bœuf émincé 2 minutes : il doit être doré et rosé. Saler et le réserver.
     Éplucher l'échalote et la ciseler. Nettoyer les 200 g de champignons et les émincer.
     Dans la même poêle à feu moyen, dorer l'échalote et les champignons 6 minutes.
     Ajouter 100 g de crème fraîche et du thym, et laisser épaissir 2 minutes.
     Remettre le bœuf et son jus 1 minute, et servir sur les tagliatelles.`,
  ),
  recipe(
    'Salade de poulet croustillant & sauce miel-moutarde',
    '🥗 plat volaille 25 facile 1 airfryer 2',
    'Blanc de poulet 2, Chapelure 50, Œuf 1, Salade verte 1, Tomate cerise 150, Maïs en boîte 0.5, Miel 15, Moutarde 15, Huile d\'olive, Sel',
    `Couper les 2 blancs de poulet en lanières d'1,5 cm. Les saler.
     Battre l'œuf dans une assiette creuse et mettre 50 g de chapelure dans une autre. Passer chaque lanière dans l'œuf puis dans la chapelure.
     Les vaporiser d'huile et les cuire 12 minutes à 200 °C à l'airfryer en les retournant à mi-cuisson : elles doivent être dorées et croustillantes.
     Sauce : mélanger 15 g de miel, 15 g de moutarde et 3 c. à s. d'huile d'olive avec une pincée de sel.
     Laver et essorer la salade. Couper les 150 g de tomates cerises en deux. Égoutter la demi-boîte de maïs.
     Assembler la salade, les tomates et le maïs, poser le poulet chaud dessus et arroser de sauce.`,
  ),
  recipe(
    'Velouté de patate douce & lentilles corail',
    '🍠 plat vege 30 facile 1 casserole 2',
    'Patate douce 1, Lentilles corail 80, Oignon 1, Lait de coco 150, Curry, Bouillon cube 1, Coriandre 1',
    `Éplucher l'oignon et l'émincer. Éplucher la patate douce et la couper en cubes de 2 cm.
     Chauffer un filet d'huile dans une casserole à feu moyen et faire revenir l'oignon 3 minutes avec 1 c. à c. de curry.
     Rincer les 80 g de lentilles corail. Les ajouter avec la patate douce et 70 cl d'eau chaude avec le cube de bouillon.
     Cuire 20 minutes à frémissements : tout doit être très tendre.
     Mixer avec 150 ml de lait de coco jusqu'à un velouté lisse et épais. Saler.
     Servir parsemé de coriandre ciselée.`,
  ),
  recipe(
    'Saumon, riz & sauce coco-curry',
    '🥥 plat poisson 25 facile 2 poele,casserole 2',
    'Pavé de saumon 2, Lait de coco 200, Curry, Épinard frais 80, Riz 150, Citron vert 1',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Dans une petite casserole, chauffer les 200 ml de lait de coco avec 1 c. à c. de curry et une pincée de sel 5 minutes à feu doux : la sauce doit épaissir légèrement.
     Ajouter les 80 g d'épinards et remuer 1 minute jusqu'à ce qu'ils tombent. Ajouter un trait de jus de citron vert.
     Saler les 2 pavés de saumon. Les poser côté peau dans une poêle à feu moyen avec un filet d'huile et les cuire 7 minutes sans les retourner : la peau doit croustiller et le dessus rester nacré.
     Servir le saumon sur le riz, nappé de sauce coco-curry aux épinards.`,
  ),
  recipe(
    'Pizza poulet barbecue',
    '🍕 plat volaille 25 facile 2 poele,four 2',
    'Pâte à pizza 1, Sauce barbecue 80, Blanc de poulet 1, Oignon rouge 0.5, Mozzarella 1, Cheddar 40',
    `Préchauffer le four à sa température maximale avec la plaque à l'intérieur.
     Saler le blanc de poulet et le cuire dans une poêle à feu moyen avec un filet d'huile, 6 minutes par face. Le laisser tiédir et l'émincer en fines lamelles.
     Éplucher le demi-oignon rouge et l'émincer en fines demi-lunes. Égoutter la mozzarella et la couper en dés. Râper les 40 g de cheddar.
     Dérouler la pâte sur une feuille de papier cuisson et l'étaler de 80 g de sauce barbecue, en laissant 1 cm de bord.
     Répartir le poulet, l'oignon, la mozzarella et le cheddar.
     Faire glisser sur la plaque chaude et cuire 12 minutes : la pâte doit être dorée et les fromages bouillonnants.`,
  ),
  recipe(
    'Croque végétarien aux champignons',
    '🍄 plat vege 20 facile 1 poele,four,airfryer 2',
    'Pain de mie 4, Champignon de Paris 150, Fromage frais 60, Gruyère râpé 60, Salade verte 0.5',
    `Nettoyer les 150 g de champignons et les émincer finement.
     Les faire sauter 5 minutes dans une poêle à feu vif avec un filet d'huile : ils doivent rendre leur eau et dorer. Saler.
     Préchauffer le four à 200 °C (ou l'airfryer).
     Tartiner 2 tranches de pain de mie de fromage frais (60 g au total).
     Garnir de champignons et de la moitié des 60 g de gruyère, puis refermer avec les 2 autres tranches. Parsemer le dessus du reste de gruyère.
     Cuire 8 minutes au four (6 minutes à l'airfryer) : le pain doit être doré et le fromage fondu.
     Servir avec la demi-salade.`,
  ),
  recipe(
    'Hachis de poulet & purée de céleri',
    '🥔 plat volaille 45 facile 1 casserole,four 4',
    'Blanc de poulet 4, Céleri-rave 1, Pomme de terre 400, Lait 150, Oignon 1, Comté 60, Thym, Sel',
    `Éplucher le céleri-rave au couteau et les 400 g de pommes de terre, et les couper en morceaux de 3 cm.
     Les cuire 20 minutes dans une casserole d'eau salée, puis les égoutter et les écraser avec 150 ml de lait chaud. Saler.
     Couper les 4 blancs de poulet en morceaux et les hacher au mixeur par à-coups.
     Éplucher l'oignon et le hacher. Le faire revenir 3 minutes dans la casserole vidée avec un filet d'huile, puis ajouter le poulet et du thym, et cuire 6 minutes en émiettant. Saler.
     Préchauffer le four à 200 °C.
     Étaler le poulet dans un plat, couvrir de purée et parsemer de 60 g de comté râpé.
     Gratiner 20 minutes : le dessus doit être doré.`,
  ),
  recipe(
    'Wok de crevettes & brocoli au gingembre',
    '🦐 plat poisson 20 facile 2 poele,casserole 2',
    'Crevette 250, Brocoli 1, Gingembre frais 15, Ail 1, Sauce soja 30, Riz 150, Huile de sésame',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Détacher le brocoli en petits bouquets de 2 cm. Gratter les 15 g de gingembre et le tailler en fins bâtonnets. Éplucher la gousse d'ail et la hacher.
     Chauffer 1 c. à s. d'huile de sésame dans une grande poêle à feu vif et faire sauter le brocoli 4 minutes avec 3 c. à s. d'eau, puis le gingembre et l'ail 1 minute.
     Ajouter les 250 g de crevettes décortiquées et 30 g de sauce soja, et faire sauter 3 minutes : les crevettes doivent être roses.
     Servir sur le riz.`,
  ),
  recipe(
    'Tajine de poulet aux carottes & cumin',
    '🥕 plat volaille 50 facile 1 casserole 4',
    'Cuisse de poulet 4, Carotte 5, Oignon 2, Cumin, Miel 15, Coriandre 1, Semoule 300, Huile d\'olive, Sel',
    `Éplucher les 2 oignons et les émincer.
     Chauffer 2 c. à s. d'huile d'olive dans une cocotte à feu moyen-vif et dorer les 4 cuisses 5 minutes par face avec les oignons et 2 c. à c. de cumin.
     Éplucher les 5 carottes et les couper en rondelles d'1 cm.
     Ajouter les carottes, 15 g de miel, 30 cl d'eau et du sel.
     Couvrir et cuire 35 minutes à feu doux : le poulet doit se détacher de l'os et les carottes être confites.
     Pendant ce temps, verser les 300 g de semoule dans un saladier avec un filet d'huile et du sel, couvrir de 300 ml d'eau bouillante, couvrir 5 minutes et égrener.
     Servir le tajine sur la semoule, parsemé de coriandre.`,
  ),
  recipe(
    'Œufs brouillés aux champignons & pain grillé',
    '🍳 plat vege 15 facile 1 poele 2',
    'Œuf 5, Champignon de Paris 150, Beurre 15, Ciboulette 1, Pain de campagne 4, Sel',
    `Nettoyer les 150 g de champignons et les émincer en lamelles de 3 mm.
     Faire fondre 10 g de beurre dans une poêle à feu moyen-vif et faire sauter les champignons 5 minutes : ils doivent dorer. Saler.
     Baisser à feu doux et ajouter le reste du beurre (5 g).
     Battre les 5 œufs avec une pincée de sel et les verser sur les champignons.
     Remuer sans arrêt à la spatule 3 à 4 minutes : ils doivent rester crémeux, en petits grumeaux brillants. Retirer du feu juste avant qu'ils soient pris.
     Griller les 4 tranches de pain et servir les œufs dessus, parsemés de ciboulette ciselée.`,
  ),
  recipe(
    'Côtes de porc à la moutarde & purée',
    '🐖 plat viande 30 facile 1 poele,casserole 2',
    'Côte de porc 2, Moutarde 30, Crème fraîche 80, Pomme de terre 500, Lait 120, Beurre 20, Sel',
    `Éplucher les 500 g de pommes de terre, les couper en morceaux et les cuire 20 minutes dans une casserole d'eau salée.
     Les écraser avec 20 g de beurre et 120 ml de lait chaud. Saler et garder au chaud.
     Entailler la bande de gras des 2 côtes tous les 2 cm. Les saler.
     Chauffer un filet d'huile dans une poêle à feu moyen-vif et dorer les côtes 4 minutes par face.
     Baisser le feu, ajouter 80 g de crème fraîche et 30 g de moutarde, et laisser napper 2 minutes en arrosant les côtes de sauce.
     Servir avec la purée.`,
  ),
  recipe(
    'Lentilles corail au lait de coco & riz',
    '🍛 plat vege 30 facile 1 casserole 2',
    'Lentilles corail 150, Lait de coco 200, Tomates concassées 1, Oignon 1, Curry, Riz 150, Coriandre 1, Sel',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Éplucher l'oignon et le hacher.
     Dans une autre casserole à feu moyen avec un filet d'huile, faire revenir l'oignon 4 minutes avec 2 c. à c. de curry.
     Rincer les 150 g de lentilles corail et les ajouter avec la boîte de tomates concassées, 200 ml de lait de coco et 30 cl d'eau. Saler.
     Cuire 18 minutes à feu doux en remuant souvent : les lentilles doivent se défaire et le plat devenir crémeux.
     Servir avec le riz et la coriandre.`,
  ),
  recipe(
    'Tagliatelles au poulet, pesto & tomates séchées',
    '🍝 plat volaille 20 facile 1 casserole,poele 2',
    'Tagliatelles 200, Blanc de poulet 1, Pesto 50, Tomates séchées 40, Parmesan 20, Roquette 30',
    `Porter une grande casserole d'eau à ébullition et la saler.
     Couper le blanc de poulet en fines lanières. Couper les 40 g de tomates séchées en lanières.
     Dorer le poulet 5 minutes dans une poêle à feu moyen-vif avec un filet d'huile. Saler.
     Cuire les 200 g de tagliatelles le temps indiqué sur le paquet. Garder une demi-tasse d'eau de cuisson, puis égoutter.
     Hors du feu, mélanger les pâtes avec 50 g de pesto, 2 c. à s. d'eau de cuisson, le poulet et les tomates séchées.
     Ajouter les 30 g de roquette et 20 g de parmesan râpé au moment de servir.`,
  ),
  recipe(
    'Filet de colin, beurre citronné & riz',
    '🐟 plat poisson 20 facile 1 poele,casserole 2',
    'Filet de colin 300, Beurre 30, Citron 1, Persil 1, Riz 150, Haricot vert 200, Sel',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Équeuter les 200 g de haricots verts et les cuire 8 minutes dans une autre casserole d'eau bouillante salée. Les égoutter.
     Éponger et saler les 300 g de colin en 2 portions.
     Faire fondre 15 g de beurre dans une poêle à feu moyen et cuire le poisson 3 minutes par face : il doit être doré et se détacher en lamelles. Le réserver sur les assiettes.
     Dans la poêle, ajouter le reste du beurre (15 g) et le laisser mousser, puis ajouter le jus du citron et le persil haché.
     Napper le poisson de ce beurre citronné et servir avec le riz et les haricots.`,
  ),
  recipe(
    'Tarte rustique tomates, mozzarella & pesto',
    '🍅 plat vege 40 facile 1 four 4',
    'Pâte brisée 1, Tomate 4, Mozzarella 1, Pesto 50, Huile d\'olive, Sel',
    `Préchauffer le four à 200 °C.
     Couper les 4 tomates en rondelles de 5 mm et les égoutter 10 minutes sur de l'essuie-tout. Égoutter la mozzarella et la couper en tranches.
     Dérouler la pâte brisée sur une plaque couverte de papier cuisson.
     Tartiner le centre de 50 g de pesto en laissant 4 cm de bord libre tout autour.
     Disposer les tomates et la mozzarella en les alternant sur le pesto. Saler et arroser d'un filet d'huile d'olive.
     Replier le bord libre de la pâte sur la garniture en le plissant tous les 5 cm.
     Cuire 30 minutes : la pâte doit être bien dorée.`,
  ),
  recipe(
    'Poêlée de chou & saucisses',
    '🥬 plat viande 30 facile 1 poele 2',
    'Chou vert 0.5, Saucisse 4, Oignon 1, Lardons 60, Vinaigre de cidre, Pomme de terre 300, Sel',
    `Piquer les 4 saucisses. Dans une grande poêle à feu moyen, les dorer 6 minutes avec les 60 g de lardons. Les réserver.
     Éplucher l'oignon et l'émincer. Couper le demi-chou en lanières d'1 cm en retirant le trognon. Éplucher les 300 g de pommes de terre et les couper en dés d'1,5 cm.
     Dans le gras de la poêle, faire revenir l'oignon 3 minutes, puis ajouter le chou et les pommes de terre. Saler.
     Couvrir et cuire 15 minutes à feu moyen-doux en remuant de temps en temps : les pommes de terre doivent être tendres et le chou fondant.
     Remettre les saucisses et les lardons, ajouter un trait de vinaigre de cidre et cuire 5 minutes à découvert.`,
  ),
  recipe(
    'Boulettes de bœuf au curry & riz',
    '🍛 plat viande 35 facile 1 poele,casserole 2',
    'Steak haché 300, Oignon 1, Curry, Lait de coco 200, Tomates concassées 0.5, Riz 150, Coriandre 1, Sel',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Mélanger les 300 g de viande hachée avec 1 c. à c. de curry et du sel. Former des boulettes de 3 cm entre les paumes mouillées.
     Les dorer 5 minutes dans une poêle à feu moyen-vif avec un filet d'huile, en les faisant rouler.
     Éplucher l'oignon et l'émincer. L'ajouter dans la poêle 3 minutes avec 1 c. à c. de curry.
     Ajouter la demi-boîte de tomates concassées et les 200 ml de lait de coco. Saler.
     Mijoter 15 minutes à feu doux : la sauce doit épaissir et les boulettes être cuites à cœur.
     Servir sur le riz, parsemé de coriandre.`,
  ),
  recipe(
    'Salade complète de quinoa, poulet & pois chiches',
    '🥗 plat volaille 25 facile 1 poele,casserole 2 fit',
    'Quinoa 120, Blanc de poulet 2, Pois chiches 1, Concombre 1, Tomate 2, Feta 50, Citron 1, Persil 1, Huile d\'olive, Sel',
    `Rincer 120 g de quinoa et le cuire dans 240 ml d'eau salée, 12 minutes à feu doux et à couvert. Laisser gonfler 5 minutes, puis l'étaler pour qu'il tiédisse.
     Saler les 2 blancs de poulet et les cuire dans une poêle à feu moyen avec un filet d'huile, 6 minutes par face. Les laisser tiédir et les couper en dés.
     Égoutter et rincer les pois chiches. Couper le concombre et les 2 tomates en dés d'1 cm.
     Mélanger le jus du citron avec 3 c. à s. d'huile d'olive et du sel.
     Dans un saladier, mélanger le quinoa, le poulet, les pois chiches et les légumes avec la sauce.
     Ajouter les 50 g de feta émiettée et le persil haché.`,
  ),
  recipe(
    'Gratin de légumes au poulet',
    '🍗 plat volaille 45 facile 1 casserole,four 4',
    'Blanc de poulet 3, Courgette 2, Brocoli 1, Carotte 2, Crème liquide 200, Gruyère râpé 80, Sel',
    `Préchauffer le four à 190 °C.
     Couper les 2 courgettes en rondelles d'1 cm. Détacher le brocoli en bouquets. Éplucher les 2 carottes et les couper en rondelles.
     Cuire carottes et brocoli 8 minutes dans une grande casserole d'eau bouillante salée, en ajoutant les courgettes pour les 3 dernières minutes. Bien égoutter.
     Couper les 3 blancs de poulet en dés de 2 cm et les saler.
     Disposer légumes et poulet dans un plat à gratin, verser les 200 ml de crème liquide et saler.
     Couvrir de 80 g de gruyère râpé.
     Cuire 30 minutes : le poulet doit être cuit et le dessus doré.`,
  ),
  recipe(
    'Soupe de courgettes, chèvre & basilic',
    '🥒 plat vege 25 facile 1 casserole 2',
    'Courgette 4, Bûche de chèvre 80, Basilic 1, Bouillon cube 1, Pain de campagne 2, Sel',
    `Couper les 4 courgettes en rondelles, sans les éplucher.
     Dans une casserole, les cuire 15 minutes à frémissements dans 50 cl d'eau avec le cube de bouillon : elles doivent être très tendres.
     Ajouter les 80 g de chèvre et les feuilles de basilic, et mixer longuement jusqu'à un velouté lisse. Saler si besoin.
     Griller les 2 tranches de pain et servir avec la soupe.`,
  ),
  recipe(
    'Moules au lait de coco & citron vert',
    '🦪 plat poisson 25 facile 2 casserole 2',
    'Moules 1500, Lait de coco 200, Curry, Échalote 1, Citron vert 1, Coriandre 1, Riz 150',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Gratter et rincer les 1,5 kg de moules. Jeter celles qui sont cassées ou qui restent ouvertes.
     Éplucher l'échalote et la ciseler.
     Dans une grande casserole à feu moyen avec un filet d'huile, faire suer l'échalote 2 minutes avec 1 c. à c. de curry.
     Verser les 200 ml de lait de coco, porter à frémissement, ajouter les moules et couvrir.
     Cuire 6 minutes à feu vif en secouant la casserole : toutes les moules doivent s'ouvrir. Jeter celles qui restent fermées.
     Ajouter le jus du citron vert et la coriandre, et servir avec le riz pour profiter de la sauce.`,
  ),
  recipe(
    'Poulet farci aux épinards & ricotta, pommes de terre',
    '🥬 plat volaille 40 facile 1 four 2',
    'Blanc de poulet 2, Épinard frais 80, Ricotta 80, Pomme de terre 400, Huile d\'olive, Sel',
    `Préchauffer le four à 200 °C.
     Laver les 400 g de pommes de terre, les couper en quartiers et les étaler dans un plat avec un filet d'huile d'olive et du sel.
     Hacher grossièrement les 80 g d'épinards et les mélanger avec les 80 g de ricotta et une pincée de sel.
     Ouvrir les 2 blancs de poulet en portefeuille : les entailler sur toute la longueur par le côté épais, sans aller jusqu'au bout.
     Garnir chaque poche de farce et refermer avec un cure-dent.
     Poser les blancs de poulet sur les pommes de terre, les badigeonner d'huile et saler.
     Rôtir 25 minutes : le poulet doit être doré et le jus clair. Retirer les cure-dents et servir.`,
  ),
  recipe(
    'Boulettes de porc vapeur, pak choï & riz',
    '🥟 plat viande 30 moyen 1 casserole 2',
    'Échine de porc 250, Gingembre frais 10, Oignon nouveau 1, Sauce soja 30, Œuf 1, Riz 150, Pak choï 2',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Hacher les 250 g d'échine au mixeur. Gratter et râper les 10 g de gingembre. Émincer finement l'oignon nouveau.
     Mélanger la viande avec le gingembre, l'oignon nouveau, l'œuf et 1 c. à s. de sauce soja.
     Former des boulettes de 3 cm entre les paumes mouillées.
     Couper les 2 pak choï en deux. Les disposer dans un panier vapeur (ou une passoire couverte) posé sur une casserole d'eau frémissante, avec les boulettes par-dessus.
     Couvrir et cuire 12 minutes : les boulettes doivent être fermes et cuites à cœur.
     Servir avec le riz et le reste de la sauce soja.`,
  ),
  recipe(
    'Pommes de terre sautées, œufs & jambon cru',
    '🥔 plat viande 25 facile 1 poele 2',
    'Pomme de terre 500, Œuf 4, Jambon cru 4, Persil 1, Ail 1, Huile d\'olive, Sel',
    `Éplucher les 500 g de pommes de terre et les couper en dés d'1,5 cm. Les rincer et les sécher.
     Chauffer 2 c. à s. d'huile d'olive dans une poêle à feu moyen, ajouter les pommes de terre salées, couvrir et cuire 20 minutes en remuant toutes les 3 minutes : elles doivent être dorées et tendres.
     Éplucher la gousse d'ail et la hacher avec le persil.
     Ajouter l'ail et le persil 1 minute.
     Creuser 4 puits et y casser les œufs. Couvrir et cuire 4 minutes à feu doux : blancs pris, jaunes coulants.
     Servir avec les 4 tranches de jambon cru.`,
  ),
  recipe(
    'Lasagnes au poulet & champignons',
    '🍗 plat volaille 60 moyen 1 poele,casserole,four 4',
    'Feuilles de lasagne 250, Blanc de poulet 3, Champignon de Paris 300, Beurre 40, Farine 40, Lait 600, Gruyère râpé 100, Muscade, Sel',
    `Couper les 3 blancs de poulet en dés d'1,5 cm. Nettoyer les 300 g de champignons et les émincer.
     Dans une poêle à feu moyen-vif avec un filet d'huile, dorer le poulet 4 minutes, puis les champignons 5 minutes. Saler.
     Béchamel : faire fondre 40 g de beurre dans une casserole, ajouter 40 g de farine et fouetter 1 minute. Verser les 600 ml de lait en fouettant, puis cuire 5 minutes jusqu'à ce qu'elle nappe. Saler et râper de la muscade.
     Mélanger le poulet aux champignons avec un tiers de la béchamel.
     Préchauffer le four à 180 °C.
     Dans un plat, étaler un peu de béchamel, puis alterner feuilles de lasagne, poulet-champignons et béchamel, sur 3 couches. Finir par des feuilles couvertes de béchamel.
     Parsemer de 100 g de gruyère râpé.
     Cuire 35 minutes : le dessus doit être doré et la pointe d'un couteau traverser les feuilles.`,
  ),
  recipe(
    'Tacos de dinde à la mexicaine',
    '🌮 plat volaille 25 facile 1 poele 2',
    'Escalope de dinde 2, Tortilla de blé 4, Poivron 1, Oignon rouge 0.5, Cumin, Paprika, Avocat 1, Yaourt grec 60, Citron vert 1, Sel',
    `Couper les 2 escalopes de dinde en lanières d'1 cm. Épépiner le poivron et le couper en lanières. Éplucher le demi-oignon rouge et l'émincer.
     Chauffer un filet d'huile dans une poêle à feu vif et saisir la dinde 4 minutes avec ½ c. à c. de cumin, ½ c. à c. de paprika et du sel.
     Ajouter le poivron et l'oignon et faire sauter 4 minutes : ils doivent rester un peu croquants.
     Écraser l'avocat avec le jus du citron vert et une pincée de sel.
     Réchauffer les 4 tortillas 30 secondes par face.
     Garnir de dinde aux légumes, d'avocat écrasé et d'une cuillère de yaourt grec (60 g au total).`,
  ),
]
