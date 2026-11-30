import { recipe } from './dsl'

/** Lot 4 : un peu de tout — soirs de semaine, végé, poissons, soupes, tartes et gratins. */
export const PLATS_4 = [
  // ---------------------------------------------------------------- soirs de semaine
  recipe(
    'Pâtes à la crème, jambon & champignons',
    '🍝 plat viande 20 facile 1 casserole,poele 2',
    'Tagliatelles 200, Jambon blanc 3, Champignon de Paris 200, Crème fraîche 120, Échalote 1, Parmesan 20, Beurre 10, Sel, Poivre',
    `Porter une grande casserole d'eau à ébullition et la saler.
     Éplucher l'échalote et la ciseler finement. Nettoyer les 200 g de champignons et les émincer en lamelles de 3 mm. Couper les 3 tranches de jambon en lanières d'1 cm.
     Cuire les 200 g de tagliatelles le temps indiqué sur le paquet, puis les égoutter.
     Pendant ce temps, faire fondre 10 g de beurre dans une poêle à feu moyen et faire suer l'échalote 2 minutes.
     Ajouter les champignons et les cuire 6 minutes : ils rendent leur eau puis dorent. Saler et poivrer.
     Ajouter le jambon et 120 g de crème fraîche, et laisser réduire 3 minutes : la sauce doit napper.
     Mélanger avec les pâtes et 20 g de parmesan râpé, et servir.`,
  ),
  recipe(
    'Riz au poulet façon cantonaise',
    '🍚 plat volaille 25 facile 1 poele,casserole 2',
    'Riz 150, Blanc de poulet 1, Œuf 2, Petits pois surgelés 100, Carotte 1, Oignon nouveau 1, Sauce soja 30, Huile de tournesol',
    `Idéalement la veille, cuire 150 g de riz dans une casserole d'eau bouillante salée, l'égoutter et le garder au frais : un riz froid saute sans coller.
     Couper le blanc de poulet en petits dés d'1 cm. Éplucher la carotte et la couper en petits dés de 5 mm.
     Chauffer 1 c. à c. d'huile dans une grande poêle à feu vif et saisir le poulet 4 minutes. Le réserver.
     Battre les 2 œufs, les verser dans la poêle à feu moyen et les brouiller 1 minute. Les réserver avec le poulet.
     Chauffer 1 c. à s. d'huile à feu vif et faire sauter la carotte 2 minutes, puis les 100 g de petits pois 2 minutes.
     Ajouter le riz froid et le faire sauter 3 minutes en écrasant les mottes.
     Remettre le poulet et les œufs, verser 30 g de sauce soja et mélanger 1 minute.
     Parsemer d'oignon nouveau émincé et servir.`,
  ),
  recipe(
    'Gratin de pâtes au jambon & béchamel',
    '🧀 plat viande 35 facile 1 casserole,four 4',
    'Coquillettes 300, Jambon blanc 4, Beurre 30, Farine 30, Lait 500, Gruyère râpé 100, Muscade, Sel, Poivre',
    `Préchauffer le four à 200 °C.
     Cuire les 300 g de coquillettes dans une grande casserole d'eau bouillante salée, 2 minutes de moins qu'indiqué sur le paquet. Les égoutter.
     Béchamel : dans la casserole rincée, faire fondre 30 g de beurre à feu moyen, ajouter 30 g de farine et fouetter 1 minute.
     Verser les 500 ml de lait froid petit à petit en fouettant sans arrêt, puis cuire 5 minutes en fouettant jusqu'à ce qu'elle nappe. Saler, poivrer et râper un peu de muscade.
     Couper les 4 tranches de jambon en carrés de 2 cm.
     Mélanger les pâtes, le jambon et la béchamel, et verser dans un plat à gratin.
     Parsemer de 100 g de gruyère râpé et gratiner 20 minutes : le dessus doit être doré et la sauce bouillonner.`,
  ),
  recipe(
    'Poulet pané & purée de carottes',
    '🍗 plat volaille 30 facile 1 poele,casserole 2',
    'Blanc de poulet 2, Œuf 1, Chapelure 50, Farine 20, Carotte 5, Beurre 20, Cumin, Huile de tournesol, Sel',
    `Éplucher les 5 carottes et les couper en rondelles d'1 cm.
     Les cuire 20 minutes dans une casserole d'eau salée : elles doivent être très tendres.
     Les égoutter et les mixer (ou les écraser) avec 20 g de beurre, une pincée de cumin et du sel, jusqu'à une purée lisse. Garder au chaud.
     Pendant ce temps, aplatir les 2 blancs de poulet à 1,5 cm entre deux feuilles de papier cuisson. Les saler.
     Les passer dans 20 g de farine (tapoter), puis dans l'œuf battu, puis dans 50 g de chapelure en appuyant.
     Chauffer un fond d'huile (3 mm) dans une poêle à feu moyen et dorer le poulet 4 minutes par face : la panure doit être dorée et le jus clair quand on pique.
     L'égoutter sur du papier absorbant et servir avec la purée.`,
  ),
  recipe(
    'Quiche jambon-fromage',
    '🥧 plat viande 50 facile 1 four 4',
    'Pâte brisée 1, Jambon blanc 3, Œuf 3, Crème fraîche 200, Lait 100, Gruyère râpé 100, Muscade, Sel, Poivre',
    `Préchauffer le four à 180 °C.
     Dérouler la pâte brisée dans un moule à tarte avec son papier et la piquer à la fourchette.
     Couper les 3 tranches de jambon en lanières d'1 cm et les répartir sur la pâte.
     Battre les 3 œufs avec 200 g de crème fraîche et 100 ml de lait. Ajouter un peu de muscade, du sel (peu, le jambon est salé) et du poivre.
     Verser l'appareil sur le jambon.
     Parsemer de 100 g de gruyère râpé.
     Cuire 35 minutes : la quiche doit être dorée et ne plus trembler au centre. Laisser tiédir 5 minutes avant de couper.`,
  ),
  recipe(
    'Croque-tartines tomate, mozzarella & jambon cru',
    '🍅 plat viande 15 facile 1 four,airfryer 2',
    'Pain de campagne 4, Tomate 2, Mozzarella 1, Jambon cru 4, Pesto 30, Roquette 40',
    `Préchauffer le four à 200 °C (ou l'airfryer).
     Couper les 2 tomates en rondelles de 5 mm et les égoutter sur de l'essuie-tout. Égoutter la mozzarella et la couper en tranches.
     Tartiner les 4 tranches de pain d'une fine couche de pesto (30 g au total).
     Les couvrir de tomate puis de mozzarella.
     Cuire 8 minutes au four (6 minutes à l'airfryer) : la mozzarella doit être fondue et le pain croustillant.
     À la sortie, poser une tranche de jambon cru froissée et quelques feuilles de roquette sur chaque tartine.`,
  ),
  recipe(
    'Œufs cocotte crème & lardons, mouillettes',
    '🥚 plat viande 20 facile 1 poele,four 2',
    'Œuf 4, Crème fraîche 60, Lardons 60, Ciboulette 1, Pain de mie 4, Beurre 10, Salade verte 0.5, Sel, Poivre',
    `Préchauffer le four à 180 °C et faire chauffer de l'eau dans une bouilloire.
     Faire dorer les 60 g de lardons 4 minutes dans une poêle à sec, à feu moyen.
     Beurrer 4 ramequins. Répartir au fond 60 g de crème fraîche, puis les lardons.
     Casser délicatement un œuf dans chaque ramequin, saler légèrement et poivrer.
     Poser les ramequins dans un plat à four et verser l'eau chaude dans le plat jusqu'à mi-hauteur des ramequins (bain-marie).
     Cuire 10 minutes : le blanc doit être pris et le jaune encore coulant.
     Pendant ce temps, griller les 4 tranches de pain de mie, les beurrer et les couper en mouillettes. Ciseler la ciboulette.
     Parsemer les œufs de ciboulette et servir avec les mouillettes et la salade assaisonnée.`,
  ),
  recipe(
    'Hachis de pommes de terre au jambon & fromage',
    '🥔 plat viande 30 facile 1 poele 2',
    'Pomme de terre 500, Jambon blanc 2, Oignon 1, Gruyère râpé 60, Œuf 2, Persil 1, Huile de tournesol, Sel, Poivre',
    `Éplucher les 500 g de pommes de terre et les râper avec la grosse grille.
     Les mettre dans un torchon et les presser fort au-dessus de l'évier pour retirer le maximum d'eau.
     Éplucher l'oignon et l'émincer finement. Le mélanger aux pommes de terre avec du sel et du poivre.
     Chauffer 3 c. à s. d'huile dans une poêle à feu moyen, étaler le mélange en galette en tassant à la spatule, couvrir et cuire 15 minutes en retournant par morceaux à mi-cuisson : il doit être doré et tendre.
     Couper les 2 tranches de jambon en lanières et les répartir sur le dessus avec 60 g de gruyère râpé.
     Creuser 2 puits et y casser les 2 œufs.
     Couvrir et cuire 5 minutes à feu doux : le blanc doit être pris et le jaune coulant.
     Parsemer de persil haché et servir dans la poêle.`,
  ),
  recipe(
    'Wraps au thon & œufs durs',
    '🌯 plat poisson 15 facile 1 casserole 2',
    'Tortilla de blé 4, Thon en boîte 1, Œuf 2, Mayonnaise, Salade verte 0.25, Tomate 1, Maïs en boîte 0.5',
    `Cuire les 2 œufs 10 minutes dans une casserole d'eau bouillante. Les refroidir dans de l'eau froide et les écaler.
     Les écraser à la fourchette dans un bol.
     Ajouter le thon égoutté et émietté, la demi-boîte de maïs égouttée et 2 c. à s. de mayonnaise. Mélanger.
     Couper la tomate en fines demi-rondelles. Laver le quart de salade et le couper en lanières.
     Étaler la garniture sur les 4 tortillas en laissant 2 cm de bord, et ajouter la salade et la tomate.
     Replier les côtés vers le centre, puis rouler serré en partant du bas. Couper en deux en biais.`,
  ),
  recipe(
    'Spaghetti aglio e olio & parmesan',
    '🧄 plat vege 15 facile 1 casserole 2',
    'Spaghetti 200, Ail 4, Piment, Persil 1, Parmesan 30, Huile d\'olive 50, Sel',
    `Porter une grande casserole d'eau à ébullition et la saler (10 g par litre).
     Éplucher les 4 gousses d'ail et les émincer en lamelles très fines. Hacher finement le persil.
     Cuire les 200 g de spaghetti le temps indiqué sur le paquet. Garder une tasse d'eau de cuisson avant d'égoutter.
     Pendant ce temps, mettre les 50 ml d'huile d'olive, l'ail et une pincée de piment dans une grande poêle froide, puis chauffer à feu doux 4 à 5 minutes : l'ail doit dorer très légèrement, sans brunir (il deviendrait amer).
     Ajouter les spaghetti égouttés et 4 c. à s. d'eau de cuisson, et mélanger vivement 1 minute : l'huile et l'eau forment une sauce qui enrobe les pâtes.
     Ajouter le persil, rectifier le sel et servir avec 30 g de parmesan râpé.`,
  ),

  // ---------------------------------------------------------------- végé
  recipe(
    'Lasagnes aux légumes du soleil',
    '🍆 plat vege 70 moyen 1 poele,four 4',
    'Feuilles de lasagne 250, Courgette 2, Aubergine 1, Poivron 1, Coulis de tomate 500, Ricotta 200, Mozzarella 1, Parmesan 40, Basilic 1, Huile d\'olive, Sel',
    `Couper les 2 courgettes, l'aubergine et le poivron épépiné en dés d'1 cm.
     Chauffer 3 c. à s. d'huile d'olive dans une grande poêle à feu moyen-vif et faire revenir les légumes 15 minutes en remuant : ils doivent être tendres et légèrement dorés. Saler.
     Ajouter les 500 g de coulis de tomate et laisser mijoter 5 minutes.
     Préchauffer le four à 180 °C.
     Étaler une fine couche de sauce aux légumes au fond d'un plat à four.
     Alterner : feuilles de lasagne, sauce aux légumes, cuillerées de ricotta (200 g au total). Faire 3 couches et finir par des feuilles couvertes de sauce.
     Couvrir de la mozzarella en tranches et de 40 g de parmesan râpé.
     Cuire 40 minutes : la pointe d'un couteau doit traverser les feuilles sans résistance. Laisser reposer 10 minutes et parsemer de basilic avant de servir.`,
  ),
  recipe(
    'Curry de légumes au lait de coco',
    '🥥 plat vege 35 facile 1 casserole 2',
    'Patate douce 1, Chou-fleur 0.5, Pois chiches 1, Lait de coco 300, Tomates concassées 1, Oignon 1, Pâte de curry 20, Épinard frais 80, Riz 150, Huile de tournesol, Sel',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Éplucher l'oignon et l'émincer. Éplucher la patate douce et la couper en cubes de 2 cm. Détacher le demi-chou-fleur en petits bouquets de 2 cm.
     Chauffer 1 c. à s. d'huile dans une cocotte à feu moyen et faire revenir l'oignon 4 minutes. Ajouter 20 g de pâte de curry et remuer 1 minute.
     Ajouter la patate douce, le chou-fleur, la boîte de tomates concassées et 300 ml de lait de coco. Saler.
     Couvrir et cuire 20 minutes à feu doux : les légumes doivent être tendres.
     Ajouter les pois chiches égouttés et rincés et les 80 g d'épinards, et cuire 3 minutes.
     Servir avec le riz.`,
  ),
  recipe(
    'Gratin de légumes d\'hiver au comté',
    '🧀 plat vege 60 facile 1 four 4',
    'Pomme de terre 500, Carotte 2, Panais 2, Poireau 1, Crème liquide 250, Comté 100, Thym, Sel, Poivre',
    `Préchauffer le four à 180 °C.
     Éplucher les 500 g de pommes de terre, les 2 carottes et les 2 panais, et les trancher en rondelles fines de 3 mm (à la mandoline si possible).
     Couper la racine et le vert foncé du poireau, le rincer et l'émincer en demi-rondelles fines.
     Disposer les légumes en couches dans un plat à gratin, en alternant, et en parsemant chaque couche de poireau, de thym, de sel et de poivre.
     Verser les 250 ml de crème liquide : elle doit arriver aux trois quarts de la hauteur.
     Couvrir de 100 g de comté râpé.
     Cuire 50 minutes : la pointe d'un couteau doit traverser les légumes sans résistance et le dessus être bien doré.`,
  ),
  recipe(
    'Risotto à la courge butternut',
    '🎃 plat vege 40 moyen 1 casserole 2',
    'Riz arborio 160, Courge butternut 0.5, Oignon 1, Vin blanc 80, Bouillon cube 1, Parmesan 40, Beurre 20, Sel',
    `Dissoudre le cube de bouillon dans 80 cl d'eau et le garder chaud à feu très doux.
     Éplucher la demi-butternut, retirer les graines et couper la chair en petits dés d'1 cm. Éplucher l'oignon et le hacher.
     Faire fondre 10 g de beurre dans une grande casserole à feu moyen et faire revenir l'oignon et la courge 5 minutes.
     Ajouter les 160 g de riz arborio et remuer 2 minutes : les grains deviennent translucides sur les bords.
     Verser 80 ml de vin blanc et remuer jusqu'à absorption.
     Ajouter le bouillon chaud louche par louche en remuant, en attendant que chaque louche soit absorbée, pendant 18 minutes : la courge se défait en partie et rend le risotto orange et crémeux.
     Hors du feu, ajouter le reste du beurre (10 g) et 40 g de parmesan râpé. Couvrir 2 minutes et servir.`,
  ),
  recipe(
    'Croquettes de lentilles & salade',
    '🟤 plat vege 40 facile 1 casserole,poele,airfryer 2',
    'Lentilles corail 150, Carotte 1, Oignon 0.5, Cumin, Chapelure 40, Œuf 1, Yaourt grec 80, Salade verte 0.5, Huile d\'olive, Sel',
    `Rincer les 150 g de lentilles corail et les cuire 12 minutes dans une casserole avec juste deux fois leur volume d'eau : elles doivent absorber l'eau et former une purée épaisse. Bien les égoutter et les laisser tiédir.
     Éplucher la carotte et la râper finement. Éplucher le demi-oignon et le hacher très finement.
     Mélanger les lentilles avec la carotte, l'oignon, 1 c. à c. de cumin, l'œuf, 40 g de chapelure et du sel : la pâte doit se tenir quand on la presse. Ajouter un peu de chapelure si elle colle trop.
     Former 8 galettes de 7 cm et 1,5 cm d'épaisseur avec les mains humides.
     Les cuire 4 minutes par face dans une poêle à feu moyen avec 2 c. à s. d'huile d'olive (ou 12 minutes à 200 °C à l'airfryer, badigeonnées d'huile) : elles doivent être dorées et fermes.
     Assaisonner la demi-salade et servir avec les croquettes et 80 g de yaourt grec salé.`,
  ),
  recipe(
    'Tarte à l\'oignon',
    '🧅 plat vege 60 facile 1 poele,four 4',
    'Pâte brisée 1, Oignon 5, Beurre 30, Œuf 3, Crème fraîche 150, Muscade, Sel, Poivre',
    `Éplucher les 5 oignons, les couper en deux et les émincer en fines demi-lunes de 3 mm.
     Faire fondre 30 g de beurre dans une grande poêle à feu doux et y faire fondre les oignons 25 minutes à couvert, en remuant de temps en temps : ils doivent être très tendres et à peine blonds. Saler.
     Préchauffer le four à 180 °C.
     Dérouler la pâte brisée dans un moule à tarte avec son papier et la piquer à la fourchette.
     Battre les 3 œufs avec 150 g de crème fraîche, un peu de muscade, du sel et du poivre, puis ajouter les oignons.
     Verser sur la pâte et lisser.
     Cuire 30 minutes : la tarte doit être dorée et prise au centre.`,
  ),
  recipe(
    'Galettes de quinoa aux légumes',
    '🌱 plat vege 35 facile 1 poele,casserole 2',
    'Quinoa 120, Courgette 1, Carotte 1, Œuf 2, Feta 60, Farine 30, Menthe 1, Yaourt grec 80, Huile d\'olive, Sel',
    `Rincer 120 g de quinoa et le cuire dans 240 ml d'eau salée, 12 minutes à feu doux et à couvert. Le laisser gonfler 5 minutes, puis l'étaler pour qu'il refroidisse.
     Râper la courgette et la carotte épluchée, puis presser la courgette dans un torchon pour retirer son eau.
     Ciseler les feuilles de menthe.
     Mélanger le quinoa froid avec les légumes, les 2 œufs, les 60 g de feta émiettée, 30 g de farine, la menthe et une pincée de sel.
     Chauffer 2 c. à s. d'huile d'olive dans une poêle à feu moyen. Déposer des grosses cuillerées de pâte et les aplatir en galettes d'1 cm.
     Cuire 3 minutes par face : elles doivent être dorées et se tenir. Les retourner délicatement à la spatule.
     Servir avec 80 g de yaourt grec salé.`,
  ),
  recipe(
    'Velouté de carottes au cumin',
    '🥕 plat vege 30 facile 1 casserole 2',
    'Carotte 6, Pomme de terre 150, Oignon 1, Cumin, Bouillon cube 1, Crème liquide 50, Pain de campagne 2, Sel',
    `Éplucher les 6 carottes, la pomme de terre (150 g) et l'oignon. Couper les carottes en rondelles, la pomme de terre en cubes et émincer l'oignon.
     Chauffer un filet d'huile dans une casserole à feu moyen et faire revenir l'oignon 3 minutes.
     Ajouter les carottes et la pomme de terre, couvrir juste à hauteur d'eau et émietter le cube de bouillon.
     Cuire 25 minutes à frémissements : les carottes doivent s'écraser à la fourchette.
     Ajouter 1 c. à c. de cumin et 50 ml de crème liquide, et mixer longuement jusqu'à un velouté lisse. Ajuster le sel et ajouter un peu d'eau s'il est trop épais.
     Griller les 2 tranches de pain et servir avec le velouté.`,
  ),
  recipe(
    'Soupe de lentilles corail & coco',
    '🥣 plat vege 30 facile 1 casserole 2',
    'Lentilles corail 150, Lait de coco 200, Carotte 2, Oignon 1, Curry, Gingembre frais 10, Citron vert 1, Coriandre 1, Sel',
    `Éplucher l'oignon et le hacher. Gratter la peau des 10 g de gingembre et le râper. Éplucher les 2 carottes et les couper en rondelles.
     Chauffer un filet d'huile dans une casserole à feu moyen et faire revenir l'oignon et le gingembre 3 minutes, puis 1 c. à c. de curry 30 secondes.
     Rincer les 150 g de lentilles corail et les ajouter avec les carottes et 70 cl d'eau.
     Cuire 20 minutes à frémissements : les lentilles doivent être défaites et les carottes tendres.
     Ajouter 200 ml de lait de coco et mixer jusqu'à une soupe lisse. Saler.
     Finir avec le jus du citron vert et servir parsemé de coriandre ciselée.`,
  ),
  recipe(
    'Cannellonis épinards & ricotta',
    '🥬 plat vege 60 moyen 1 casserole,four 4',
    'Feuilles de lasagne 250, Épinards surgelés 400, Ricotta 250, Coulis de tomate 500, Parmesan 50, Muscade, Ail 1, Sel',
    `Faire décongeler les 400 g d'épinards et les presser fort entre les mains pour retirer l'eau.
     Éplucher la gousse d'ail et la râper.
     Mélanger les épinards avec les 250 g de ricotta, l'ail, un peu de muscade, la moitié des 50 g de parmesan et du sel.
     Préchauffer le four à 180 °C.
     Plonger les feuilles de lasagne 2 minutes dans une grande casserole d'eau bouillante salée, 3 ou 4 à la fois, puis les étaler sur un torchon propre.
     Déposer un boudin de farce sur le bord court de chaque feuille et la rouler en tube.
     Étaler la moitié des 500 g de coulis dans un plat, y serrer les cannellonis jointure en dessous, et napper du reste.
     Parsemer du reste de parmesan et cuire 35 minutes : la sauce doit bouillonner et le dessus être doré.`,
  ),
  recipe(
    'Œufs mimosa & salade de pommes de terre',
    '🥚 plat vege 30 facile 1 casserole 2',
    'Œuf 6, Mayonnaise, Pomme de terre 400, Ciboulette 1, Moutarde, Salade verte 0.5, Vinaigre de vin, Huile d\'olive, Sel',
    `Laver les 400 g de pommes de terre et les cuire entières 20 minutes dans une casserole d'eau froide salée portée à ébullition.
     Cuire les 6 œufs 10 minutes dans une autre casserole d'eau bouillante, les refroidir dans de l'eau froide et les écaler.
     Couper les œufs en deux dans la longueur et retirer les jaunes.
     Écraser les jaunes à la fourchette avec 2 c. à s. de mayonnaise et 1 c. à c. de moutarde, jusqu'à une crème lisse. Saler.
     Regarnir les blancs de cette crème à la petite cuillère, en dôme. Garder un jaune écrasé pour en saupoudrer le dessus, comme du mimosa.
     Peler les pommes de terre tièdes, les couper en rondelles et les assaisonner d'une vinaigrette (1 c. à s. de vinaigre de vin, 3 c. à s. d'huile, sel) et de ciboulette ciselée.
     Servir avec la demi-salade.`,
  ),
  recipe(
    'Tartiflette végétarienne aux champignons',
    '🍄 plat vege 50 facile 2 casserole,poele,four 4',
    'Pomme de terre 1000, Reblochon 1, Champignon de Paris 300, Oignon 2, Crème fraîche 100, Vin blanc 80, Salade verte 1, Poivre',
    `Laver le kilo de pommes de terre et les cuire entières 20 minutes dans une casserole d'eau froide salée portée à ébullition : elles doivent être tendres mais encore fermes.
     Les égoutter, les peler encore chaudes et les couper en rondelles d'1 cm.
     Pendant ce temps, éplucher les 2 oignons et les émincer. Nettoyer les 300 g de champignons et les couper en lamelles.
     Dans une poêle à feu moyen avec un filet d'huile, faire revenir les oignons 5 minutes, puis les champignons 6 minutes jusqu'à ce qu'ils soient dorés.
     Verser 80 ml de vin blanc et laisser bouillonner 2 minutes.
     Préchauffer le four à 200 °C. Dans un plat, mélanger les pommes de terre, les champignons et 100 g de crème fraîche. Poivrer.
     Couper le reblochon en deux dans l'épaisseur et poser les deux moitiés sur le dessus, croûte vers le haut.
     Cuire 25 minutes : le fromage doit être fondu et doré. Servir avec la salade.`,
  ),
  recipe(
    'Pâtes aux courgettes, citron & ricotta',
    '🥒 plat vege 20 facile 1 casserole,poele 2',
    'Penne 200, Courgette 2, Ricotta 120, Citron 1, Menthe 1, Parmesan 20, Ail 1, Huile d\'olive, Sel',
    `Porter une grande casserole d'eau à ébullition et la saler.
     Couper les 2 courgettes en dés d'1 cm. Éplucher la gousse d'ail et la hacher. Laver le citron, râper son zeste et presser son jus.
     Cuire les 200 g de penne le temps indiqué sur le paquet. Garder une demi-tasse d'eau de cuisson, puis égoutter.
     Pendant ce temps, chauffer 2 c. à s. d'huile d'olive dans une poêle à feu vif et faire sauter les courgettes 6 minutes : elles doivent dorer sans ramollir. Ajouter l'ail la dernière minute. Saler.
     Hors du feu, ajouter les pâtes, les 120 g de ricotta, le zeste et la moitié du jus de citron, et 3 c. à s. d'eau de cuisson. Mélanger jusqu'à ce que ce soit crémeux.
     Goûter et ajouter du jus de citron si besoin.
     Servir avec la menthe ciselée et 20 g de parmesan râpé.`,
  ),
  recipe(
    'Bouddha bowl d\'automne',
    '🍂 plat vege 40 facile 1 four,casserole 2',
    'Courge butternut 0.5, Lentilles 120, Chou rouge 0.25, Pomme 1, Noix 30, Bûche de chèvre 80, Roquette 40, Miel 10, Vinaigre de cidre, Huile d\'olive, Sel',
    `Préchauffer le four à 200 °C.
     Éplucher la demi-butternut, retirer les graines et couper la chair en cubes de 2 cm. Les enrober d'1 c. à s. d'huile d'olive et de sel, et les rôtir 25 minutes en remuant à mi-cuisson : ils doivent être tendres et dorés.
     Pendant ce temps, rincer les 120 g de lentilles et les cuire 20 minutes à petits frémissements dans une casserole d'eau froide non salée portée à ébullition. Saler en fin de cuisson et égoutter.
     Couper le quart de chou rouge en lanières très fines. Couper la pomme en fines lamelles, sans l'éplucher.
     Vinaigrette : 10 g de miel, 1 c. à s. de vinaigre de cidre, 3 c. à s. d'huile d'olive et du sel.
     Concasser les 30 g de noix. Émietter les 80 g de chèvre.
     Répartir dans deux bols la roquette, les lentilles, la courge, le chou et la pomme. Ajouter le chèvre et les noix, et arroser de vinaigrette.`,
  ),

  // ---------------------------------------------------------------- poissons
  recipe(
    'Filets de colin à la crème & riz',
    '🐟 plat poisson 25 facile 1 poele,casserole 2',
    'Filet de colin 300, Crème fraîche 100, Échalote 1, Citron 0.5, Riz 150, Aneth 1, Beurre 10, Sel',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Éplucher l'échalote et la ciseler finement.
     Faire fondre 10 g de beurre dans une poêle à feu doux et faire suer l'échalote 2 minutes, sans colorer.
     Saler les 300 g de colin et les poser dans la poêle. Couvrir et cuire 6 minutes à feu doux : le poisson doit devenir blanc nacré.
     Ajouter 100 g de crème fraîche, le jus du demi-citron et l'aneth ciselé autour du poisson.
     Laisser napper 2 minutes à découvert en arrosant le poisson de sauce.
     Servir avec le riz.`,
  ),
  recipe(
    'Saumon en croûte feuilletée aux épinards',
    '🥧 plat poisson 45 moyen 2 poele,four 4',
    'Pâte feuilletée 2, Pavé de saumon 4, Épinard frais 200, Fromage frais 120, Citron 1, Œuf 1, Sel, Poivre',
    `Préchauffer le four à 200 °C.
     Faire tomber les 200 g d'épinards 2 minutes dans une poêle à feu moyen avec 1 c. à s. d'eau, puis les presser dans une passoire pour retirer l'eau et les hacher grossièrement.
     Les mélanger avec les 120 g de fromage frais, le zeste râpé du citron, du sel et du poivre.
     Retirer la peau des 4 pavés de saumon et les saler.
     Dérouler une pâte feuilletée sur une plaque couverte de papier cuisson. Étaler la moitié des épinards au centre en laissant 3 cm de bord, poser les pavés côte à côte, puis couvrir du reste des épinards.
     Couvrir de la seconde pâte. Souder les bords en les pressant à la fourchette, et couper l'excédent.
     Badigeonner d'œuf battu et faire 2 ou 3 petites entailles sur le dessus pour laisser s'échapper la vapeur.
     Cuire 30 minutes : la pâte doit être gonflée et bien dorée. Laisser reposer 5 minutes avant de couper en parts.`,
  ),
  recipe(
    'Moules au curry & frites',
    '🦪 plat poisson 30 facile 2 casserole,airfryer 2',
    'Moules 1500, Échalote 2, Curry, Crème liquide 150, Vin blanc 100, Coriandre 1, Frites surgelées 400',
    `Lancer la cuisson des 400 g de frites au four ou à l'airfryer selon le temps indiqué sur le paquet.
     Gratter les 1,5 kg de moules au couteau pour retirer les filaments, puis les rincer dans plusieurs eaux. Jeter celles qui sont cassées ou qui restent ouvertes quand on tapote dessus.
     Éplucher les 2 échalotes et les ciseler finement.
     Dans une grande casserole à feu moyen, avec un filet d'huile, faire suer les échalotes 2 minutes avec 2 c. à c. de curry.
     Verser 100 ml de vin blanc, monter à feu vif, ajouter les moules et couvrir.
     Cuire 6 minutes à feu vif en secouant la casserole 2 ou 3 fois : toutes les moules doivent s'ouvrir. Jeter celles qui restent fermées.
     Ajouter 150 ml de crème liquide et la coriandre ciselée, remuer et servir aussitôt avec les frites.`,
  ),
  recipe(
    'Saint-Jacques poêlées & fondue de poireaux',
    '🐚 plat poisson 25 moyen 3 poele,casserole 2',
    'Noix de Saint-Jacques 250, Poireau 2, Crème liquide 100, Beurre 20, Riz 120, Citron 0.5, Sel',
    `Cuire 120 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Couper la racine et le vert foncé des 2 poireaux, les fendre en deux, les rincer et les émincer en fines demi-rondelles.
     Faire fondre 10 g de beurre dans une poêle à feu doux et y faire fondre les poireaux 12 minutes à couvert : ils doivent être tendres sans colorer. Ajouter 100 ml de crème liquide, saler et garder au chaud.
     Rincer les 250 g de noix de Saint-Jacques et les sécher soigneusement sur de l'essuie-tout : humides, elles bouilliraient au lieu de dorer.
     Chauffer le reste du beurre (10 g) dans une autre poêle à feu vif jusqu'à ce qu'il mousse et commence à blondir.
     Poser les noix et les saisir 1 minute par face sans les bouger : elles doivent être dorées dessus et nacrées au cœur. Saler.
     Servir les Saint-Jacques sur la fondue de poireaux avec le riz, et un trait de jus de citron.`,
  ),
  recipe(
    'Crevettes sautées à l\'ail & riz pilaf',
    '🦐 plat poisson 25 facile 2 poele,casserole 2',
    'Crevette 250, Ail 3, Persil 1, Beurre 20, Riz 150, Oignon 0.5, Bouillon cube 1, Citron 0.5',
    `Riz pilaf : éplucher le demi-oignon et le hacher finement. Le faire revenir 3 minutes dans une casserole avec 5 g de beurre, à feu moyen.
     Ajouter les 150 g de riz et remuer 1 minute jusqu'à ce que les grains deviennent translucides.
     Verser 30 cl d'eau chaude avec le cube de bouillon, couvrir et cuire 15 minutes à feu doux sans remuer. Laisser reposer 5 minutes.
     Pendant ce temps, décortiquer les 250 g de crevettes si besoin et retirer le filament noir du dos. Éplucher les 3 gousses d'ail et les hacher. Hacher le persil.
     Faire fondre le reste du beurre (15 g) dans une poêle à feu moyen-vif, ajouter l'ail 30 secondes, puis les crevettes. Les sauter 3 minutes : elles deviennent roses et opaques.
     Ajouter le persil et le jus du demi-citron, mélanger et servir sur le riz.`,
  ),
  recipe(
    'Gratin de cabillaud aux épinards',
    '🐟 plat poisson 40 facile 2 casserole,four 2',
    'Cabillaud 350, Épinards surgelés 300, Crème liquide 150, Gruyère râpé 60, Ail 1, Muscade, Pomme de terre 400, Sel',
    `Éplucher les 400 g de pommes de terre, les couper en morceaux et les cuire 15 minutes dans une casserole d'eau salée. Les égoutter.
     Préchauffer le four à 200 °C.
     Faire décongeler les 300 g d'épinards et les presser fort entre les mains pour retirer l'eau. Les étaler au fond d'un plat à gratin et saler.
     Couper les 350 g de cabillaud en gros morceaux de 4 cm, les saler et les poser sur les épinards. Ajouter les pommes de terre autour.
     Éplucher la gousse d'ail et la râper. La mélanger aux 150 ml de crème liquide avec un peu de muscade et du sel.
     Napper le plat de crème et couvrir de 60 g de gruyère râpé.
     Cuire 25 minutes : le gratin doit être doré et le poisson se détacher en lamelles.`,
  ),
  recipe(
    'Pâtes aux sardines, citron & chapelure',
    '🐟 plat poisson 20 facile 1 casserole,poele 2',
    'Spaghetti 200, Sardines en boîte 1, Citron 1, Ail 1, Chapelure 30, Persil 1, Piment, Huile d\'olive, Sel',
    `Porter une grande casserole d'eau à ébullition et la saler.
     Chauffer 1 c. à s. d'huile d'olive dans une poêle à feu moyen et dorer les 30 g de chapelure 2 minutes en remuant : elle doit être blonde et croustillante. La réserver dans un bol.
     Cuire les 200 g de spaghetti le temps indiqué sur le paquet. Garder une demi-tasse d'eau de cuisson, puis égoutter.
     Éplucher la gousse d'ail et la hacher. Laver le citron, râper son zeste et presser son jus. Hacher le persil.
     Dans la poêle, chauffer 2 c. à s. d'huile à feu doux avec l'ail et une pincée de piment 1 minute.
     Ajouter les sardines égouttées et les émietter grossièrement à la fourchette, 1 minute.
     Ajouter les pâtes, le zeste, le jus de citron, le persil et 3 c. à s. d'eau de cuisson, et mélanger 1 minute.
     Servir parsemé de chapelure dorée.`,
  ),
  recipe(
    'Rillettes de thon & tartines grillées',
    '🐟 plat poisson 10 facile 1 sans-cuisson 2',
    'Thon en boîte 1, Fromage frais 100, Citron 0.5, Ciboulette 1, Pain de campagne 4, Radis 0.5, Salade verte 0.5, Poivre',
    `Égoutter soigneusement le thon.
     L'écraser à la fourchette avec les 100 g de fromage frais jusqu'à une texture de rillettes.
     Ajouter le jus du demi-citron, la ciboulette ciselée et du poivre. Goûter et ajuster.
     Griller les 4 tranches de pain au grille-pain.
     Couper le demi-bouquet de radis en fines rondelles.
     Tartiner le pain de rillettes et garnir de radis.
     Servir avec la demi-salade assaisonnée.`,
  ),
  recipe(
    'Fish tacos au chou & citron vert',
    '🌮 plat poisson 25 facile 2 poele 2',
    'Cabillaud 300, Paprika, Cumin, Tortilla de blé 4, Chou rouge 0.25, Avocat 1, Yaourt grec 80, Citron vert 1, Coriandre 1, Huile d\'olive, Sel',
    `Couper les 300 g de cabillaud en 2 portions, les éponger et les assaisonner de ½ c. à c. de paprika, ½ c. à c. de cumin et de sel.
     Chauffer 1 c. à s. d'huile d'olive dans une poêle à feu moyen-vif et cuire le poisson 3 minutes par face. L'effeuiller en gros morceaux à la fourchette.
     Émincer le quart de chou rouge très finement (2 mm).
     Écraser l'avocat à la fourchette avec un peu de jus de citron vert et du sel.
     Mélanger les 80 g de yaourt grec avec le reste du jus de citron vert et une pincée de sel.
     Réchauffer les 4 tortillas 30 secondes par face dans une poêle sèche.
     Garnir d'avocat écrasé, de chou, de poisson, de sauce au yaourt et de coriandre.`,
  ),
  recipe(
    'Saumon gravlax maison & pommes de terre',
    '🐟 plat poisson 30 moyen 3 sans-cuisson,casserole 4',
    'Pavé de saumon 4, Sel 60, Sucre 60, Aneth 2, Pomme de terre 800, Fromage blanc 150, Moutarde, Citron 1',
    `La veille : mélanger les 60 g de sel et les 60 g de sucre. Hacher grossièrement l'aneth.
     Retirer la peau des 4 pavés de saumon (très frais, ou surgelés puis décongelés au frais). Dans un plat, étaler la moitié du mélange sel-sucre et de l'aneth, poser le saumon et couvrir du reste.
     Filmer au contact et réfrigérer 24 heures : le sel et le sucre « cuisent » le poisson, qui devient ferme et translucide.
     Le jour même : rincer le saumon sous l'eau froide pour retirer tout le sel, et le sécher soigneusement dans de l'essuie-tout.
     Le trancher en tranches fines de 3 mm avec un couteau bien aiguisé, en biais.
     Laver les 800 g de pommes de terre et les cuire 20 minutes à la vapeur ou dans une casserole d'eau salée.
     Sauce : mélanger les 150 g de fromage blanc avec 1 c. à c. de moutarde, le jus du citron et un peu d'aneth ciselé.
     Servir le saumon avec les pommes de terre tièdes et la sauce.`,
  ),

  // ---------------------------------------------------------------- airfryer, encore
  recipe(
    'Poulet mariné au yaourt à l\'airfryer & légumes',
    '🍗 plat volaille 35 facile 1 airfryer 2',
    'Cuisse de poulet 2, Yaourt nature 1, Paprika, Ail 1, Courgette 1, Poivron 1, Oignon rouge 1, Huile d\'olive, Sel',
    `Éplucher la gousse d'ail et la râper. La mélanger avec le yaourt, 1 c. à c. de paprika et du sel.
     Y enrober les 2 cuisses de poulet et laisser mariner au moins 15 minutes.
     Cuire les cuisses 15 minutes à 200 °C à l'airfryer, peau en dessous.
     Pendant ce temps, couper la courgette en demi-rondelles d'1 cm, le poivron épépiné en carrés de 2 cm et l'oignon rouge en quartiers. Les enrober d'1 c. à s. d'huile d'olive et de sel.
     Retourner les cuisses peau vers le haut, ajouter les légumes autour et poursuivre 12 minutes : la peau doit être dorée et les légumes tendres et grillés sur les bords.
     Vérifier que le jus est clair en piquant près de l'os, et servir.`,
  ),
  recipe(
    'Croque-monsieur à l\'airfryer',
    '🥪 plat viande 15 facile 1 airfryer 2',
    'Pain de mie 4, Jambon blanc 2, Gruyère râpé 60, Beurre 15, Salade verte 0.5',
    `Beurrer avec les 15 g de beurre une face de chacune des 4 tranches de pain de mie.
     Poser 2 tranches face beurrée vers le bas. Couvrir chacune d'une tranche de jambon pliée et de la moitié des 60 g de gruyère râpé.
     Refermer avec les 2 autres tranches, face beurrée vers le haut, et appuyer.
     Cuire 8 minutes à 180 °C à l'airfryer en retournant à mi-cuisson : les deux faces doivent être dorées et le fromage fondu. (Si le pain s'envole, le maintenir avec un cure-dent.)
     Couper en deux en diagonale et servir avec la demi-salade assaisonnée.`,
  ),
  recipe(
    'Légumes rôtis & halloumi à l\'airfryer',
    '🧀 plat vege 25 facile 2 airfryer 2',
    'Halloumi 200, Courgette 1, Poivron 1, Oignon rouge 1, Tomate cerise 150, Pain pita 2, Origan, Huile d\'olive',
    `Couper la courgette en demi-rondelles d'1 cm, le poivron épépiné en carrés de 2 cm et l'oignon rouge en quartiers.
     Les mélanger avec les 150 g de tomates cerises, 1 c. à s. d'huile d'olive et 1 c. à c. d'origan.
     Cuire 12 minutes à 200 °C à l'airfryer en secouant à mi-cuisson.
     Couper les 200 g d'halloumi en tranches d'1 cm.
     Les poser sur les légumes et poursuivre 6 minutes : l'halloumi doit être doré sur les bords et les légumes tendres.
     Réchauffer les 2 pitas 1 minute et servir aussitôt (l'halloumi durcit en refroidissant).`,
  ),
  recipe(
    'Tenders de poulet croustillants, sauce miel-moutarde',
    '🍗 plat volaille 25 facile 1 airfryer 2',
    'Blanc de poulet 2, Œuf 1, Chapelure 70, Paprika, Miel 20, Moutarde 20, Salade verte 0.5, Frites surgelées 300, Sel',
    `Couper les 2 blancs de poulet en lanières de 2 cm de large. Les saler.
     Battre l'œuf dans une assiette creuse. Dans une autre, mélanger 70 g de chapelure et 1 c. à c. de paprika.
     Passer chaque lanière dans l'œuf, puis dans la chapelure en appuyant bien.
     Cuire les 300 g de frites 12 minutes à 200 °C à l'airfryer en secouant, puis les garder au chaud sous du papier aluminium.
     Cuire les tenders 10 minutes à 200 °C, vaporisés d'un peu d'huile, en les retournant à mi-cuisson : ils doivent être dorés et croustillants.
     Sauce : mélanger 20 g de miel et 20 g de moutarde.
     Servir avec les frites, la sauce et la demi-salade.`,
  ),
  recipe(
    'Pommes de terre hasselback au fromage',
    '🥔 plat vege 50 facile 1 airfryer,four 2',
    'Pomme de terre 6, Beurre 30, Ail 1, Comté 60, Crème fraîche 50, Ciboulette 1, Salade verte 0.5, Sel',
    `Préchauffer l'airfryer à 190 °C (ou le four à 200 °C).
     Laver les 6 pommes de terre et les sécher.
     Poser chaque pomme de terre entre deux baguettes (ou deux manches de cuillère) et l'entailler en tranches fines de 3 mm : les baguettes arrêtent le couteau avant le fond, les tranches restent attachées.
     Faire fondre 30 g de beurre avec la gousse d'ail râpée.
     Badigeonner les pommes de terre de beurre à l'ail en le faisant couler entre les tranches, et saler.
     Cuire 35 minutes à l'airfryer (50 minutes au four) : elles doivent s'ouvrir en éventail, croustillantes dehors et fondantes dedans.
     Parsemer de 60 g de comté râpé, en le glissant entre les tranches, et poursuivre 5 minutes.
     Servir avec 50 g de crème fraîche mélangée à la ciboulette ciselée, et la salade.`,
  ),
  recipe(
    'Boulettes de bœuf à l\'airfryer & sauce yaourt',
    '🧆 plat viande 25 facile 1 airfryer 2',
    'Steak haché 300, Oignon 0.5, Cumin, Persil 1, Yaourt grec 100, Ail 1, Pain pita 2, Tomate 1, Sel',
    `Éplucher le demi-oignon, le râper et le presser pour retirer son jus. Hacher le persil.
     Mélanger les 300 g de viande hachée avec l'oignon, 1 c. à c. de cumin, le persil et du sel.
     Former des boulettes de 3 cm entre les paumes mouillées (environ 14).
     Les cuire 10 minutes à 200 °C à l'airfryer en secouant à mi-cuisson : elles doivent être dorées.
     Sauce : éplucher la gousse d'ail, la râper et la mélanger aux 100 g de yaourt grec avec une pincée de sel.
     Couper la tomate en dés.
     Réchauffer les 2 pitas 1 minute, les ouvrir et les garnir de boulettes, de tomate et de sauce.`,
  ),

  // ---------------------------------------------------------------- tartes salées & gratins
  recipe(
    'Tarte chèvre, courgette & menthe',
    '🥧 plat vege 45 facile 1 four 4',
    'Pâte brisée 1, Courgette 2, Bûche de chèvre 150, Œuf 3, Crème fraîche 150, Menthe 1, Sel, Poivre',
    `Préchauffer le four à 180 °C.
     Dérouler la pâte brisée dans un moule à tarte avec son papier et la piquer à la fourchette.
     Couper les 2 courgettes en rondelles très fines de 2 mm (à la mandoline si possible).
     Les disposer en rosace sur la pâte en les faisant se chevaucher.
     Couper les 150 g de chèvre en rondelles et les répartir sur les courgettes.
     Battre les 3 œufs avec 150 g de crème fraîche, la menthe ciselée, du sel et du poivre, et verser sur la tarte.
     Cuire 35 minutes : la tarte doit être dorée et prise au centre.`,
  ),
  recipe(
    'Tarte thon, tomate & moutarde',
    '🥧 plat poisson 45 facile 1 four 4',
    'Pâte brisée 1, Thon en boîte 1, Tomate 3, Moutarde 30, Œuf 2, Crème fraîche 100, Gruyère râpé 50, Sel',
    `Préchauffer le four à 180 °C.
     Dérouler la pâte brisée dans un moule à tarte avec son papier et la piquer à la fourchette.
     Tartiner le fond de 30 g de moutarde.
     Égoutter et émietter le thon, et le répartir sur la pâte.
     Battre les 2 œufs avec 100 g de crème fraîche et du sel, et verser sur le thon.
     Couper les 3 tomates en rondelles de 5 mm, les égoutter sur de l'essuie-tout, puis les disposer sur le dessus.
     Parsemer de 50 g de gruyère râpé et cuire 35 minutes : la tarte doit être dorée et prise.`,
  ),
  recipe(
    'Feuilleté saucisse & moutarde',
    '🌭 plat viande 30 facile 1 four 2',
    'Pâte feuilletée 1, Saucisse 3, Moutarde 20, Œuf 1, Salade verte 0.5',
    `Préchauffer le four à 200 °C.
     Dérouler la pâte feuilletée et la couper en 3 bandes de 4 cm de large dans la longueur.
     Tartiner chaque bande d'une fine couche de moutarde (20 g au total).
     Enrouler chaque saucisse en spirale avec une bande de pâte, moutarde contre la viande, en faisant légèrement chevaucher la pâte.
     Les poser sur une plaque couverte de papier cuisson et les badigeonner d'œuf battu.
     Cuire 22 minutes : la pâte doit être gonflée et dorée, et la saucisse cuite à cœur.
     Servir chaud avec la demi-salade assaisonnée.`,
  ),
  recipe(
    'Gratin de tortellini à la crème & au comté',
    '🧀 plat vege 25 facile 1 four 2',
    'Tortellini 400, Crème liquide 200, Comté 80, Ciboulette 1, Salade verte 0.5, Poivre',
    `Préchauffer le four à 200 °C.
     Mettre les 400 g de tortellini crus dans un plat à gratin en une couche régulière.
     Verser les 200 ml de crème liquide poivrée : elle doit arriver à mi-hauteur des pâtes, qui cuiront dedans.
     Couvrir de 80 g de comté râpé.
     Cuire 20 minutes : la crème doit bouillonner et le comté être doré.
     Parsemer de ciboulette ciselée et servir avec la demi-salade.`,
  ),
  recipe(
    'Gratin de pommes de terre & chou-fleur au curry',
    '🥦 plat vege 50 facile 1 casserole,four 4',
    'Chou-fleur 1, Pomme de terre 500, Crème liquide 250, Curry, Gruyère râpé 80, Sel',
    `Préchauffer le four à 190 °C.
     Détacher le chou-fleur en bouquets de 4 cm. Éplucher les 500 g de pommes de terre et les couper en rondelles d'1 cm.
     Les cuire 10 minutes ensemble dans une grande casserole d'eau bouillante salée : ils doivent être à peine tendres. Bien les égoutter.
     Les disposer dans un plat à gratin.
     Mélanger les 250 ml de crème liquide avec 2 c. à c. de curry et du sel, et napper les légumes.
     Couvrir de 80 g de gruyère râpé.
     Cuire 30 minutes : le dessus doit être doré et la crème avoir épaissi.`,
  ),
  recipe(
    'Clafoutis salé tomates cerises & feta',
    '🍅 plat vege 40 facile 1 four 4',
    'Tomate cerise 300, Feta 150, Œuf 4, Farine 60, Lait 250, Basilic 1, Salade verte 1, Sel, Poivre',
    `Préchauffer le four à 180 °C. Huiler un plat à gratin.
     Dans un saladier, fouetter les 4 œufs avec les 60 g de farine, puis ajouter les 250 ml de lait petit à petit en fouettant jusqu'à une pâte lisse. Poivrer et saler légèrement (la feta est salée).
     Disposer les 300 g de tomates cerises entières dans le plat et émietter les 150 g de feta entre elles.
     Verser la pâte par-dessus et ajouter quelques feuilles de basilic.
     Cuire 30 minutes : le clafoutis doit être gonflé, doré et pris au centre.
     Servir tiède avec la salade assaisonnée.`,
  ),
  recipe(
    'Pizza blanche pommes de terre & lardons',
    '🍕 plat viande 30 facile 1 four 2',
    'Pâte à pizza 1, Crème fraîche 80, Pomme de terre 200, Lardons 100, Oignon rouge 0.5, Mozzarella 1, Romarin',
    `Préchauffer le four à sa température maximale avec la plaque à l'intérieur.
     Laver les 200 g de pommes de terre et les trancher en rondelles très fines de 1 à 2 mm (à la mandoline si possible) : épaisses, elles ne cuiraient pas à temps.
     Éplucher le demi-oignon rouge et l'émincer finement. Égoutter la mozzarella et la couper en dés.
     Dérouler la pâte sur une feuille de papier cuisson et l'étaler de 80 g de crème fraîche en laissant 1 cm de bord.
     Répartir les pommes de terre en les faisant se chevaucher, puis les 100 g de lardons, l'oignon, la mozzarella et un peu de romarin.
     Faire glisser sur la plaque chaude et cuire 15 minutes : la pâte et les pommes de terre doivent être dorées.`,
  ),
  recipe(
    'Calzone jambon, champignons & mozzarella',
    '🍕 plat viande 30 facile 1 four 2',
    'Pâte à pizza 1, Coulis de tomate 100, Jambon blanc 2, Champignon de Paris 100, Mozzarella 1, Origan, Œuf 1',
    `Préchauffer le four à sa température maximale avec la plaque à l'intérieur.
     Nettoyer les 100 g de champignons et les émincer finement. Couper les 2 tranches de jambon en lanières. Égoutter la mozzarella et la couper en dés.
     Dérouler la pâte sur une feuille de papier cuisson.
     Sur une moitié seulement, étaler les 100 g de coulis en laissant 2 cm de bord, puis répartir le jambon, les champignons, la mozzarella et l'origan.
     Replier l'autre moitié par-dessus et souder les bords en les roulant sur eux-mêmes et en pinçant.
     Badigeonner d'œuf battu et faire une petite entaille sur le dessus pour laisser s'échapper la vapeur.
     Faire glisser sur la plaque chaude et cuire 15 minutes : la pâte doit être gonflée et dorée.`,
  ),

  // ---------------------------------------------------------------- mijotés & cocottes
  recipe(
    'Sauté de dinde aux olives',
    '🫒 plat volaille 50 facile 1 casserole 4',
    'Escalope de dinde 4, Oignon 1, Tomates concassées 1, Olives vertes 80, Vin blanc 100, Herbes de Provence, Riz 300, Huile d\'olive, Sel',
    `Couper les 4 escalopes de dinde en cubes de 3 cm. Éplucher l'oignon et l'émincer.
     Chauffer 2 c. à s. d'huile d'olive dans une cocotte à feu vif et dorer la dinde 5 minutes. Ajouter l'oignon et cuire 3 minutes.
     Verser 100 ml de vin blanc en grattant le fond.
     Ajouter la boîte de tomates concassées, les 80 g d'olives vertes rincées et 1 c. à c. d'herbes de Provence. Saler peu (les olives le sont).
     Couvrir et mijoter 30 minutes à feu doux : la dinde doit être tendre et la sauce épaisse.
     Pendant ce temps, cuire 300 g de riz dans une grande casserole d'eau bouillante salée, et servir avec le sauté.`,
  ),
  recipe(
    'Lentilles à la saucisse de Morteau',
    '🫘 plat viande 50 facile 1 casserole 4',
    'Lentilles 300, Saucisse de Morteau 1, Carotte 2, Oignon 1, Lardons 100, Laurier, Thym, Moutarde',
    `Éplucher l'oignon et l'émincer. Éplucher les 2 carottes et les couper en rondelles d'1 cm.
     Dans une cocotte à feu moyen, faire revenir l'oignon et les 100 g de lardons 5 minutes.
     Rincer les 300 g de lentilles et les ajouter avec les carottes, une feuille de laurier et du thym.
     Piquer la saucisse de Morteau à la fourchette et la poser sur les lentilles. Couvrir d'eau froide (2 cm au-dessus). Ne pas saler.
     Cuire 40 minutes à feu doux, à couvert : les lentilles doivent être tendres et avoir absorbé presque toute l'eau.
     Sortir la saucisse et la couper en tranches épaisses. Goûter les lentilles et saler si besoin.
     Servir la saucisse sur les lentilles, avec de la moutarde.`,
  ),
  recipe(
    'Poulet au vinaigre',
    '🍷 plat volaille 50 moyen 1 casserole 4',
    'Cuisse de poulet 4, Échalote 3, Vinaigre de vin 100, Vin blanc 100, Concentré de tomate 20, Crème fraîche 50, Pomme de terre 800, Beurre 20, Sel, Poivre',
    `Saler et poivrer les 4 cuisses de poulet.
     Faire fondre 20 g de beurre dans une cocotte à feu moyen-vif et dorer les cuisses 5 minutes par face.
     Éplucher les 3 échalotes et les émincer. Les ajouter et cuire 2 minutes.
     Verser les 100 ml de vinaigre de vin et laisser réduire 3 minutes à feu vif en grattant le fond : l'acidité s'adoucit.
     Ajouter 100 ml de vin blanc et 20 g de concentré de tomate, couvrir et cuire 30 minutes à feu doux.
     Pendant ce temps, éplucher les 800 g de pommes de terre, les couper en deux et les cuire 20 minutes à la vapeur ou dans une casserole d'eau salée.
     Sortir les cuisses, ajouter 50 g de crème fraîche à la sauce et laisser épaissir 2 minutes.
     Servir le poulet nappé de sauce, avec les pommes de terre.`,
  ),
  recipe(
    'Chou farci',
    '🥬 plat viande 120 difficile 1 casserole 4',
    'Chou vert 1, Échine de porc 400, Oignon 1, Œuf 1, Riz 60, Carotte 2, Bouillon cube 1, Tomates concassées 1, Persil 1, Sel, Poivre',
    `Retirer les grandes feuilles extérieures du chou (une dizaine) en les détachant délicatement à la base.
     Les plonger 5 minutes dans une grande casserole d'eau bouillante salée, puis les refroidir dans de l'eau froide et les égoutter sur un torchon. Couper au couteau la grosse nervure dure du bas de chaque feuille.
     Hacher les 400 g d'échine au mixeur. Éplucher l'oignon et le hacher. Hacher le persil.
     Mélanger la viande avec l'oignon, le persil, l'œuf, 60 g de riz cru, du sel et du poivre.
     Déposer une boule de farce au centre de chaque feuille, replier le bas, les côtés, puis rouler en paquet bien serré.
     Éplucher les 2 carottes et les couper en rondelles. Les étaler au fond d'une cocotte avec la boîte de tomates concassées, et y serrer les paupiettes de chou, jointure en dessous.
     Verser de l'eau chaude avec le cube de bouillon jusqu'à mi-hauteur.
     Couvrir et cuire 1 h 30 à feu doux : la farce doit être cuite et le riz tendre. Servir avec la sauce.`,
  ),
  recipe(
    'Cassoulet express',
    '🫘 plat viande 60 facile 2 casserole,four 4',
    'Haricots blancs 3, Saucisse 4, Lardons 150, Cuisse de poulet 2, Tomates concassées 1, Oignon 1, Ail 2, Thym, Chapelure 30',
    `Couper les 2 cuisses de poulet en deux à l'articulation. Éplucher l'oignon et les 2 gousses d'ail et les hacher.
     Dans une cocotte à feu moyen-vif, dorer les 4 saucisses piquées, les 150 g de lardons et les cuisses 8 minutes en les retournant.
     Ajouter l'oignon et l'ail et cuire 3 minutes.
     Ajouter la boîte de tomates concassées, les 3 boîtes de haricots blancs égouttées et rincées, du thym et 20 cl d'eau.
     Mijoter 25 minutes à feu doux, à couvert : le poulet doit être cuit.
     Préchauffer le four à 200 °C.
     Transvaser dans un plat à four, couvrir de 30 g de chapelure et gratiner 20 minutes : une croûte dorée doit se former.`,
  ),
  recipe(
    'Cuisses de poulet à la moutarde & tagliatelles',
    '🍗 plat volaille 50 facile 1 casserole 4',
    'Cuisse de poulet 4, Moutarde 60, Échalote 2, Vin blanc 150, Crème fraîche 100, Thym, Tagliatelles 300, Sel, Poivre',
    `Saler et poivrer les 4 cuisses, puis les badigeonner de la moitié des 60 g de moutarde.
     Dans une cocotte à feu moyen-vif avec un filet d'huile, les dorer 5 minutes par face.
     Éplucher les 2 échalotes et les émincer. Les ajouter et cuire 2 minutes.
     Verser 150 ml de vin blanc en grattant le fond, ajouter du thym, couvrir et cuire 35 minutes à feu doux.
     Pendant les 15 dernières minutes, cuire les 300 g de tagliatelles dans une grande casserole d'eau bouillante salée, puis les égoutter.
     Sortir les cuisses, ajouter 100 g de crème fraîche et le reste de la moutarde à la sauce, et laisser épaissir 2 minutes.
     Servir les cuisses nappées de sauce, avec les tagliatelles.`,
  ),
  recipe(
    'Petit salé aux lentilles',
    '🫘 plat viande 90 facile 1 casserole 4',
    'Échine de porc 600, Lardons fumés 150, Lentilles 300, Carotte 3, Oignon 1, Laurier, Clou de girofle, Thym, Poivre',
    `Mettre les 600 g d'échine et les 150 g de lardons dans une cocotte et les couvrir d'eau froide.
     Porter à ébullition et retirer l'écume grise pendant 5 minutes.
     Éplucher l'oignon et le piquer d'un clou de girofle. Éplucher les 3 carottes et les couper en tronçons de 3 cm.
     Ajouter l'oignon, les carottes, une feuille de laurier et du thym. Cuire 45 minutes à petits frémissements, à couvert.
     Rincer les 300 g de lentilles et les ajouter. Poursuivre 30 minutes : les lentilles doivent être tendres. Ajouter de l'eau si elles boivent tout.
     Retirer l'oignon, le thym et le laurier. Goûter avant de saler : le lard l'est déjà.
     Couper la viande en tranches, poivrer et servir sur les lentilles.`,
  ),
]
