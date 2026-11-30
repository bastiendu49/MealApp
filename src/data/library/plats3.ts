import { recipe } from './dsl'

/** Lot 3 : volailles et viandes, du quotidien au tour du monde. */
export const PLATS_3 = [
  // ---------------------------------------------------------------- volaille
  recipe(
    'Poulet rôti au paprika fumé & patates douces',
    '🍗 plat volaille 45 facile 1 four,airfryer 2',
    'Cuisse de poulet 2, Patate douce 2, Paprika, Ail 2, Citron 0.5, Huile d\'olive, Sel',
    `Préchauffer le four à 210 °C (ou l'airfryer à 190 °C).
     Laver les 2 patates douces et les couper en quartiers de 2 cm d'épaisseur, sans les éplucher.
     Les enrober d'1 c. à s. d'huile d'olive, 1 c. à c. de paprika et du sel, et les étaler dans un plat.
     Éplucher les 2 gousses d'ail et les écraser au presse-ail. Les mélanger avec 1 c. à c. de paprika, 1 c. à s. d'huile et du sel.
     Frotter les 2 cuisses de poulet avec ce mélange, en le glissant aussi sous la peau, et les poser sur les patates douces, peau vers le haut.
     Cuire 35 minutes au four (25 minutes à l'airfryer) : la peau doit être croustillante et le jus clair quand on pique près de l'os.
     Arroser du jus du demi-citron avant de servir.`,
  ),
  recipe(
    'Poulet crème-moutarde aux herbes & tagliatelles',
    '🌿 plat volaille 30 facile 2 poele,casserole 2',
    'Blanc de poulet 2, Crème fraîche 150, Moutarde, Échalote 1, Vin blanc 50, Herbes de Provence, Tagliatelles 200, Beurre 15, Sel, Poivre',
    `Cuire les 200 g de tagliatelles dans une grande casserole d'eau bouillante salée, puis les égoutter.
     Pendant ce temps, couper les 2 blancs de poulet en morceaux de 3 cm. Éplucher l'échalote et la ciseler finement.
     Faire fondre 15 g de beurre dans une poêle à feu moyen-vif et dorer le poulet 5 minutes. Ajouter l'échalote et cuire 2 minutes.
     Verser 50 ml de vin blanc et laisser bouillonner 1 minute en grattant le fond.
     Ajouter 150 g de crème fraîche, 1 c. à s. de moutarde et 1 c. à c. d'herbes de Provence. Saler, poivrer.
     Laisser napper 5 minutes à feu doux : la sauce doit épaissir et le poulet être cuit à cœur.
     Servir sur les tagliatelles.`,
  ),
  recipe(
    'Poulet au citron & aux olives à la poêle',
    '🫒 plat volaille 30 facile 2 poele 2',
    'Cuisse de poulet 2, Citron 1, Olives vertes 60, Ail 2, Thym, Vin blanc 80, Semoule 120, Huile d\'olive, Sel, Poivre',
    `Saler et poivrer les 2 cuisses de poulet.
     Chauffer 1 c. à s. d'huile d'olive dans une sauteuse à feu moyen et dorer les cuisses côté peau 8 minutes sans les bouger : la peau doit être bien croustillante. Les retourner.
     Éplucher les 2 gousses d'ail et les écraser du plat de la lame. Laver le citron et le couper en 8 quartiers.
     Ajouter l'ail, quelques branches de thym, le citron, les 60 g d'olives vertes et 80 ml de vin blanc.
     Couvrir et cuire 18 minutes à feu doux : le jus doit être clair quand on pique près de l'os.
     Pendant ce temps, verser les 120 g de semoule dans un saladier avec un filet d'huile et du sel, couvrir de 120 ml d'eau bouillante, couvrir 5 minutes et égrener.
     Servir le poulet arrosé de son jus, avec les citrons, les olives et la semoule.`,
  ),
  recipe(
    'Poulet coco-citronnelle façon thaï',
    '🥥 plat volaille 25 facile 2 poele,casserole 2',
    'Blanc de poulet 2, Lait de coco 300, Gingembre frais 15, Citron vert 2, Nuoc-mâm, Champignon de Paris 150, Coriandre 1, Riz 150',
    `Cuire 150 g de riz dans une grande casserole d'eau bouillante salée, puis l'égoutter.
     Pendant ce temps, couper les 15 g de gingembre en fines rondelles sans l'éplucher. Râper le zeste d'un citron vert.
     Dans une sauteuse, porter les 300 ml de lait de coco à frémissement avec le gingembre et le zeste, et laisser infuser 5 minutes.
     Couper les 2 blancs de poulet en fines lamelles de 5 mm. Nettoyer les 150 g de champignons et les émincer.
     Ajouter le poulet et les champignons et cuire 10 minutes à petits frémissements : le poulet doit être cuit.
     Assaisonner de 1 c. à s. de nuoc-mâm et du jus des 2 citrons verts. Goûter : le bouillon doit être à la fois doux, salé et acidulé.
     Parsemer de coriandre et servir avec le riz.`,
  ),
  recipe(
    'Poulet général Tao',
    '🥡 plat volaille 30 moyen 2 poele,casserole 2',
    'Blanc de poulet 2, Maïzena 30, Sauce soja 30, Sucre roux 20, Vinaigre de cidre, Ail 2, Gingembre frais 10, Piment, Riz 150, Brocoli 1, Graines de sésame 10, Huile de tournesol',
    `Cuire 150 g de riz dans une grande casserole d'eau bouillante salée, en ajoutant le brocoli en petits bouquets 6 minutes avant la fin. Égoutter.
     Couper les 2 blancs de poulet en cubes de 2,5 cm et les rouler dans 30 g de maïzena.
     Chauffer un fond d'huile (5 mm) dans une poêle à feu moyen-vif et faire frire le poulet 6 minutes en le retournant : il doit être doré et croustillant. L'égoutter sur du papier absorbant et vider l'huile de la poêle.
     Éplucher les 2 gousses d'ail et gratter la peau des 10 g de gingembre, puis les hacher finement.
     Dans la poêle, chauffer l'ail, le gingembre et une pincée de piment 30 secondes, puis ajouter 30 g de sauce soja, 20 g de sucre roux, 1 c. à s. de vinaigre de cidre et 5 cl d'eau.
     Laisser bouillonner 2 minutes : la sauce doit devenir sirupeuse.
     Remettre le poulet et le rouler dans la sauce 1 minute pour le laquer.
     Servir sur le riz avec le brocoli, parsemé de 10 g de graines de sésame.`,
  ),
  recipe(
    'Poulet aux cacahuètes & légumes croquants',
    '🥜 plat volaille 25 facile 1 poele,casserole 2',
    'Blanc de poulet 2, Cacahuètes 50, Poivron 1, Oignon nouveau 1, Courgette 1, Sauce soja 30, Miel 10, Ail 1, Riz 150, Huile de tournesol',
    `Cuire 150 g de riz dans une grande casserole d'eau bouillante salée, puis l'égoutter.
     Couper les 2 blancs de poulet en dés de 2 cm.
     Épépiner le poivron et le couper en carrés de 2 cm. Couper la courgette en demi-rondelles d'1 cm. Éplucher la gousse d'ail et la hacher. Émincer l'oignon nouveau.
     Chauffer 1 c. à s. d'huile dans une grande poêle à feu vif et saisir le poulet 5 minutes : il doit être doré. Le réserver.
     Dans la même poêle, faire sauter le poivron et la courgette 4 minutes à feu vif avec l'ail : ils doivent rester croquants.
     Mélanger 30 g de sauce soja et 10 g de miel.
     Remettre le poulet, ajouter la sauce et les 50 g de cacahuètes, et mélanger 1 minute.
     Ajouter l'oignon nouveau et servir sur le riz.`,
  ),
  recipe(
    'Poulet tandoori à l\'airfryer & riz pilaf',
    '🍛 plat volaille 40 facile 1 airfryer,casserole 2',
    'Cuisse de poulet 3, Yaourt nature 1, Épices tandoori 15, Citron 0.5, Riz 150, Oignon 0.5, Bouillon cube 1, Beurre 10, Coriandre 1, Sel',
    `Entailler les 3 cuisses de poulet en 2 ou 3 endroits jusqu'à l'os pour que la marinade pénètre.
     Mélanger le yaourt avec 15 g d'épices tandoori, le jus du demi-citron et du sel. Y enrober les cuisses et laisser mariner au moins 20 minutes (idéalement plusieurs heures au frais).
     Riz pilaf : éplucher le demi-oignon et le hacher. Le faire revenir 3 minutes dans 10 g de beurre dans une casserole.
     Ajouter les 150 g de riz et remuer 1 minute jusqu'à ce qu'il devienne translucide.
     Verser 30 cl d'eau chaude avec le cube de bouillon, couvrir et cuire 15 minutes à feu doux sans remuer. Laisser reposer 5 minutes.
     Cuire le poulet 22 minutes à 200 °C à l'airfryer en le retournant à mi-cuisson : il doit être bien coloré et légèrement grillé.
     Servir sur le riz, parsemé de coriandre ciselée.`,
  ),
  recipe(
    'Poulet farci à la mozzarella & tomates séchées',
    '🍅 plat volaille 35 facile 2 four,airfryer,casserole 2',
    'Blanc de poulet 2, Mozzarella 1, Tomates séchées 40, Basilic 1, Jambon cru 2, Haricot vert 250, Huile d\'olive, Sel, Poivre',
    `Préchauffer le four à 200 °C (ou l'airfryer à 190 °C).
     Égoutter la mozzarella et la couper en tranches. Couper les 40 g de tomates séchées en lanières.
     Ouvrir les 2 blancs de poulet en portefeuille : les entailler sur toute la longueur par le côté épais, sans aller jusqu'au bout.
     Garnir chaque poche de mozzarella, de tomates séchées et de feuilles de basilic. Refermer, poivrer.
     Enrouler chaque blanc de poulet dans une tranche de jambon cru : elle maintient la farce et apporte le sel.
     Cuire 25 minutes au four (18 minutes à l'airfryer) : le jambon doit être croustillant et le jus clair.
     Pendant ce temps, équeuter les 250 g de haricots verts et les cuire 8 minutes dans une casserole d'eau bouillante salée. Les égoutter et les arroser d'un filet d'huile d'olive.
     Couper chaque blanc de poulet en deux en biais et servir avec les haricots.`,
  ),
  recipe(
    'Fricassée de poulet aux champignons & riz',
    '🍄 plat volaille 45 facile 1 casserole 4',
    'Cuisse de poulet 4, Champignon de Paris 300, Oignon 1, Vin blanc 150, Crème fraîche 150, Thym, Riz 300, Beurre 20, Sel, Poivre',
    `Éplucher l'oignon et l'émincer.
     Faire fondre 20 g de beurre dans une cocotte à feu moyen-vif et dorer les 4 cuisses de poulet 5 minutes par face. Ajouter l'oignon et cuire 3 minutes.
     Verser 150 ml de vin blanc en grattant le fond. Ajouter du thym, du sel et du poivre.
     Couvrir et cuire 25 minutes à feu doux.
     Pendant ce temps, nettoyer les 300 g de champignons et les couper en quatre.
     Cuire 300 g de riz dans une grande casserole d'eau bouillante salée et l'égoutter.
     Ajouter les champignons dans la cocotte et cuire 10 minutes à couvert, puis ajouter 150 g de crème fraîche et laisser épaissir 3 minutes à découvert.
     Servir avec le riz.`,
  ),
  recipe(
    'Dinde au curry & aux pommes',
    '🍏 plat volaille 30 facile 1 poele,casserole 2',
    'Escalope de dinde 2, Pomme 1, Oignon 1, Curry, Crème liquide 150, Riz 150, Huile de tournesol, Sel',
    `Cuire 150 g de riz dans une grande casserole d'eau bouillante salée, puis l'égoutter.
     Couper les 2 escalopes de dinde en lanières d'1 cm.
     Éplucher l'oignon et l'émincer. Éplucher la pomme, retirer le cœur et la couper en dés d'1 cm.
     Chauffer 1 c. à s. d'huile dans une poêle à feu moyen-vif et dorer la dinde 4 minutes. La réserver.
     Dans la même poêle, faire fondre l'oignon et la pomme 5 minutes à feu moyen avec 2 c. à c. de curry : la pomme doit s'attendrir sans se défaire.
     Ajouter 150 ml de crème liquide et la dinde, saler et laisser napper 3 minutes.
     Servir avec le riz.`,
  ),
  recipe(
    'Escalopes milanaises & spaghetti tomate',
    '🍝 plat volaille 35 facile 1 poele,casserole 2',
    'Escalope de dinde 2, Œuf 1, Chapelure 60, Parmesan 30, Spaghetti 180, Coulis de tomate 250, Citron 0.5, Huile d\'olive, Sel',
    `Cuire les 180 g de spaghetti dans une grande casserole d'eau bouillante salée, puis les égoutter.
     Pendant ce temps, chauffer 250 g de coulis de tomate dans une petite casserole avec une pincée de sel et un filet d'huile d'olive, 5 minutes à feu doux.
     Poser les 2 escalopes entre deux feuilles de papier cuisson et les aplatir à 5 mm. Les saler.
     Battre l'œuf dans une assiette creuse. Dans une autre, mélanger 60 g de chapelure et 30 g de parmesan râpé.
     Passer chaque escalope dans l'œuf, puis dans la chapelure au parmesan en appuyant des deux côtés.
     Chauffer un fond d'huile d'olive dans une poêle à feu moyen et dorer les escalopes 3 minutes par face : la panure doit être dorée et croustillante.
     Les égoutter sur du papier absorbant.
     Servir avec les spaghetti mélangés à la sauce tomate et un quartier de citron à presser sur l'escalope.`,
  ),
  recipe(
    'Brochettes de dinde marinées au yaourt',
    '🍢 plat volaille 30 facile 1 airfryer,four,casserole 2',
    'Escalope de dinde 2, Yaourt grec 100, Curry, Citron 0.5, Courgette 1, Oignon rouge 1, Boulgour 120, Huile d\'olive, Sel',
    `Couper les 2 escalopes de dinde en cubes de 3 cm.
     Mélanger 100 g de yaourt grec avec 2 c. à c. de curry, le jus du demi-citron et du sel. Y enrober la dinde et laisser mariner au moins 15 minutes.
     Couper la courgette en rondelles épaisses d'1,5 cm. Éplucher l'oignon rouge, le couper en quartiers et séparer les couches.
     Enfiler sur les piques, en alternant, la dinde, la courgette et l'oignon.
     Cuire 15 minutes à 200 °C à l'airfryer (20 minutes au four à 220 °C), en retournant à mi-cuisson : la dinde doit être dorée.
     Pendant ce temps, cuire 120 g de boulgour dans 240 ml d'eau salée, 10 minutes à feu doux et à couvert, puis laisser gonfler 5 minutes. L'égrener avec un filet d'huile d'olive.
     Servir les brochettes sur le boulgour.`,
  ),
  recipe(
    'Parmentier de poulet effiloché',
    '🥔 plat volaille 50 facile 1 casserole,four 4',
    'Cuisse de poulet 4, Pomme de terre 1000, Oignon 1, Lait 200, Beurre 40, Thym, Chapelure 20, Sel, Poivre',
    `Mettre les 4 cuisses dans une casserole, couvrir d'eau froide, ajouter du thym et du sel, et porter à ébullition.
     Pocher 25 minutes à petits frémissements, puis égoutter en gardant le bouillon. Retirer la peau et effilocher la chair à deux fourchettes.
     Pendant ce temps, éplucher le kilo de pommes de terre, les couper en morceaux et les cuire 20 minutes dans une autre casserole d'eau salée.
     Les égoutter et les écraser au presse-purée avec 40 g de beurre et 200 ml de lait chaud. Saler et poivrer.
     Éplucher l'oignon et l'émincer. Le faire revenir 5 minutes dans la casserole vidée avec un filet d'huile.
     Ajouter le poulet effiloché et 10 cl de bouillon de cuisson, et mélanger 2 minutes : la viande doit être moelleuse. Rectifier le sel.
     Préchauffer le four à 200 °C. Étaler le poulet dans un plat, couvrir de purée en lissant et parsemer de 20 g de chapelure.
     Gratiner 20 minutes : le dessus doit être doré.`,
  ),
  recipe(
    'Wings au miel & sauce soja',
    '🍯 plat volaille 30 facile 1 airfryer,casserole 2',
    'Pilon de poulet 8, Miel 30, Sauce soja 30, Ail 1, Graines de sésame 10, Oignon nouveau 1, Riz 150',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Éponger les 8 pilons : une peau sèche devient plus croustillante.
     Les cuire 20 minutes à 200 °C à l'airfryer en les retournant à mi-cuisson.
     Pendant ce temps, éplucher la gousse d'ail et la râper. Dans une petite casserole, chauffer 30 g de miel, 30 g de sauce soja et l'ail 3 minutes à feu moyen : la sauce doit épaissir légèrement.
     Verser la sauce sur les pilons dans un saladier et bien les enrober.
     Les remettre 4 minutes dans l'airfryer : la sauce caramélise et les laque.
     Parsemer de 10 g de graines de sésame et d'oignon nouveau émincé, et servir avec le riz.`,
  ),
  recipe(
    'Salade de poulet, mangue & avocat',
    '🥭 plat volaille 20 facile 2 poele 2',
    'Blanc de poulet 2, Mangue 1, Avocat 1, Roquette 80, Oignon rouge 0.5, Citron vert 1, Coriandre 1, Huile d\'olive, Sel',
    `Saler les 2 blancs de poulet et les cuire dans une poêle à feu moyen avec un filet d'huile, 6 minutes par face. Les laisser tiédir, puis les trancher en lamelles d'1 cm.
     Éplucher la mangue au couteau et couper la chair en dés d'1,5 cm autour du noyau.
     Ouvrir l'avocat, retirer le noyau et couper la chair en dés.
     Éplucher le demi-oignon rouge et l'émincer très finement.
     Mélanger le jus du citron vert avec 2 c. à s. d'huile d'olive et du sel.
     Disposer les 80 g de roquette dans les assiettes, puis la mangue, l'avocat, l'oignon et le poulet.
     Arroser de sauce et parsemer de coriandre ciselée.`,
  ),
  recipe(
    'Poulet rôti aux légumes racines',
    '🥕 plat volaille 60 facile 1 four 4',
    'Cuisse de poulet 4, Carotte 3, Panais 2, Navet 2, Oignon rouge 2, Romarin, Miel 15, Huile d\'olive, Sel, Poivre',
    `Préchauffer le four à 200 °C.
     Éplucher les 3 carottes, les 2 panais et les 2 navets, et les couper en gros morceaux de 4 cm (les carottes et panais en tronçons, puis en deux dans la longueur).
     Éplucher les 2 oignons rouges et les couper en quartiers.
     Dans un grand plat, enrober les légumes de 2 c. à s. d'huile d'olive, de romarin, de sel et de poivre.
     Saler et poivrer les 4 cuisses de poulet, les poser sur les légumes, peau vers le haut, et les badigeonner de 15 g de miel.
     Cuire 50 minutes en arrosant les cuisses de leur jus à mi-cuisson : la peau doit être dorée et les légumes tendres et caramélisés.
     Vérifier que le jus est clair en piquant près de l'os, puis servir.`,
  ),
  recipe(
    'Pot-au-feu de poulet',
    '🍲 plat volaille 75 facile 1 casserole 4',
    'Cuisse de poulet 4, Carotte 4, Poireau 2, Navet 2, Pomme de terre 600, Oignon 1, Bouillon cube 1, Laurier, Thym, Moutarde',
    `Mettre les 4 cuisses dans une grande cocotte et les couvrir de 2 litres d'eau froide.
     Ajouter le cube de bouillon, l'oignon épluché et coupé en deux, une feuille de laurier et du thym.
     Porter à frémissement, retirer l'écume grise qui remonte, puis cuire 30 minutes à petits frémissements.
     Pendant ce temps, éplucher les 4 carottes, les 2 navets et les 600 g de pommes de terre, et les couper en tronçons de 5 cm. Couper la racine et le vert foncé des 2 poireaux, les rincer et les couper en tronçons.
     Ajouter tous les légumes et cuire 35 minutes : ils doivent être tendres.
     Servir le bouillon bien chaud en entrée, puis le poulet et les légumes avec de la moutarde.`,
  ),
  recipe(
    'Poulet au beurre de cacahuète & patate douce',
    '🥜 plat volaille 35 facile 1 casserole 2',
    'Blanc de poulet 2, Beurre de cacahuète 50, Patate douce 1, Tomates concassées 1, Oignon 1, Gingembre frais 10, Épinard frais 80, Riz 150, Huile de tournesol, Sel',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Éplucher l'oignon et le hacher. Gratter la peau des 10 g de gingembre et le râper. Couper les 2 blancs de poulet en dés de 2 cm.
     Éplucher la patate douce et la couper en cubes d'1,5 cm.
     Chauffer 1 c. à s. d'huile dans une cocotte à feu moyen et faire revenir l'oignon et le gingembre 4 minutes, puis le poulet 4 minutes.
     Délayer 50 g de beurre de cacahuète dans 20 cl d'eau chaude.
     Ajouter la patate douce, la boîte de tomates concassées et le beurre de cacahuète délayé. Saler.
     Cuire 20 minutes à feu doux en remuant de temps en temps : la patate douce doit être tendre et la sauce onctueuse.
     Ajouter les 80 g d'épinards la dernière minute et servir avec le riz.`,
  ),
  recipe(
    'Chili de dinde aux haricots blancs',
    '🌶️ plat volaille 40 facile 1 casserole 4',
    'Escalope de dinde 3, Haricots blancs 2, Oignon 1, Poivron 1, Ail 2, Cumin, Bouillon cube 1, Maïs en boîte 1, Crème fraîche 80, Citron vert 1, Coriandre 1, Huile d\'olive, Sel',
    `Éplucher l'oignon et le hacher. Épépiner le poivron et le couper en dés d'1 cm. Éplucher les 2 gousses d'ail et les hacher.
     Couper les 3 escalopes de dinde en dés de 2 cm.
     Chauffer 2 c. à s. d'huile d'olive dans une cocotte à feu moyen et faire revenir l'oignon, le poivron et l'ail 5 minutes.
     Ajouter la dinde et 2 c. à c. de cumin et cuire 4 minutes en remuant.
     Ajouter les 2 boîtes de haricots blancs égouttées et rincées, la boîte de maïs égouttée et 40 cl d'eau chaude avec le cube de bouillon.
     Cuire 25 minutes à feu doux. Écraser une partie des haricots contre la paroi avec une cuillère pour épaissir la sauce.
     Hors du feu, ajouter 80 g de crème fraîche et le jus du citron vert. Saler et servir parsemé de coriandre.`,
  ),
  recipe(
    'Croque poulet-curry au four',
    '🥪 plat volaille 20 facile 1 poele,four,airfryer 2',
    'Pain de mie 4, Blanc de poulet 1, Curry, Fromage frais 60, Cheddar 60, Salade verte 0.5, Huile d\'olive, Sel',
    `Saler le blanc de poulet et le cuire dans une poêle à feu moyen avec un filet d'huile, 6 minutes par face.
     Le laisser tiédir, puis l'émincer très finement au couteau.
     Préchauffer le four à 200 °C (ou l'airfryer).
     Mélanger le poulet avec les 60 g de fromage frais, 1 c. à c. de curry et du sel.
     Étaler la farce sur 2 tranches de pain de mie, couvrir de la moitié des 60 g de cheddar râpé, et refermer avec les 2 autres tranches.
     Parsemer le dessus du reste de cheddar.
     Cuire 10 minutes au four (7 minutes à l'airfryer) : le pain doit être doré et le fromage fondu.
     Servir avec la demi-salade assaisonnée d'huile d'olive et de sel.`,
  ),

  // ---------------------------------------------------------------- bœuf
  recipe(
    'Bœuf aux carottes',
    '🥕 plat viande 150 facile 2 casserole 4',
    'Bœuf à braiser 800, Carotte 6, Oignon 2, Vin blanc 200, Bouillon cube 1, Thym, Laurier, Huile de tournesol, Sel, Poivre',
    `Couper les 800 g de bœuf en cubes de 4 cm et les éponger.
     Chauffer 2 c. à s. d'huile dans une cocotte à feu vif et dorer la viande en 3 fois, 4 minutes par fournée. La réserver.
     Éplucher les 2 oignons et les émincer. Les faire revenir 5 minutes à feu moyen dans la cocotte.
     Remettre la viande, verser 200 ml de vin blanc en grattant le fond, puis ajouter de l'eau chaude à hauteur avec le cube de bouillon, du thym et une feuille de laurier. Saler et poivrer.
     Couvrir et mijoter 1 h 30 à feu doux.
     Éplucher les 6 carottes et les couper en rondelles d'1 cm.
     Les ajouter et poursuivre 45 minutes : la viande doit être fondante et les carottes confites.
     Retirer le thym et le laurier avant de servir.`,
  ),
  recipe(
    'Daube provençale',
    '🍷 plat viande 180 moyen 2 casserole 4',
    'Bœuf à braiser 800, Vin rouge 500, Carotte 2, Oignon 2, Ail 3, Tomates concassées 1, Olives noires 60, Orange 1, Herbes de Provence, Huile d\'olive, Sel',
    `La veille si possible : couper les 800 g de bœuf en cubes de 5 cm. Éplucher les 3 gousses d'ail et les écraser. Prélever le zeste de l'orange en larges rubans à l'économe.
     Mettre la viande dans un saladier avec les 500 ml de vin rouge, l'ail, le zeste et 1 c. à s. d'herbes de Provence. Couvrir et laisser mariner au frais (au moins 2 heures, idéalement une nuit).
     Égoutter la viande en gardant la marinade, et l'éponger.
     Chauffer 2 c. à s. d'huile d'olive dans une cocotte à feu vif et dorer la viande en 3 fois. La réserver.
     Éplucher les 2 oignons et les 2 carottes, émincer les oignons et couper les carottes en rondelles. Les faire revenir 5 minutes dans la cocotte.
     Remettre la viande, verser la marinade et la boîte de tomates concassées, saler.
     Couvrir et mijoter 2 h 30 à feu très doux : la viande doit se défaire à la fourchette.
     Ajouter les 60 g d'olives noires 15 minutes avant la fin.`,
  ),
  recipe(
    'Bavette à l\'échalote & pommes sautées',
    '🥩 plat viande 30 facile 2 poele 2',
    'Steak de bœuf 2, Échalote 3, Vinaigre de vin, Beurre 30, Pomme de terre 500, Persil 1, Huile de tournesol, Sel, Poivre',
    `Éplucher les 500 g de pommes de terre et les couper en rondelles de 5 mm. Les rincer et les sécher.
     Chauffer 2 c. à s. d'huile dans une grande poêle à feu moyen, ajouter les pommes de terre salées, couvrir et cuire 20 minutes en les retournant toutes les 4 minutes : elles doivent être dorées et tendres. Les garder au chaud.
     Éplucher les 3 échalotes et les ciseler finement. Hacher le persil.
     Chauffer une autre poêle à feu très vif avec un filet d'huile et saisir les 2 steaks 2 à 3 minutes par face. Les réserver sur une assiette.
     Dans la même poêle, à feu moyen, faire fondre les échalotes dans 30 g de beurre 3 minutes : elles doivent être tendres.
     Ajouter 1 c. à s. de vinaigre de vin et gratter le fond 30 secondes.
     Napper la viande de sauce à l'échalote. Parsemer les pommes de terre de persil et servir.`,
  ),
  recipe(
    'Bœuf mijoté à la bière brune & purée',
    '🍺 plat viande 150 moyen 2 casserole 4',
    'Bœuf à braiser 800, Bière 400, Oignon 3, Carotte 2, Farine 20, Thym, Pomme de terre 800, Lait 150, Beurre 40, Sel, Poivre',
    `Couper les 800 g de bœuf en cubes de 4 cm et les rouler dans 20 g de farine.
     Chauffer un filet d'huile dans une cocotte à feu vif et dorer la viande en 3 fois. La réserver.
     Éplucher les 3 oignons et les émincer. Éplucher les 2 carottes et les couper en rondelles. Les faire revenir 5 minutes dans la cocotte.
     Remettre la viande, verser les 400 ml de bière, ajouter du thym, du sel et du poivre.
     Couvrir et mijoter 2 heures à feu doux, en remuant toutes les 30 minutes : la sauce doit être épaisse et la viande fondante.
     Trente minutes avant la fin, éplucher les 800 g de pommes de terre, les couper en morceaux et les cuire 20 minutes dans une casserole d'eau salée.
     Les égoutter et les écraser avec 40 g de beurre et 150 ml de lait chaud. Saler.
     Servir le bœuf et sa sauce sur la purée.`,
  ),
  recipe(
    'Hamburger au bleu & oignons caramélisés',
    '🍔 plat viande 30 moyen 2 poele 2',
    'Steak haché 300, Pain à burger 2, Roquefort 60, Oignon 2, Roquette 30, Sucre roux 10, Beurre 15, Frites surgelées 300, Sel',
    `Cuire les 300 g de frites au four ou à l'airfryer selon le temps indiqué sur le paquet.
     Éplucher les 2 oignons, les couper en deux et les émincer en fines demi-lunes.
     Faire fondre 15 g de beurre dans une poêle à feu doux et y cuire les oignons avec 10 g de sucre roux 15 minutes en remuant : ils doivent être fondants et caramélisés. Les réserver.
     Former 2 steaks d'1,5 cm d'épaisseur avec les 300 g de viande. Les saler.
     Dans la même poêle à feu vif, cuire les steaks 3 minutes, les retourner, poser 30 g de roquefort émietté sur chacun et couvrir 2 minutes : il doit fondre.
     Toaster les pains 30 secondes dans la poêle.
     Monter les burgers : roquette, steak au bleu, oignons caramélisés. Servir avec les frites.`,
  ),
  recipe(
    'Bœuf thaï au basilic',
    '🌿 plat viande 20 facile 2 poele,casserole 2',
    'Steak haché 300, Ail 2, Piment, Sauce soja 20, Nuoc-mâm, Sucre, Basilic 1, Haricot vert 150, Riz 150, Œuf 2, Huile de tournesol',
    `Cuire 150 g de riz dans une grande casserole d'eau bouillante salée, puis l'égoutter.
     Éplucher les 2 gousses d'ail et les hacher. Équeuter les 150 g de haricots verts et les couper en tronçons de 2 cm.
     Chauffer 1 c. à s. d'huile dans une grande poêle à feu vif et faire sauter l'ail et une pincée de piment 30 secondes.
     Ajouter les 300 g de viande hachée et les haricots, et cuire 6 minutes en émiettant la viande : elle doit être dorée et les haricots encore croquants.
     Assaisonner avec 20 g de sauce soja, 1 c. à s. de nuoc-mâm et une pincée de sucre. Mélanger 1 minute.
     Hors du feu, ajouter les feuilles de basilic, qui flétrissent dans la chaleur.
     Dans une autre poêle, cuire les 2 œufs au plat dans un fond d'huile chaude 2 à 3 minutes : les bords doivent être croustillants et le jaune coulant.
     Servir le bœuf sur le riz, avec un œuf au plat par-dessus.`,
  ),
  recipe(
    'Bœuf aux poivrons à la chinoise',
    '🫑 plat viande 25 facile 2 poele,casserole 2',
    'Bœuf émincé 300, Poivron 2, Oignon 1, Sauce soja 30, Maïzena 5, Ail 1, Gingembre frais 10, Riz 150, Huile de tournesol',
    `Cuire 150 g de riz dans une grande casserole d'eau bouillante salée, puis l'égoutter.
     Mélanger les 300 g de bœuf émincé avec 5 g de maïzena et 1 c. à s. de sauce soja.
     Épépiner les 2 poivrons et les couper en lanières d'1 cm. Éplucher l'oignon et le couper en morceaux de 2 cm. Éplucher la gousse d'ail et la hacher. Gratter la peau des 10 g de gingembre et le couper en fins bâtonnets.
     Chauffer 1 c. à s. d'huile dans une grande poêle à feu très vif et saisir le bœuf 2 minutes en une seule couche : il doit être doré et encore rosé. Le réserver.
     Ajouter un filet d'huile et faire sauter les poivrons, l'oignon, l'ail et le gingembre 4 minutes : les légumes doivent rester croquants.
     Remettre le bœuf avec le reste des 30 g de sauce soja et mélanger 30 secondes.
     Servir sur le riz.`,
  ),
  recipe(
    'Cannellonis à la viande',
    '🍝 plat viande 70 moyen 2 poele,casserole,four 4',
    'Feuilles de lasagne 250, Steak haché 400, Oignon 1, Coulis de tomate 500, Ricotta 150, Mozzarella 1, Parmesan 30, Ail 1, Herbes de Provence, Huile d\'olive, Sel',
    `Éplucher l'oignon et la gousse d'ail et les hacher finement.
     Dans une poêle à feu moyen avec un filet d'huile d'olive, faire revenir l'oignon et l'ail 3 minutes, puis les 400 g de viande hachée 5 minutes en l'émiettant.
     Ajouter 1 c. à c. d'herbes de Provence, 4 c. à s. de coulis et du sel. Laisser tiédir, puis incorporer les 150 g de ricotta.
     Préchauffer le four à 180 °C.
     Plonger les feuilles de lasagne 2 minutes dans une grande casserole d'eau bouillante salée, 3 ou 4 à la fois, puis les étaler sur un torchon propre.
     Déposer un boudin de farce sur le bord court de chaque feuille et la rouler en tube.
     Étaler un fond de coulis dans un plat, y serrer les cannellonis jointure en dessous, et napper du reste des 500 g de coulis.
     Couvrir de la mozzarella en tranches et de 30 g de parmesan râpé, et cuire 35 minutes : le dessus doit être doré et la sauce bouillonner.`,
  ),
  recipe(
    'Parmentier de bœuf effiloché',
    '🥔 plat viande 180 moyen 2 casserole,four 4',
    'Bœuf à braiser 700, Oignon 2, Carotte 2, Vin rouge 200, Thym, Pomme de terre 1000, Lait 200, Beurre 50, Comté 60, Sel, Poivre',
    `Couper les 700 g de bœuf en gros morceaux de 6 cm. Éplucher les 2 oignons et les 2 carottes, émincer les oignons et couper les carottes en rondelles.
     Dans une cocotte, dorer la viande 5 minutes à feu vif avec un filet d'huile, puis ajouter oignons et carottes 3 minutes.
     Verser 200 ml de vin rouge, ajouter du thym, de l'eau à hauteur, du sel et du poivre.
     Couvrir et mijoter 2 h 30 à feu doux : la viande doit se défaire toute seule.
     Sortir la viande et l'effilocher à deux fourchettes. Faire réduire le jus 10 minutes à feu vif, à découvert, puis le mélanger à la viande et aux carottes : elle doit être moelleuse, pas noyée.
     Pendant ce temps, éplucher le kilo de pommes de terre, les couper en morceaux et les cuire 20 minutes dans une casserole d'eau salée. Les écraser avec 50 g de beurre et 200 ml de lait chaud.
     Préchauffer le four à 200 °C. Étaler la viande dans un plat, couvrir de purée et parsemer de 60 g de comté râpé.
     Gratiner 20 minutes : le dessus doit être bien doré.`,
  ),
  recipe(
    'Boulettes suédoises & purée',
    '🧆 plat viande 40 moyen 2 poele,casserole 2',
    'Steak haché 300, Oignon 1, Chapelure 30, Œuf 1, Muscade, Crème liquide 150, Bouillon cube 1, Pomme de terre 500, Beurre 30, Confiture 30, Sel, Poivre',
    `Éplucher les 500 g de pommes de terre, les couper en morceaux et les cuire 20 minutes dans une casserole d'eau salée. Les écraser avec 15 g de beurre et un peu d'eau de cuisson ou de lait. Garder au chaud.
     Éplucher l'oignon et le râper finement.
     Mélanger les 300 g de viande hachée avec l'oignon, 30 g de chapelure, l'œuf, un peu de muscade râpée, du sel et du poivre.
     Former des petites boulettes de 2,5 cm entre les paumes mouillées (environ 20).
     Faire fondre le reste du beurre (15 g) dans une poêle à feu moyen et dorer les boulettes 8 minutes en les faisant rouler : elles doivent être colorées et cuites à cœur. Les réserver.
     Dissoudre le cube de bouillon dans 15 cl d'eau chaude. Le verser dans la poêle en grattant le fond, ajouter 150 ml de crème liquide et laisser réduire 4 minutes : la sauce doit napper la cuillère.
     Remettre les boulettes 2 minutes dans la sauce.
     Servir avec la purée et une cuillère de confiture (30 g au total), comme en Suède.`,
  ),
  recipe(
    'Lasagnes express à la poêle',
    '🍝 plat viande 30 facile 2 poele 2',
    'Feuilles de lasagne 120, Steak haché 250, Coulis de tomate 400, Oignon 1, Ricotta 100, Mozzarella 1, Basilic 1, Huile d\'olive, Sel',
    `Éplucher l'oignon et le hacher finement.
     Chauffer 1 c. à s. d'huile d'olive dans une grande poêle à bords hauts à feu moyen et faire revenir l'oignon 3 minutes, puis les 250 g de viande hachée 5 minutes en l'émiettant.
     Ajouter 400 g de coulis de tomate et 20 cl d'eau, saler et porter à frémissement.
     Casser les 120 g de feuilles de lasagne en morceaux de 4 à 5 cm et les enfoncer dans la sauce pour qu'elles soient bien immergées.
     Couvrir et cuire 15 minutes à feu moyen-doux en remuant toutes les 3 minutes : les pâtes doivent être tendres. Ajouter un peu d'eau si la sauce devient trop épaisse.
     Déposer la ricotta (100 g) par cuillerées et la mozzarella en morceaux à la surface.
     Couvrir 3 minutes pour faire fondre le fromage, puis parsemer de basilic.`,
  ),
  recipe(
    'Steak au poivre & frites',
    '🥩 plat viande 30 moyen 3 poele,airfryer 2',
    'Steak de bœuf 2, Poivre, Crème liquide 100, Échalote 1, Beurre 20, Frites surgelées 400, Sel',
    `Cuire les 400 g de frites à l'airfryer ou au four selon le temps indiqué sur le paquet.
     Concasser grossièrement 2 c. à c. de grains de poivre au pilon ou sous le fond d'une casserole.
     Saler les 2 steaks et presser le poivre sur les deux faces pour qu'il adhère.
     Éplucher l'échalote et la ciseler finement.
     Faire fondre 20 g de beurre dans une poêle à feu vif et saisir les steaks 2 à 3 minutes par face selon la cuisson voulue. Les réserver sur une assiette chaude.
     Dans la même poêle, à feu moyen, faire suer l'échalote 1 minute.
     Verser 100 ml de crème liquide en grattant le fond, et laisser réduire 2 minutes : la sauce doit napper la cuillère. Saler.
     Napper les steaks de sauce et servir avec les frites.`,
  ),
  recipe(
    'Hachis de bœuf aux patates douces',
    '🍠 plat viande 50 facile 1 four,casserole 4',
    'Steak haché 400, Patate douce 3, Oignon 1, Carotte 1, Tomates concassées 1, Cumin, Beurre 20, Cheddar 60, Sel, Poivre',
    `Éplucher les 3 patates douces et les couper en morceaux de 3 cm. Les cuire 15 minutes dans une casserole d'eau salée, puis les écraser avec 20 g de beurre et du sel.
     Éplucher l'oignon et la carotte et les hacher en petits dés.
     Dans une poêle (ou la casserole vidée) à feu moyen avec un filet d'huile, faire revenir l'oignon et la carotte 5 minutes.
     Ajouter les 400 g de viande hachée et la faire dorer 5 minutes en l'émiettant.
     Ajouter la boîte de tomates concassées et 1 c. à c. de cumin, saler, poivrer et cuire 10 minutes : la sauce doit être épaisse.
     Préchauffer le four à 200 °C.
     Étaler la viande dans un plat, couvrir de purée de patate douce et parsemer de 60 g de cheddar râpé.
     Gratiner 20 minutes : le cheddar doit être doré.`,
  ),
  recipe(
    'Chili cheese fries',
    '🍟 plat viande 30 facile 1 airfryer,poele 2',
    'Frites surgelées 400, Steak haché 200, Haricots rouges 1, Tomates concassées 0.5, Cumin, Paprika, Cheddar 100, Oignon nouveau 1, Crème fraîche 40',
    `Cuire les 400 g de frites à l'airfryer selon le temps indiqué sur le paquet, en secouant de temps en temps.
     Pendant ce temps, chauffer une poêle à feu vif et faire dorer les 200 g de viande hachée 5 minutes avec 1 c. à c. de cumin, 1 c. à c. de paprika et du sel, en l'émiettant.
     Ajouter les haricots rouges égouttés et rincés et la demi-boîte de tomates concassées.
     Cuire 10 minutes à feu moyen : le chili doit être épais, pas liquide (il détremperait les frites).
     Râper les 100 g de cheddar.
     Dans un plat qui rentre dans l'airfryer (ou sur la plaque du four), étaler les frites, napper de chili et couvrir de cheddar.
     Remettre 3 minutes pour faire fondre le fromage.
     Servir avec 40 g de crème fraîche et l'oignon nouveau émincé.`,
  ),
  recipe(
    'Picadillo cubain & riz',
    '🍚 plat viande 35 facile 1 poele,casserole 2',
    'Steak haché 300, Oignon 1, Poivron 1, Ail 1, Tomates concassées 1, Olives vertes 40, Raisins secs 20, Cumin, Riz 150, Huile d\'olive, Sel',
    `Cuire 150 g de riz dans une grande casserole d'eau bouillante salée, puis l'égoutter.
     Éplucher l'oignon et le hacher. Épépiner le poivron et le couper en petits dés. Éplucher la gousse d'ail et la hacher.
     Chauffer 1 c. à s. d'huile d'olive dans une poêle à feu moyen et faire revenir l'oignon, le poivron et l'ail 5 minutes.
     Ajouter les 300 g de viande hachée et la faire dorer 5 minutes à feu vif en l'émiettant.
     Ajouter la boîte de tomates concassées, 1 c. à c. de cumin, les 40 g d'olives vertes coupées en rondelles et les 20 g de raisins secs. Saler.
     Cuire 15 minutes à feu doux : la sauce doit réduire et le mélange sucré-salé se fondre.
     Servir sur le riz.`,
  ),
  recipe(
    'Empanadas au bœuf',
    '🥟 plat viande 50 moyen 2 poele,casserole,four 4',
    'Pâte brisée 2, Steak haché 300, Oignon 1, Poivron 1, Œuf 2, Olives vertes 40, Cumin, Paprika, Huile d\'olive, Sel',
    `Cuire 1 œuf 10 minutes dans une casserole d'eau bouillante, le refroidir, l'écaler et le hacher.
     Éplucher l'oignon et le hacher. Épépiner le poivron et le couper en petits dés.
     Dans une poêle à feu moyen avec un filet d'huile, faire revenir l'oignon et le poivron 5 minutes, puis les 300 g de viande hachée avec 1 c. à c. de cumin, 1 c. à c. de paprika et du sel, 5 minutes en l'émiettant.
     Hors du feu, ajouter les 40 g d'olives vertes hachées et l'œuf dur. Laisser tiédir : une farce chaude ramollirait la pâte.
     Préchauffer le four à 190 °C.
     Dérouler les 2 pâtes et y découper des disques de 12 cm avec un bol (8 à 10 disques).
     Déposer une cuillerée de farce sur une moitié de chaque disque, replier en chausson et souder le bord en le pinçant ou en appuyant avec une fourchette.
     Les poser sur une plaque, les dorer avec le second œuf battu et cuire 25 minutes : la pâte doit être bien dorée.`,
  ),
  recipe(
    'Kefta tajine aux œufs',
    '🍳 plat viande 40 facile 1 casserole 2',
    'Steak haché 300, Oignon 1, Tomates concassées 1, Œuf 3, Cumin, Paprika, Coriandre 1, Persil 1, Pain pita 2, Huile d\'olive, Sel',
    `Hacher finement le persil et la coriandre séparément.
     Mélanger les 300 g de viande hachée avec 1 c. à c. de cumin, 1 c. à c. de paprika, du sel et la moitié des herbes.
     Former des petites boulettes de 2,5 cm entre les paumes mouillées.
     Éplucher l'oignon et le hacher. Le faire revenir 4 minutes dans une sauteuse avec 2 c. à s. d'huile d'olive, à feu moyen.
     Ajouter la boîte de tomates concassées, saler, puis déposer les boulettes dans la sauce.
     Couvrir et mijoter 20 minutes à feu doux, en retournant les boulettes à mi-cuisson.
     Creuser 3 puits dans la sauce et y casser les œufs. Couvrir et cuire 6 minutes : les blancs doivent être pris et les jaunes coulants.
     Parsemer du reste des herbes et servir dans la sauteuse avec les pitas pour saucer.`,
  ),

  // ---------------------------------------------------------------- porc
  recipe(
    'Rôti de porc au lait & aux herbes',
    '🐖 plat viande 90 moyen 2 casserole 4',
    'Filet mignon de porc 800, Lait 600, Ail 3, Thym, Laurier, Beurre 30, Pomme de terre 800, Sel, Poivre',
    `Saler et poivrer les 800 g de filet mignon.
     Faire fondre 30 g de beurre dans une cocotte à feu moyen-vif et dorer la viande 8 minutes en la tournant sur toutes ses faces.
     Éplucher les 3 gousses d'ail et les écraser du plat de la lame.
     Verser les 600 ml de lait (il doit arriver à mi-hauteur de la viande), ajouter l'ail, du thym et une feuille de laurier.
     Couvrir et cuire 1 heure à feu doux, en retournant la viande toutes les 20 minutes : le lait va cailler en petits grumeaux dorés, c'est normal.
     Éplucher les 800 g de pommes de terre et les couper en morceaux de 4 cm. Les ajouter pour les 30 dernières minutes.
     Sortir la viande et les pommes de terre. Retirer le thym et le laurier, et mixer le jus de cuisson : il devient une sauce lisse et dorée.
     Trancher le rôti et servir nappé de sauce, avec les pommes de terre.`,
  ),
  recipe(
    'Filet mignon en croûte de moutarde & miel',
    '🍯 plat viande 40 moyen 3 poele,four 2',
    'Filet mignon de porc 400, Moutarde 30, Miel 20, Thym, Carotte 3, Huile d\'olive, Sel, Poivre',
    `Préchauffer le four à 200 °C.
     Éplucher les 3 carottes et les couper en bâtonnets de 6 cm sur 1 cm. Les mélanger dans un plat avec 1 c. à s. d'huile d'olive, du sel et du thym.
     Retirer la fine peau blanche du filet mignon et le saler.
     Chauffer un filet d'huile dans une poêle à feu vif et dorer le filet 5 minutes en le tournant sur toutes ses faces.
     Mélanger 30 g de moutarde et 20 g de miel, et en badigeonner généreusement la viande.
     La poser sur les carottes et cuire 25 minutes : elle doit être juste rosée au centre et la croûte caramélisée.
     Laisser reposer 5 minutes sous une feuille d'aluminium, puis trancher en médaillons d'1,5 cm. Poivrer et servir avec les carottes.`,
  ),
  recipe(
    'Sauté de porc au curry & ananas',
    '🍍 plat viande 35 facile 1 poele,casserole 2',
    'Échine de porc 350, Ananas 0.25, Poivron 1, Oignon 1, Curry, Lait de coco 200, Riz 150, Huile de tournesol, Sel',
    `Cuire 150 g de riz dans une grande casserole d'eau bouillante salée, puis l'égoutter.
     Couper les 350 g d'échine en cubes de 2,5 cm.
     Éplucher l'oignon et l'émincer. Épépiner le poivron et le couper en lanières. Couper le quart d'ananas en dés d'1,5 cm.
     Chauffer 1 c. à s. d'huile dans une sauteuse à feu vif et dorer le porc 5 minutes.
     Ajouter l'oignon, le poivron et 2 c. à c. de curry, et cuire 3 minutes à feu moyen.
     Verser 200 ml de lait de coco et ajouter l'ananas. Couvrir et cuire 20 minutes à feu doux : la viande doit être tendre.
     Saler et servir avec le riz.`,
  ),
  recipe(
    'Travers de porc laqués au four',
    '🍖 plat viande 90 facile 2 four 4',
    'Échine de porc 1000, Sauce barbecue 150, Miel 30, Sauce soja 40, Ail 2, Paprika, Pomme de terre 800, Huile d\'olive, Sel',
    `Préchauffer le four à 160 °C.
     Éplucher les 2 gousses d'ail et les râper. Les mélanger avec 150 g de sauce barbecue, 30 g de miel, 40 g de sauce soja et 1 c. à c. de paprika.
     Couper la viande en morceaux de 2 ou 3 côtes, les mettre dans un plat et les enrober de sauce sur toutes les faces (garder quelques cuillères de sauce).
     Couvrir le plat de papier aluminium et cuire 1 heure : la viande devient tendre en douceur.
     Pendant ce temps, laver les 800 g de pommes de terre, les couper en quartiers et les mélanger avec 2 c. à s. d'huile d'olive et du sel sur une plaque.
     Après 1 heure, retirer l'aluminium, monter le four à 200 °C et enfourner les pommes de terre en même temps.
     Cuire encore 20 à 30 minutes en badigeonnant la viande 2 fois avec la sauce réservée : elle doit être laquée et caramélisée, et les pommes de terre dorées.`,
  ),
  recipe(
    'Porc effiloché & coleslaw',
    '🥪 plat viande 240 facile 2 casserole 4',
    'Échine de porc 1000, Sauce barbecue 200, Oignon 1, Paprika, Sucre roux 20, Pain à burger 4, Chou vert 0.25, Carotte 1, Mayonnaise, Vinaigre de cidre, Sel',
    `Mélanger 1 c. à s. de paprika, 20 g de sucre roux et 1 c. à c. de sel, et en frotter toute la surface du kilo d'échine.
     Éplucher l'oignon et l'émincer. Le mettre au fond d'une cocotte avec la viande et 20 cl d'eau.
     Couvrir et cuire 3 h 30 à feu très doux (ou au four à 150 °C), en retournant la viande toutes les heures : elle doit se défaire à la fourchette.
     Pendant la dernière heure, préparer le coleslaw : couper le quart de chou en lanières très fines, râper la carotte, et mélanger avec 3 c. à s. de mayonnaise, 1 c. à s. de vinaigre de cidre et du sel. Réserver au frais.
     Sortir la viande et l'effilocher à deux fourchettes en retirant le gras.
     La remettre dans la cocotte avec 200 g de sauce barbecue et le jus de cuisson réduit, et mélanger 5 minutes à feu doux.
     Toaster les 4 pains et les garnir de porc effiloché et de coleslaw.`,
  ),
  recipe(
    'Côtes de porc aux pommes & au cidre',
    '🍎 plat viande 25 facile 1 poele 2',
    'Côte de porc 2, Pomme 2, Beurre 20, Thym, Cidre 100, Pomme de terre 400, Huile de tournesol, Sel, Poivre',
    `Éplucher les 400 g de pommes de terre et les couper en dés d'1,5 cm. Les dorer 20 minutes à couvert dans une poêle à feu moyen avec 2 c. à s. d'huile, en remuant toutes les 3 minutes. Saler et garder au chaud.
     Entailler la bande de gras des 2 côtes de porc tous les 2 cm. Les saler et poivrer.
     Dans une autre poêle à feu moyen-vif, avec un filet d'huile, saisir les côtes 4 minutes par face. Les réserver.
     Éplucher les 2 pommes, les couper en 8 quartiers et retirer le cœur.
     Dans la même poêle, faire fondre 20 g de beurre et dorer les pommes 4 minutes avec du thym : elles doivent être dorées et encore fermes.
     Verser 100 ml de cidre en grattant le fond et laisser réduire 2 minutes.
     Remettre les côtes 2 minutes dans la sauce pour les réchauffer, et servir avec les pommes de terre.`,
  ),
  recipe(
    'Saucisses au vin blanc & purée',
    '🌭 plat viande 35 facile 1 poele,casserole 2',
    'Saucisse 4, Oignon 2, Vin blanc 150, Moutarde, Pomme de terre 600, Lait 150, Beurre 30, Sel',
    `Éplucher les 600 g de pommes de terre, les couper en morceaux et les cuire 20 minutes dans une casserole d'eau salée.
     Les écraser au presse-purée avec 30 g de beurre et 150 ml de lait chaud. Saler et garder au chaud.
     Pendant ce temps, piquer les 4 saucisses à la fourchette et les dorer 5 minutes dans une poêle à feu moyen, en les retournant.
     Éplucher les 2 oignons et les émincer en fines demi-lunes. Les ajouter et cuire 5 minutes.
     Verser 150 ml de vin blanc, couvrir et cuire 15 minutes à feu doux : les oignons doivent être fondants.
     Ajouter 1 c. à s. de moutarde à la sauce, mélanger et servir les saucisses avec la purée.`,
  ),
  recipe(
    'Toad in the hole (saucisses en pâte)',
    '🌭 plat viande 45 facile 1 four 4',
    'Saucisse 6, Farine 140, Œuf 3, Lait 200, Oignon 1, Huile de tournesol 30, Moutarde, Sel',
    `Préchauffer le four à 220 °C.
     Verser 30 ml d'huile dans un plat à four d'environ 20 x 30 cm, y poser les 6 saucisses et les enfourner 10 minutes : elles doivent dorer et l'huile devenir très chaude.
     Pendant ce temps, fouetter les 140 g de farine avec les 3 œufs et une pincée de sel, puis verser les 200 ml de lait petit à petit en fouettant jusqu'à une pâte lisse, comme une pâte à crêpes épaisse.
     Éplucher l'oignon et l'émincer en fines lamelles.
     Sortir le plat (attention, l'huile est brûlante), répartir l'oignon et verser aussitôt la pâte autour des saucisses : elle doit grésiller.
     Remettre au four 25 minutes sans ouvrir la porte : la pâte doit gonfler et dorer.
     Servir aussitôt, avec de la moutarde.`,
  ),
  recipe(
    'Gratin de coquillettes façon tartiflette',
    '🧀 plat viande 35 facile 2 casserole,four 2',
    'Coquillettes 200, Reblochon 0.5, Lardons fumés 100, Oignon 1, Crème fraîche 100, Vin blanc 50, Poivre',
    `Préchauffer le four à 200 °C.
     Cuire les 200 g de coquillettes dans une grande casserole d'eau bouillante salée, la moitié du temps indiqué sur le paquet : elles finiront de cuire au four. Les égoutter.
     Éplucher l'oignon et l'émincer.
     Dans la casserole vidée, à feu moyen, faire revenir les 100 g de lardons 4 minutes, puis l'oignon 4 minutes.
     Verser 50 ml de vin blanc et laisser bouillonner 1 minute.
     Mélanger les pâtes, les lardons et 100 g de crème fraîche, poivrer et verser dans un plat à gratin.
     Couper le demi-reblochon en tranches dans l'épaisseur et les poser sur les pâtes, croûte vers le haut.
     Gratiner 15 minutes : le fromage doit être fondu et doré.`,
  ),
  recipe(
    'Raclette au four',
    '🧀 plat viande 35 facile 2 casserole,four 2',
    'Pomme de terre 700, Raclette 8, Jambon cru 4, Jambon blanc 2, Cornichons 50, Salade verte 0.5, Poivre',
    `Laver les 700 g de pommes de terre et les cuire entières avec la peau 20 minutes dans une casserole d'eau froide salée portée à ébullition : la pointe d'un couteau doit s'enfoncer facilement.
     Préchauffer le four à 220 °C.
     Égoutter les pommes de terre, les couper en deux dans la longueur et les poser face coupée vers le haut dans un plat.
     Couvrir chaque moitié d'un morceau de tranche de raclette (8 tranches au total).
     Gratiner 8 minutes : le fromage doit fondre et bouillonner.
     Pendant ce temps, disposer les tranches de jambon cru et de jambon blanc sur une planche, avec les 50 g de cornichons.
     Servir le plat brûlant avec la charcuterie, la salade assaisonnée et du poivre.`,
  ),
  recipe(
    'Porc sauté au gingembre & nouilles',
    '🍜 plat viande 25 facile 1 poele,casserole 2',
    'Échine de porc 250, Gingembre frais 20, Ail 1, Nouilles chinoises 150, Pak choï 2, Sauce soja 30, Miel 10, Huile de sésame, Huile de tournesol',
    `Cuire les 150 g de nouilles dans une casserole d'eau bouillante le temps indiqué sur le paquet, puis les égoutter et les rincer à l'eau froide.
     Couper les 250 g d'échine en fines lanières de 5 mm.
     Gratter la peau des 20 g de gingembre et le tailler en fins bâtonnets. Éplucher la gousse d'ail et la hacher.
     Couper la base des 2 pak choï, séparer les feuilles et les émincer en lanières d'1 cm.
     Chauffer 1 c. à s. d'huile dans une grande poêle à feu vif et saisir le porc 3 minutes avec le gingembre et l'ail : il doit être doré.
     Ajouter le pak choï et faire sauter 2 minutes : les tiges doivent rester croquantes.
     Ajouter les nouilles, 30 g de sauce soja et 10 g de miel, et mélanger 1 minute avec deux spatules.
     Finir d'un filet d'huile de sésame et servir.`,
  ),
  recipe(
    'Carbonara au poulet & champignons',
    '🍄 plat volaille 25 facile 1 casserole,poele 2',
    'Tagliatelles 200, Blanc de poulet 1, Champignon de Paris 150, Œuf 2, Parmesan 40, Crème liquide 50, Poivre, Sel',
    `Porter une grande casserole d'eau à ébullition et la saler.
     Couper le blanc de poulet en dés d'1,5 cm. Nettoyer les 150 g de champignons et les émincer.
     Chauffer un filet d'huile dans une poêle à feu moyen-vif et dorer le poulet 5 minutes, puis les champignons 4 minutes. Saler et couper le feu.
     Dans un bol, battre les 2 œufs avec 50 ml de crème liquide, 40 g de parmesan râpé et beaucoup de poivre.
     Cuire les 200 g de tagliatelles le temps indiqué sur le paquet. Garder une louche d'eau de cuisson avant d'égoutter.
     Verser les pâtes dans la poêle hors du feu, ajouter la sauce aux œufs et 3 c. à s. d'eau de cuisson, et mélanger vivement : la sauce doit devenir crémeuse sans que les œufs coagulent.
     Poivrer généreusement et servir aussitôt.`,
  ),

  // ---------------------------------------------------------------- agneau & autres
  recipe(
    'Épaule d\'agneau confite au four',
    '🐑 plat viande 240 moyen 3 four 6',
    'Épaule d\'agneau 1500, Ail 6, Romarin, Thym, Pomme de terre 1000, Vin blanc 200, Huile d\'olive, Sel, Poivre',
    `Sortir l'épaule du réfrigérateur 1 heure avant. Préchauffer le four à 150 °C.
     Éplucher les 6 gousses d'ail et les couper en deux. Faire des petites entailles dans la viande avec la pointe d'un couteau et y glisser l'ail.
     Frotter l'épaule avec 2 c. à s. d'huile d'olive, du romarin, du thym, du sel et du poivre.
     Éplucher le kilo de pommes de terre et les couper en gros morceaux de 5 cm. Les étaler dans un grand plat, saler.
     Poser l'épaule dessus, verser 200 ml de vin blanc et 20 cl d'eau dans le plat.
     Couvrir hermétiquement de papier aluminium et cuire 3 h 30 : la cuisson lente rend la viande fondante.
     Retirer l'aluminium pour les 30 dernières minutes et arroser la viande de son jus : elle doit dorer et se détacher à la cuillère.
     Servir à la cuillère, avec les pommes de terre confites dans le jus.`,
  ),
  recipe(
    'Curry d\'agneau aux épinards',
    '🍛 plat viande 90 moyen 3 casserole 4',
    'Épaule d\'agneau 700, Oignon 2, Ail 2, Gingembre frais 15, Garam masala, Tomates concassées 1, Yaourt nature 1, Épinard frais 200, Riz 300, Huile de tournesol, Sel',
    `Couper les 700 g d'épaule en cubes de 3 cm en retirant l'excès de gras.
     Éplucher les 2 oignons et les hacher. Éplucher les 2 gousses d'ail et gratter la peau des 15 g de gingembre, puis les râper.
     Chauffer 2 c. à s. d'huile dans une cocotte à feu vif et dorer l'agneau en 2 fois. Remettre toute la viande avec les oignons et cuire 5 minutes à feu moyen.
     Ajouter l'ail, le gingembre et 2 c. à c. de garam masala et remuer 1 minute.
     Verser la boîte de tomates concassées et 20 cl d'eau, saler, couvrir et cuire 1 heure à feu doux : la viande doit être tendre.
     Hors du feu une minute, incorporer le yaourt pour qu'il ne tranche pas, puis remettre sur feu doux et ajouter les 200 g d'épinards. Cuire 10 minutes.
     Pendant ce temps, cuire 300 g de riz dans une grande casserole d'eau bouillante salée et l'égoutter.
     Servir le curry avec le riz.`,
  ),
  recipe(
    'Brochettes d\'agneau au cumin & semoule',
    '🍢 plat viande 35 moyen 3 airfryer,four 2',
    'Épaule d\'agneau 400, Cumin, Paprika, Ail 1, Citron 0.5, Poivron 1, Oignon rouge 1, Semoule 120, Menthe 1, Huile d\'olive, Sel',
    `Couper les 400 g d'épaule en cubes de 3 cm en retirant le gras épais.
     Éplucher la gousse d'ail et la râper. Mélanger l'agneau avec 1 c. à c. de cumin, 1 c. à c. de paprika, l'ail, le jus du demi-citron, 1 c. à s. d'huile d'olive et du sel. Laisser mariner au moins 15 minutes.
     Épépiner le poivron et le couper en carrés de 3 cm. Éplucher l'oignon rouge, le couper en quartiers et séparer les couches.
     Enfiler sur les piques, en alternant, l'agneau, le poivron et l'oignon.
     Cuire 14 minutes à 200 °C à l'airfryer (ou 18 minutes sous le gril du four), en retournant à mi-cuisson : la viande doit être dorée et encore rosée au cœur.
     Pendant ce temps, verser les 120 g de semoule dans un saladier avec un filet d'huile et du sel, couvrir de 120 ml d'eau bouillante, couvrir 5 minutes et égrener.
     Mélanger la semoule avec la menthe ciselée et servir avec les brochettes.`,
  ),
  recipe(
    'Hachis d\'agneau aux aubergines (moussaka express)',
    '🍆 plat viande 40 facile 2 poele,four 2',
    'Steak haché 250, Aubergine 1, Oignon 1, Tomates concassées 1, Cannelle, Yaourt grec 100, Œuf 1, Feta 60, Huile d\'olive, Sel',
    `Préchauffer le four à 200 °C.
     Couper l'aubergine en dés d'1,5 cm.
     Chauffer 2 c. à s. d'huile d'olive dans une poêle à feu moyen-vif et dorer l'aubergine 8 minutes en remuant : elle doit être fondante. Saler et réserver.
     Éplucher l'oignon et le hacher. Dans la même poêle, le faire revenir 3 minutes, puis ajouter les 250 g de viande hachée et la dorer 5 minutes en l'émiettant.
     Ajouter la boîte de tomates concassées et ½ c. à c. de cannelle, saler et cuire 5 minutes. Remettre l'aubergine et mélanger.
     Verser dans un plat à gratin.
     Battre les 100 g de yaourt grec avec l'œuf et les 60 g de feta émiettée, et étaler sur la viande.
     Gratiner 15 minutes : la couche de yaourt doit être prise et dorée par endroits.`,
  ),
  recipe(
    'Merguez, légumes grillés & semoule',
    '🌭 plat viande 30 facile 1 poele 2',
    'Merguez 4, Courgette 1, Poivron 1, Oignon rouge 1, Semoule 120, Harissa, Huile d\'olive, Sel',
    `Piquer les 4 merguez et les cuire 10 minutes dans une poêle à feu moyen en les retournant : elles doivent être dorées de tous côtés. Les réserver au chaud.
     Couper la courgette en demi-rondelles d'1 cm. Épépiner le poivron et le couper en lanières d'1,5 cm. Éplucher l'oignon rouge et le couper en 8 quartiers.
     Dans le gras rendu par les merguez, à feu vif, faire griller les légumes 10 minutes en remuant peu, pour qu'ils marquent : ils doivent être tendres et dorés par endroits. Saler.
     Pendant ce temps, verser les 120 g de semoule dans un saladier avec un filet d'huile d'olive et du sel, couvrir de 120 ml d'eau bouillante, couvrir 5 minutes et égrener à la fourchette.
     Servir les merguez et les légumes sur la semoule, avec une pointe de harissa.`,
  ),

  // ---------------------------------------------------------------- tour du monde, suite
  recipe(
    'Katsu curry de poulet',
    '🍛 plat volaille 40 moyen 2 poele,casserole 2',
    'Blanc de poulet 2, Œuf 1, Farine 30, Chapelure 60, Oignon 1, Carotte 1, Pomme de terre 200, Curry, Sauce soja 15, Miel 10, Riz 150, Huile de tournesol',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Sauce : éplucher l'oignon, la carotte et la pomme de terre (200 g) et les couper en petits dés.
     Dans une autre casserole à feu moyen avec un filet d'huile, faire revenir les légumes 5 minutes avec 2 c. à c. de curry.
     Couvrir juste d'eau et cuire 15 minutes : les légumes doivent être très tendres. Mixer avec 15 g de sauce soja et 10 g de miel jusqu'à une sauce lisse et épaisse.
     Pendant ce temps, aplatir les 2 blancs de poulet à 1,5 cm entre deux feuilles de papier cuisson.
     Les passer dans 30 g de farine, puis dans l'œuf battu, puis dans 60 g de chapelure en appuyant.
     Chauffer un fond d'huile (5 mm) dans une poêle à feu moyen et dorer le poulet 4 minutes par face : la panure doit être dorée et croustillante.
     Trancher le poulet en bandes de 2 cm et le servir sur le riz, nappé de sauce au curry.`,
  ),
  recipe(
    'Donburi au bœuf & oignons',
    '🍚 plat viande 25 facile 2 poele,casserole 2',
    'Bœuf émincé 250, Oignon 2, Sauce soja 40, Sucre 15, Riz rond 150, Œuf 2, Oignon nouveau 1',
    `Rincer 150 g de riz rond jusqu'à ce que l'eau soit claire et le cuire dans 225 ml d'eau, 12 minutes à feu doux et à couvert. Le laisser reposer 10 minutes.
     Pendant ce temps, mettre les 250 g de bœuf 15 minutes au congélateur, puis le trancher en lamelles très fines de 2 mm.
     Éplucher les 2 oignons, les couper en deux et les émincer en demi-lunes de 3 mm.
     Dans une poêle, mettre les oignons avec 10 cl d'eau, 40 g de sauce soja et 15 g de sucre. Cuire 8 minutes à feu moyen : les oignons doivent être fondants.
     Ajouter le bœuf et cuire 2 minutes en le séparant : il doit à peine perdre sa couleur rosée.
     Battre légèrement les 2 œufs et les verser en filet sur le bœuf. Couvrir et cuire 1 minute : ils doivent être juste pris, encore baveux.
     Répartir le riz dans deux bols, faire glisser la garniture par-dessus avec le jus et parsemer d'oignon nouveau émincé.`,
  ),
  recipe(
    'Pad kra pao au poulet',
    '🌶️ plat volaille 20 facile 1 poele,casserole 2',
    'Blanc de poulet 2, Ail 3, Piment, Sauce soja 20, Nuoc-mâm, Sucre, Basilic 1, Haricot vert 100, Riz 150, Œuf 2, Huile de tournesol',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Couper les 2 blancs de poulet en petits morceaux, puis les hacher grossièrement au couteau (ou au mixeur par à-coups).
     Éplucher les 3 gousses d'ail et les hacher. Équeuter les 100 g de haricots verts et les couper en tronçons d'1 cm.
     Chauffer 1 c. à s. d'huile dans une poêle à feu vif et faire sauter l'ail et une pincée de piment 30 secondes.
     Ajouter le poulet et les haricots, et cuire 5 minutes en émiettant : le poulet doit être cuit et légèrement doré.
     Assaisonner avec 20 g de sauce soja, 1 c. à s. de nuoc-mâm et une pincée de sucre, puis ajouter les feuilles de basilic hors du feu.
     Dans une autre poêle, chauffer 1 cm d'huile à feu vif et y frire les 2 œufs 2 minutes, en les arrosant d'huile : les bords doivent être croustillants et le jaune coulant.
     Servir le poulet sur le riz, avec l'œuf frit par-dessus.`,
  ),
  recipe(
    'Chow mein au poulet',
    '🍜 plat volaille 25 facile 1 poele,casserole 2',
    'Nouilles chinoises 150, Blanc de poulet 1, Chou vert 0.25, Carotte 1, Pousses de soja 80, Oignon nouveau 1, Sauce soja 30, Huile de sésame, Huile de tournesol',
    `Cuire les 150 g de nouilles dans une casserole d'eau bouillante le temps indiqué sur le paquet. Les égoutter, les rincer et les mélanger avec 1 c. à c. d'huile pour qu'elles ne collent pas.
     Couper le blanc de poulet en fines lanières de 5 mm.
     Couper le quart de chou en lanières de 5 mm. Éplucher la carotte et la tailler en julienne.
     Chauffer 1 c. à s. d'huile dans une grande poêle à feu vif et saisir le poulet 3 minutes.
     Ajouter le chou et la carotte et faire sauter 3 minutes : ils doivent rester croquants.
     Ajouter les nouilles, les 80 g de pousses de soja et 30 g de sauce soja, et faire sauter 2 minutes à feu vif en soulevant avec deux spatules.
     Finir avec l'oignon nouveau émincé et un filet d'huile de sésame.`,
  ),
  recipe(
    'Porc aigre-doux',
    '🍍 plat viande 35 moyen 2 poele,casserole 2',
    'Échine de porc 300, Maïzena 30, Poivron 1, Oignon 1, Ananas 0.25, Ketchup, Vinaigre de cidre, Sucre roux 20, Sauce soja 20, Riz 150, Huile de tournesol',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Couper les 300 g d'échine en cubes de 2 cm et les rouler dans 30 g de maïzena.
     Chauffer un fond d'huile (5 mm) dans une poêle à feu moyen-vif et frire le porc 6 minutes en le retournant : il doit être doré et croustillant. L'égoutter sur du papier absorbant et vider l'huile.
     Épépiner le poivron et le couper en carrés de 2 cm. Éplucher l'oignon et le couper en morceaux. Couper le quart d'ananas en dés.
     Dans la poêle, avec un filet d'huile, faire sauter poivron, oignon et ananas 4 minutes à feu vif.
     Mélanger 2 c. à s. de ketchup, 1 c. à s. de vinaigre de cidre, 20 g de sucre roux, 20 g de sauce soja et 5 cl d'eau, et verser dans la poêle.
     Laisser bouillonner 1 minute, puis remettre le porc et l'enrober 1 minute : la sauce doit être brillante et nappante.
     Servir sur le riz.`,
  ),
  recipe(
    'Raviolis chinois poêlés',
    '🥟 plat viande 60 difficile 1 poele 4',
    'Farine 250, Échine de porc 250, Chou vert 0.25, Oignon nouveau 1, Gingembre frais 10, Sauce soja 40, Huile de sésame, Vinaigre de cidre, Huile de tournesol',
    `Pâte : mélanger les 250 g de farine avec 13 cl d'eau tiède, puis pétrir 5 minutes jusqu'à une pâte lisse. La couvrir et la laisser reposer 30 minutes.
     Farce : hacher les 250 g d'échine au mixeur. Hacher très finement le quart de chou et l'oignon nouveau. Gratter et râper les 10 g de gingembre.
     Mélanger la viande, le chou, l'oignon nouveau, le gingembre, 2 c. à s. de sauce soja et 1 c. à c. d'huile de sésame.
     Rouler la pâte en boudin, le couper en 30 morceaux et étaler chacun en disque très fin de 8 cm sur le plan fariné.
     Déposer une petite cuillerée de farce au centre, replier en demi-lune et pincer le bord en formant 5 ou 6 petits plis pour bien fermer.
     Chauffer 1 c. à s. d'huile dans une grande poêle à feu moyen et poser les raviolis à plat. Les dorer 2 minutes : le dessous doit être doré.
     Verser 10 cl d'eau (attention aux projections), couvrir aussitôt et cuire 8 minutes : l'eau s'évapore et cuit la farce à la vapeur.
     Servir avec une sauce faite du reste de soja et d'un trait de vinaigre de cidre.`,
  ),
  recipe(
    'Brochettes de poulet tikka & raïta',
    '🍢 plat volaille 35 facile 2 airfryer,four 2',
    'Blanc de poulet 2, Yaourt nature 1, Garam masala, Paprika, Ail 1, Gingembre frais 10, Pain pita 2, Concombre 0.5, Menthe 1, Oignon rouge 0.5, Sel',
    `Couper les 2 blancs de poulet en cubes de 3 cm.
     Éplucher l'ail. Gratter la peau du gingembre (10 g, la taille d'un pouce) avec une cuillère. Râper finement les deux.
     Dans un saladier, mélanger les deux tiers du yaourt avec l'ail, le gingembre, 1 c. à c. de garam masala, 1 c. à c. de paprika et du sel. Y enrober le poulet et laisser mariner au frais au moins 30 minutes, idéalement 2 heures.
     Si les piques sont en bois, les tremper 15 minutes dans l'eau pour qu'elles ne brûlent pas.
     Enfiler les cubes sur les piques en les serrant légèrement.
     Cuire 14 minutes à 200 °C à l'airfryer en retournant à mi-cuisson (ou 15 minutes sous le gril du four, grille en haut). Les bords doivent être légèrement grillés.
     Raïta : râper le demi-concombre, le presser dans les mains pour retirer l'eau, puis le mélanger au reste du yaourt avec la menthe ciselée (feuilles roulées et coupées en fines lanières) et une pincée de sel.
     Émincer le demi-oignon rouge en fines lamelles.
     Réchauffer les pitas 1 minute et servir avec les brochettes, la raïta et l'oignon.`,
  ),
  recipe(
    'Poulet shawarma & riz épicé',
    '🥙 plat volaille 40 facile 1 four,casserole 2',
    'Cuisse de poulet 3, Yaourt nature 1, Cumin, Paprika, Curcuma, Cannelle, Ail 2, Citron 1, Riz 150, Tomate 1, Concombre 0.5, Huile d\'olive, Sel',
    `Désosser les 3 cuisses en incisant le long de l'os, et retirer la peau.
     Éplucher les 2 gousses d'ail et les râper. Mélanger avec le yaourt, 1 c. à c. de cumin, 1 c. à c. de paprika, ½ c. à c. de curcuma, une pincée de cannelle, le jus d'un demi-citron et du sel. Y enrober le poulet et laisser mariner au moins 20 minutes.
     Préchauffer le four à 220 °C.
     Étaler le poulet sur une plaque couverte de papier cuisson et le rôtir 25 minutes : il doit être bien coloré et grillé sur les bords.
     Pendant ce temps, cuire 150 g de riz dans une casserole d'eau bouillante salée avec une pincée de curcuma, puis l'égoutter.
     Couper la tomate et le demi-concombre en petits dés, et les assaisonner d'un filet d'huile d'olive, du reste de citron et de sel.
     Émincer le poulet en fines lanières au couteau.
     Servir sur le riz, avec la salade de tomate et concombre.`,
  ),
  recipe(
    'Mafé de bœuf',
    '🥜 plat viande 120 moyen 2 casserole 4',
    'Bœuf à braiser 700, Beurre de cacahuète 120, Concentré de tomate 40, Oignon 2, Ail 2, Carotte 3, Patate douce 1, Chou vert 0.25, Riz 300, Piment, Huile de tournesol, Sel',
    `Couper les 700 g de bœuf en cubes de 4 cm. Éplucher les 2 oignons et les 2 gousses d'ail et les hacher.
     Chauffer 2 c. à s. d'huile dans une cocotte à feu vif et dorer la viande en 2 fois. Remettre toute la viande avec les oignons et l'ail, et cuire 5 minutes.
     Ajouter 40 g de concentré de tomate et remuer 1 minute.
     Délayer les 120 g de beurre de cacahuète dans 75 cl d'eau chaude et verser dans la cocotte. Ajouter une pincée de piment et du sel.
     Couvrir et mijoter 1 heure à feu doux, en remuant de temps en temps pour que ça n'attache pas.
     Éplucher les 3 carottes et la patate douce et les couper en gros morceaux de 4 cm. Couper le quart de chou en 2 morceaux.
     Ajouter les légumes et cuire 40 minutes : la sauce doit être épaisse et onctueuse, et une fine couche d'huile remonter en surface.
     Pendant ce temps, cuire 300 g de riz dans une grande casserole d'eau bouillante salée et servir avec le mafé.`,
  ),
  recipe(
    'Colombo de porc',
    '🌶️ plat viande 90 moyen 2 casserole 4',
    'Échine de porc 800, Curry, Curcuma, Oignon 2, Ail 2, Aubergine 1, Courgette 1, Pomme de terre 400, Citron vert 1, Riz 300, Huile de tournesol, Sel',
    `Couper les 800 g d'échine en cubes de 4 cm. Éplucher les 2 oignons et les 2 gousses d'ail et les hacher.
     Chauffer 2 c. à s. d'huile dans une cocotte à feu vif et dorer le porc en 2 fois. Ajouter les oignons, l'ail, 2 c. à s. de curry et 1 c. à c. de curcuma, et cuire 3 minutes.
     Couvrir d'eau à hauteur, saler et mijoter 45 minutes à couvert.
     Couper l'aubergine et la courgette en cubes de 3 cm. Éplucher les 400 g de pommes de terre et les couper de même.
     Ajouter les légumes et cuire 30 minutes : ils doivent être fondants et la sauce épaissie (l'aubergine se défait et la lie).
     Pendant ce temps, cuire 300 g de riz dans une grande casserole d'eau bouillante salée.
     Finir le colombo avec le jus du citron vert et servir avec le riz.`,
  ),
  recipe(
    'Feijoada simplifiée',
    '🫘 plat viande 90 moyen 2 casserole 4',
    'Haricots rouges 2, Échine de porc 400, Chorizo 100, Lardons fumés 100, Oignon 1, Ail 2, Laurier, Orange 1, Riz 300, Huile d\'olive, Sel',
    `Couper les 400 g d'échine en cubes de 3 cm. Retirer la peau des 100 g de chorizo et le couper en rondelles.
     Éplucher l'oignon et les 2 gousses d'ail et les hacher.
     Chauffer 1 c. à s. d'huile d'olive dans une cocotte à feu moyen-vif et dorer le porc, les 100 g de lardons et le chorizo 6 minutes.
     Ajouter l'oignon et l'ail et cuire 3 minutes.
     Ajouter les 2 boîtes de haricots rouges avec leur jus, 2 feuilles de laurier et 30 cl d'eau. Ne saler qu'à la fin : les lardons et le chorizo le sont déjà.
     Mijoter 1 heure à feu doux, à demi couvert : la sauce doit épaissir et les haricots commencer à se défaire.
     Pendant les 20 dernières minutes, cuire 300 g de riz dans une grande casserole d'eau bouillante salée.
     Servir avec le riz et l'orange coupée en quartiers : son acidité allège le plat.`,
  ),
  recipe(
    'Arroz con pollo',
    '🍚 plat volaille 50 facile 1 casserole 4',
    'Cuisse de poulet 4, Riz 300, Poivron 1, Oignon 1, Ail 2, Tomates concassées 1, Petits pois surgelés 100, Curcuma, Bouillon cube 1, Huile d\'olive, Sel',
    `Saler les 4 cuisses de poulet.
     Chauffer 2 c. à s. d'huile d'olive dans une cocotte à feu moyen-vif et dorer les cuisses 5 minutes par face. Les réserver.
     Éplucher l'oignon et les 2 gousses d'ail et les hacher. Épépiner le poivron et le couper en dés d'1 cm.
     Dans la cocotte, faire revenir l'oignon, le poivron et l'ail 5 minutes.
     Ajouter les 300 g de riz et 1 c. à c. de curcuma et remuer 1 minute.
     Ajouter la boîte de tomates concassées et 60 cl d'eau chaude avec le cube de bouillon. Remettre le poulet en l'enfonçant dans le riz.
     Couvrir et cuire 25 minutes à feu doux sans remuer.
     Ajouter les 100 g de petits pois pour les 5 dernières minutes, puis laisser reposer 5 minutes à couvert avant de servir.`,
  ),
  recipe(
    'Tacos de poulet effiloché',
    '🌮 plat volaille 40 facile 1 casserole 2',
    'Blanc de poulet 2, Tomates concassées 1, Oignon 1, Ail 1, Cumin, Paprika, Tortilla de blé 4, Chou rouge 0.25, Crème fraîche 50, Citron vert 1, Coriandre 1, Sel',
    `Éplucher l'oignon et la gousse d'ail et les hacher.
     Dans une casserole, mettre la boîte de tomates concassées, l'oignon, l'ail, 1 c. à c. de cumin, 1 c. à c. de paprika, du sel et 10 cl d'eau.
     Porter à frémissement et y pocher les 2 blancs de poulet 15 minutes à couvert : ils doivent être cuits à cœur.
     Les sortir, les effilocher à deux fourchettes, et les remettre dans la sauce.
     Laisser réduire 10 minutes à découvert : la sauce doit enrober la viande sans être liquide.
     Pendant ce temps, émincer le quart de chou rouge très finement.
     Réchauffer les 4 tortillas 30 secondes par face dans une poêle sèche.
     Garnir de poulet effiloché, de chou, d'une cuillère de crème fraîche, de coriandre et d'un trait de citron vert.`,
  ),
  recipe(
    'Enchiladas au bœuf & haricots',
    '🌯 plat viande 45 facile 1 poele,four 4',
    'Tortilla de blé 6, Steak haché 400, Haricots rouges 1, Oignon 1, Coulis de tomate 400, Cumin, Paprika, Cheddar 150, Crème fraîche 80, Sel',
    `Préchauffer le four à 200 °C.
     Éplucher l'oignon et le hacher.
     Dans une poêle à feu moyen avec un filet d'huile, faire revenir l'oignon 3 minutes, puis les 400 g de viande hachée 5 minutes en l'émiettant.
     Ajouter les haricots rouges égouttés et rincés, 1 c. à c. de cumin, 1 c. à c. de paprika, la moitié des 400 g de coulis de tomate et du sel. Cuire 5 minutes.
     Râper les 150 g de cheddar.
     Garnir les 6 tortillas de farce sur le tiers bas, les rouler serré et les ranger côte à côte dans un plat, jointure en dessous.
     Napper du reste de coulis et couvrir de cheddar.
     Cuire 20 minutes : le fromage doit être fondu et doré. Servir avec 80 g de crème fraîche.`,
  ),
  recipe(
    'Chili verde au porc',
    '🌶️ plat viande 100 moyen 2 casserole 4',
    'Échine de porc 800, Poivron 2, Oignon 2, Ail 3, Citron vert 2, Cumin, Coriandre 2, Bouillon cube 1, Riz 300, Huile d\'olive, Sel',
    `Couper les 800 g d'échine en cubes de 3 cm. Éplucher les 2 oignons et les 3 gousses d'ail et les hacher.
     Chauffer 2 c. à s. d'huile d'olive dans une cocotte à feu vif et dorer le porc en 2 fois. Ajouter les oignons et l'ail et cuire 3 minutes.
     Épépiner les 2 poivrons et les couper en lanières. Les ajouter avec 2 c. à c. de cumin et 50 cl d'eau chaude avec le cube de bouillon. Saler.
     Couvrir et mijoter 1 h 15 à feu doux : la viande doit être fondante.
     Prélever deux louches de sauce avec des morceaux de poivron, et les mixer avec les feuilles de coriandre et le jus des 2 citrons verts. Remettre dans la cocotte : la sauce devient verte et parfumée.
     Pendant ce temps, cuire 300 g de riz dans une grande casserole d'eau bouillante salée.
     Servir le chili verde avec le riz.`,
  ),
  recipe(
    'Moussaka végétarienne aux lentilles',
    '🍆 plat vege 80 moyen 1 four,casserole 4',
    'Aubergine 3, Lentilles 200, Oignon 1, Tomates concassées 1, Cannelle, Beurre 40, Farine 40, Lait 500, Parmesan 40, Huile d\'olive, Sel',
    `Préchauffer le four à 200 °C.
     Couper les 3 aubergines en tranches d'1 cm dans la longueur, les badigeonner d'huile d'olive des deux côtés, saler et les rôtir 20 minutes sur des plaques : elles doivent être tendres et dorées.
     Pendant ce temps, rincer les 200 g de lentilles et les cuire 20 minutes à petits frémissements dans une casserole d'eau froide non salée portée à ébullition. Égoutter.
     Éplucher l'oignon et le hacher. Le faire revenir 4 minutes dans la casserole vidée avec un filet d'huile, puis ajouter les lentilles, la boîte de tomates concassées, ½ c. à c. de cannelle et du sel. Cuire 10 minutes.
     Béchamel : faire fondre 40 g de beurre, ajouter 40 g de farine et fouetter 1 minute. Verser les 500 ml de lait en fouettant, puis cuire 5 minutes jusqu'à ce qu'elle nappe. Ajouter 40 g de parmesan râpé et saler.
     Baisser le four à 180 °C. Dans un plat, alterner aubergines et lentilles sur deux couches, puis couvrir de béchamel.
     Cuire 35 minutes : le dessus doit être doré. Laisser reposer 10 minutes avant de couper.`,
  ),
  recipe(
    'Gyros de poulet & frites au four',
    '🥙 plat volaille 40 facile 1 four 2',
    'Cuisse de poulet 3, Origan, Paprika, Ail 2, Citron 1, Pain pita 2, Yaourt grec 120, Concombre 0.5, Tomate 1, Oignon rouge 0.5, Pomme de terre 400, Huile d\'olive, Sel',
    `Désosser les 3 cuisses et retirer la peau.
     Éplucher les 2 gousses d'ail et les râper. Mélanger la moitié avec 1 c. à c. d'origan, 1 c. à c. de paprika, le jus d'un demi-citron, 1 c. à s. d'huile d'olive et du sel. Y enrober le poulet.
     Préchauffer le four à 220 °C.
     Éplucher les 400 g de pommes de terre, les couper en frites d'1 cm, les rincer et les sécher. Les enrober d'1 c. à s. d'huile et de sel, et les étaler sur une plaque.
     Poser le poulet sur une autre plaque et rôtir le tout 25 minutes, en retournant les frites à mi-cuisson : le poulet doit être doré et les frites croustillantes.
     Tzatziki : râper le demi-concombre, le presser pour retirer l'eau, et le mélanger aux 120 g de yaourt grec avec le reste de l'ail et une pincée de sel.
     Couper la tomate en dés et le demi-oignon rouge en lamelles fines. Émincer le poulet en fines lanières.
     Garnir les pitas réchauffées de poulet, de quelques frites, de crudités et de tzatziki.`,
  ),
  recipe(
    'Pastitsio (gratin grec de pâtes)',
    '🍝 plat viande 70 moyen 2 casserole,poele,four 4',
    'Penne 300, Steak haché 400, Oignon 1, Tomates concassées 1, Cannelle, Beurre 40, Farine 40, Lait 500, Œuf 1, Parmesan 50, Sel',
    `Cuire les 300 g de penne dans une grande casserole d'eau bouillante salée, 2 minutes de moins qu'indiqué, puis les égoutter.
     Éplucher l'oignon et le hacher. Dans une poêle à feu moyen avec un filet d'huile, le faire revenir 3 minutes, puis ajouter les 400 g de viande hachée et la dorer 5 minutes en l'émiettant.
     Ajouter la boîte de tomates concassées et ½ c. à c. de cannelle, saler et mijoter 15 minutes : la sauce doit être épaisse.
     Béchamel épaisse : dans la casserole rincée, faire fondre 40 g de beurre, ajouter 40 g de farine et fouetter 1 minute. Verser les 500 ml de lait en fouettant, puis cuire 6 minutes jusqu'à ce qu'elle soit bien épaisse. Saler.
     Hors du feu, laisser tiédir 2 minutes puis incorporer l'œuf battu et la moitié des 50 g de parmesan.
     Préchauffer le four à 180 °C.
     Dans un plat, étaler la moitié des pâtes, puis la viande, puis le reste des pâtes. Couvrir de béchamel et du reste de parmesan.
     Cuire 35 minutes : le dessus doit être doré. Laisser reposer 10 minutes avant de couper en parts.`,
  ),
  recipe(
    'Poulet façon ossobuco & gremolata',
    '🍋 plat volaille 60 moyen 2 casserole 2',
    'Cuisse de poulet 2, Carotte 1, Céleri 1, Oignon 1, Tomates concassées 1, Vin blanc 100, Citron 1, Persil 1, Ail 1, Riz arborio 150, Parmesan 30, Huile d\'olive, Sel',
    `Saler les 2 cuisses de poulet.
     Chauffer 1 c. à s. d'huile d'olive dans une cocotte à feu moyen-vif et dorer les cuisses 5 minutes par face.
     Éplucher l'oignon et la carotte. Couper l'oignon, la carotte et la branche de céleri en petits dés de 5 mm. Les ajouter et cuire 5 minutes.
     Verser 100 ml de vin blanc en grattant le fond, puis ajouter la boîte de tomates concassées. Couvrir et mijoter 40 minutes à feu doux.
     Pendant ce temps, cuire les 150 g de riz arborio dans une casserole d'eau bouillante salée 16 minutes, l'égoutter et le mélanger avec 30 g de parmesan râpé et un filet d'huile.
     Gremolata : laver le citron et râper finement son zeste. Éplucher la gousse d'ail. Hacher très finement le persil avec l'ail, puis mélanger au zeste.
     Servir les cuisses et leur sauce sur le riz au parmesan, parsemées de gremolata au dernier moment.`,
  ),
  recipe(
    'Polenta crémeuse & ragoût de saucisses',
    '🌽 plat viande 40 facile 1 casserole 2',
    'Semoule 150, Saucisse 4, Tomates concassées 1, Oignon 1, Champignon de Paris 150, Parmesan 40, Beurre 20, Lait 300, Thym, Sel',
    `Couper les 4 saucisses en tronçons de 3 cm. Éplucher l'oignon et l'émincer. Nettoyer les 150 g de champignons et les couper en quatre.
     Dans une casserole à feu moyen avec un filet d'huile, dorer les saucisses 5 minutes, puis ajouter l'oignon et les champignons 5 minutes.
     Ajouter la boîte de tomates concassées et du thym, et mijoter 20 minutes à feu doux.
     Pendant ce temps, porter les 300 ml de lait et 30 cl d'eau salée à ébullition dans une autre casserole.
     Verser les 150 g de semoule fine en pluie en fouettant sans arrêt pour éviter les grumeaux.
     Cuire 5 minutes à feu doux en remuant à la cuillère : elle doit être crémeuse et se détacher des parois.
     Hors du feu, incorporer 20 g de beurre et 40 g de parmesan râpé.
     Servir le ragoût sur la semoule crémeuse.`,
  ),
  recipe(
    'Schnitzel de porc & salade de pommes de terre',
    '🥔 plat viande 40 facile 1 poele,casserole 2',
    'Côte de porc 2, Farine 30, Œuf 1, Chapelure 60, Pomme de terre 500, Oignon rouge 0.5, Cornichons 30, Moutarde, Vinaigre de vin, Huile de tournesol, Citron 0.5, Sel',
    `Laver les 500 g de pommes de terre et les cuire entières 20 minutes dans une casserole d'eau froide salée portée à ébullition.
     Pendant ce temps, éplucher le demi-oignon rouge et l'émincer très finement. Couper les 30 g de cornichons en rondelles.
     Vinaigrette : 1 c. à c. de moutarde, 1 c. à s. de vinaigre de vin, 3 c. à s. d'huile et du sel.
     Peler les pommes de terre tièdes, les couper en rondelles et les mélanger aussitôt avec la vinaigrette, l'oignon et les cornichons : tièdes, elles absorbent mieux la sauce.
     Désosser les 2 côtes de porc et les aplatir entre deux feuilles de papier cuisson à 5 mm. Les saler.
     Les passer dans 30 g de farine, l'œuf battu, puis 60 g de chapelure.
     Chauffer un fond d'huile (5 mm) dans une poêle à feu moyen et dorer les escalopes 3 minutes par face : la panure doit gonfler et dorer.
     Servir aussitôt avec la salade de pommes de terre et le demi-citron en quartiers.`,
  ),
  recipe(
    'Bœuf crémeux aux cornichons & paprika',
    '🥒 plat viande 20 facile 2 poele,casserole 2',
    'Bœuf émincé 300, Oignon 1, Cornichons 40, Crème fraîche 120, Moutarde, Paprika, Riz 150, Beurre 15, Sel',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Chauffer une poêle à feu très vif avec un filet d'huile et saisir les 300 g de bœuf émincé 2 minutes : il doit être doré et rosé. Saler et le réserver.
     Éplucher l'oignon et l'émincer finement. Couper les 40 g de cornichons en fines rondelles.
     Dans la même poêle à feu moyen, faire fondre 15 g de beurre et cuire l'oignon 4 minutes.
     Ajouter 1 c. à c. de paprika, 120 g de crème fraîche, 1 c. à c. de moutarde et les cornichons, et laisser épaissir 2 minutes.
     Remettre le bœuf et son jus 1 minute, juste pour le réchauffer.
     Servir sur le riz.`,
  ),
  recipe(
    'Hot dogs maison & oignons frits',
    '🌭 plat viande 20 facile 1 poele 2',
    'Saucisse de Strasbourg 4, Baguette 1, Oignon 2, Moutarde, Ketchup, Cornichons 30, Cheddar 40, Huile de tournesol',
    `Éplucher les 2 oignons, les couper en deux et les émincer en demi-lunes très fines de 2 mm.
     Chauffer 3 c. à s. d'huile dans une poêle à feu moyen et faire dorer les oignons 12 minutes en remuant souvent : ils doivent être bruns et croustillants. Les égoutter sur du papier absorbant.
     Réchauffer les 4 saucisses 5 minutes dans la poêle à feu moyen, en les roulant.
     Couper la baguette en 4 tronçons et les fendre sur le côté sans les séparer. Les réchauffer 2 minutes dans la poêle.
     Râper les 40 g de cheddar.
     Garnir chaque pain d'une saucisse, de cheddar, d'oignons frits, de cornichons en rondelles, de moutarde et de ketchup.`,
  ),
  recipe(
    'Bœuf au vin rouge express',
    '🍷 plat viande 35 moyen 3 poele,casserole 2',
    'Steak de bœuf 2, Lardons 80, Champignon de Paris 150, Oignon 1, Vin rouge 200, Farine 10, Thym, Tagliatelles 200, Beurre 15, Sel',
    `Cuire les 200 g de tagliatelles dans une grande casserole d'eau bouillante salée, puis les égoutter.
     Couper les 2 steaks en gros cubes de 3 cm et les saler.
     Chauffer 15 g de beurre dans une poêle à feu très vif et saisir le bœuf 2 minutes : il doit être doré dehors et saignant dedans. Le réserver.
     Éplucher l'oignon et l'émincer. Nettoyer les 150 g de champignons et les couper en quatre.
     Dans la même poêle à feu moyen, dorer les 80 g de lardons 3 minutes, puis l'oignon et les champignons 5 minutes.
     Saupoudrer de 10 g de farine et remuer 1 minute.
     Verser 200 ml de vin rouge, ajouter du thym et laisser réduire de moitié à feu vif, 5 minutes : la sauce doit napper la cuillère.
     Remettre le bœuf et son jus 1 minute et servir avec les tagliatelles.`,
  ),
]
