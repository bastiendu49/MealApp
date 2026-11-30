import { recipe } from './dsl'

/** Lot 8 : batch cooking, gratins gourmands, végé du monde, poissons et volailles du quotidien. */
export const PLATS_8 = [
  // ---------------------------------------------------------------- batch cooking (grandes quantités)
  recipe(
    'Sauce bolognaise pour la semaine',
    '🍝 plat viande 90 facile 1 casserole 8',
    'Steak haché 1000, Oignon 2, Carotte 3, Céleri 2, Ail 3, Tomates concassées 4, Concentré de tomate 60, Vin rouge 200, Origan, Spaghetti 800, Huile d\'olive, Sel, Poivre',
    `Éplucher les 2 oignons, les 3 carottes et les 3 gousses d'ail. Les hacher, avec les 2 branches de céleri, en tout petits dés de 3 mm (au mixeur par à-coups pour aller plus vite) : ils doivent fondre dans la sauce.
     Chauffer 3 c. à s. d'huile d'olive dans une grande cocotte à feu moyen et faire suer ce hachis 10 minutes en remuant, sans coloration.
     Ajouter le kilo de viande hachée, monter à feu vif et la faire colorer 8 minutes en l'émiettant.
     Verser les 200 ml de vin rouge et laisser bouillonner 2 minutes en grattant le fond.
     Ajouter les 4 boîtes de tomates concassées, 60 g de concentré de tomate, 2 c. à c. d'origan, du sel et du poivre.
     Couvrir et mijoter 1 heure à feu très doux en remuant toutes les 15 minutes : la sauce doit être épaisse et foncée.
     Cuire la quantité de spaghetti voulue (100 g par personne) dans une grande casserole d'eau bouillante salée et servir avec la sauce.
     Laisser refroidir le reste, le répartir en boîtes de 2 portions : 3 jours au frais ou 3 mois au congélateur.`,
  ),
  recipe(
    'Grand curry de poulet à congeler',
    '🍛 plat volaille 60 facile 1 casserole 8',
    'Cuisse de poulet 8, Oignon 3, Ail 4, Gingembre frais 30, Curry, Lait de coco 800, Tomates concassées 2, Épinard frais 200, Riz 600, Huile de tournesol, Sel',
    `Désosser les 8 cuisses en incisant le long de l'os, retirer la peau et couper la viande en morceaux de 3 cm.
     Éplucher les 3 oignons et les émincer. Éplucher les 4 gousses d'ail et gratter la peau des 30 g de gingembre, puis les râper.
     Chauffer 3 c. à s. d'huile dans une grande cocotte à feu moyen et faire revenir les oignons 6 minutes, puis l'ail, le gingembre et 3 c. à s. de curry 1 minute.
     Ajouter le poulet et le faire revenir 5 minutes en remuant.
     Verser les 2 boîtes de tomates concassées et les 800 ml de lait de coco. Saler.
     Mijoter 35 minutes à feu doux, à demi couvert : la sauce doit épaissir.
     Ajouter les 200 g d'épinards et remuer 2 minutes jusqu'à ce qu'ils tombent.
     Cuire le riz nécessaire (75 g par personne) dans une grande casserole d'eau bouillante salée et servir. Laisser refroidir le reste du curry et le congeler en boîtes.`,
  ),
  recipe(
    'Chili pour toute la semaine',
    '🌶️ plat viande 75 facile 1 casserole 8',
    'Steak haché 800, Haricots rouges 4, Tomates concassées 4, Poivron 3, Oignon 2, Ail 3, Maïs en boîte 2, Cumin, Paprika, Piment, Riz 600, Huile d\'olive, Sel',
    `Éplucher les 2 oignons et les 3 gousses d'ail et les hacher. Épépiner les 3 poivrons et les couper en dés d'1 cm.
     Chauffer 3 c. à s. d'huile d'olive dans une grande cocotte à feu moyen et faire revenir oignons, poivrons et ail 6 minutes.
     Ajouter les 800 g de viande hachée, monter à feu vif et la faire dorer 8 minutes en l'émiettant.
     Ajouter 1 c. à s. de cumin, 1 c. à s. de paprika et une pincée de piment, et remuer 1 minute.
     Ajouter les 4 boîtes de tomates concassées, les 4 boîtes de haricots rouges et les 2 boîtes de maïs égouttées et rincées, et un verre d'eau. Saler.
     Mijoter 45 minutes à feu doux, à demi couvert, en remuant de temps en temps : le chili doit être épais.
     Cuire le riz nécessaire (75 g par personne) dans une grande casserole d'eau bouillante salée et servir.
     Répartir le reste en boîtes : 4 jours au frais ou 3 mois au congélateur.`,
  ),
  recipe(
    'Soupe de légumes maison en grande marmite',
    '🥣 plat vege 50 facile 1 casserole 8',
    'Carotte 5, Poireau 3, Pomme de terre 800, Courgette 2, Navet 2, Oignon 2, Bouillon cube 2, Crème fraîche 100, Pain de campagne 8, Sel',
    `Éplucher les 5 carottes, les 800 g de pommes de terre, les 2 navets et les 2 oignons. Couper la racine et le vert foncé des 3 poireaux et les rincer.
     Couper tous les légumes en morceaux de 3 cm, ainsi que les 2 courgettes.
     Chauffer un filet d'huile dans une grande marmite à feu moyen et faire revenir les oignons et les poireaux 5 minutes.
     Ajouter tous les autres légumes, 3 litres d'eau et les 2 cubes de bouillon.
     Cuire 35 minutes à frémissements : tous les légumes doivent s'écraser facilement.
     Mixer jusqu'à une soupe lisse, ajouter 100 g de crème fraîche et saler.
     Servir avec le pain. Elle se garde 4 jours au frais et se congèle très bien.`,
  ),
  recipe(
    'Lentilles mijotées aux légumes pour la semaine',
    '🫘 plat vege 45 facile 1 casserole 6',
    'Lentilles 500, Carotte 4, Oignon 2, Céleri 2, Tomates concassées 2, Cumin, Laurier, Bouillon cube 1, Œuf 6, Huile d\'olive, Sel',
    `Éplucher les 2 oignons et les 4 carottes. Couper oignons, carottes et les 2 branches de céleri en dés d'1 cm.
     Chauffer 2 c. à s. d'huile d'olive dans une grande cocotte à feu moyen et faire revenir les légumes 6 minutes.
     Rincer les 500 g de lentilles et les ajouter avec les 2 boîtes de tomates concassées, 2 c. à c. de cumin, 2 feuilles de laurier et 1,5 litre d'eau chaude avec le cube de bouillon. Ne saler qu'à la fin.
     Cuire 30 minutes à frémissements : les lentilles doivent être tendres. Ajouter de l'eau si elles boivent tout. Saler.
     Pour chaque repas, cuire un œuf par personne 6 min 30 dans une casserole d'eau bouillante, le refroidir et l'écaler.
     Servir les lentilles chaudes avec l'œuf mollet coupé en deux. Le reste se garde 4 jours au frais.`,
  ),
  recipe(
    'Poulet effiloché pour wraps & salades',
    '🍗 plat volaille 40 facile 1 casserole 6',
    'Blanc de poulet 6, Bouillon cube 1, Paprika, Ail 2, Tortilla de blé 6, Salade verte 1, Tomate 3, Yaourt grec 200, Sel',
    `Éplucher les 2 gousses d'ail et les écraser.
     Dans une casserole, porter 1,5 litre d'eau à frémissement avec le cube de bouillon, l'ail et 1 c. à c. de paprika.
     Y pocher les 6 blancs de poulet 20 minutes à petits frémissements : ils doivent être cuits à cœur.
     Les égoutter en gardant un peu de bouillon, et les effilocher à deux fourchettes.
     Mouiller le poulet effiloché de 3 à 4 c. à s. de bouillon pour qu'il reste moelleux. Saler.
     Pour les wraps : laver la salade, couper les 3 tomates en dés, et garnir les tortillas de poulet, de crudités et de yaourt grec salé (200 g au total).
     Le reste se garde 3 jours au frais dans une boîte, avec un peu de bouillon, pour garnir salades et sandwichs.`,
  ),

  // ---------------------------------------------------------------- gratins gourmands
  recipe(
    'Gratin de pâtes au saumon & épinards',
    '🐟 plat poisson 35 facile 2 casserole,four 4',
    'Penne 300, Pavé de saumon 3, Épinard frais 200, Crème liquide 250, Gruyère râpé 80, Citron 1, Sel',
    `Préchauffer le four à 200 °C.
     Cuire les 300 g de penne dans une grande casserole d'eau bouillante salée, 2 minutes de moins qu'indiqué. Les égoutter.
     Retirer la peau des 3 pavés de saumon et les couper en dés de 2 cm.
     Laver le citron et râper son zeste.
     Dans un grand saladier, mélanger les pâtes, les 200 g d'épinards crus, le saumon, les 250 ml de crème liquide, le zeste et du sel : les épinards cuiront au four.
     Verser dans un plat à gratin et couvrir de 80 g de gruyère râpé.
     Gratiner 20 minutes : le dessus doit être doré et le saumon juste cuit.`,
  ),
  recipe(
    'Gratin de patates douces & feta',
    '🍠 plat vege 50 facile 1 four 4',
    'Patate douce 3, Feta 150, Crème liquide 200, Ail 1, Thym, Sel',
    `Préchauffer le four à 190 °C.
     Éplucher les 3 patates douces et les trancher en rondelles fines de 3 mm.
     Éplucher la gousse d'ail, la râper et la mélanger aux 200 ml de crème liquide avec du sel (peu, la feta est salée).
     Disposer les rondelles en les faisant se chevaucher dans un plat à gratin.
     Verser la crème par-dessus, émietter les 150 g de feta et parsemer de thym.
     Cuire 40 minutes : la pointe d'un couteau doit traverser les patates douces sans résistance et le dessus être doré.`,
  ),
  recipe(
    'Gratin de poireaux & pommes de terre au reblochon',
    '🧀 plat vege 55 facile 2 casserole,poele,four 4',
    'Poireau 3, Pomme de terre 800, Reblochon 1, Crème fraîche 150, Sel, Poivre',
    `Éplucher les 800 g de pommes de terre et les couper en rondelles d'1 cm. Les cuire 12 minutes dans une casserole d'eau salée : elles doivent être tendres mais tenir. Les égoutter.
     Couper la racine et le vert foncé des 3 poireaux, les fendre, les rincer et les émincer en demi-rondelles de 5 mm.
     Les faire fondre 10 minutes dans une poêle à feu doux avec un filet d'huile, à couvert. Saler.
     Préchauffer le four à 200 °C.
     Dans un plat à gratin, mélanger les pommes de terre, les poireaux et 150 g de crème fraîche. Poivrer.
     Couper le reblochon en tranches dans l'épaisseur et les répartir sur le dessus, croûte vers le haut.
     Cuire 25 minutes : le fromage doit être fondu et doré.`,
  ),
  recipe(
    'Gratin de gnocchis au jambon & fromage',
    '🥔 plat viande 30 facile 1 four 2',
    'Gnocchis 500, Jambon blanc 3, Crème liquide 150, Gruyère râpé 80, Épinard frais 60',
    `Préchauffer le four à 210 °C.
     Couper les 3 tranches de jambon en carrés d'1 cm.
     Dans un plat à gratin, mélanger les 500 g de gnocchis crus, le jambon, les 60 g d'épinards et les 150 ml de crème liquide. Poivrer : les gnocchis cuisent directement dans la crème.
     Étaler en couche régulière et couvrir de 80 g de gruyère râpé.
     Cuire 20 minutes : le fromage doit être doré et la crème bouillonner.`,
  ),
  recipe(
    'Gratin d\'aubergines à la bolognaise',
    '🍆 plat viande 60 moyen 1 poele,four 4',
    'Aubergine 3, Steak haché 400, Coulis de tomate 400, Oignon 1, Mozzarella 1, Parmesan 40, Huile d\'olive, Sel',
    `Préchauffer le four à 200 °C.
     Couper les 3 aubergines en tranches d'1 cm, les badigeonner d'huile d'olive des deux côtés, saler et les rôtir 20 minutes sur des plaques : elles doivent être tendres et dorées.
     Pendant ce temps, éplucher l'oignon et le hacher. Le faire revenir 3 minutes dans une poêle avec un filet d'huile, puis ajouter les 400 g de viande hachée et la dorer 5 minutes en l'émiettant.
     Ajouter les 400 g de coulis de tomate, saler et mijoter 10 minutes.
     Dans un plat à gratin, alterner une couche d'aubergines et une couche de sauce, deux fois.
     Couvrir de la mozzarella en tranches et de 40 g de parmesan râpé.
     Cuire 25 minutes : le dessus doit être doré et bouillonnant. Laisser reposer 10 minutes avant de servir.`,
  ),
  recipe(
    'Lasagnes saumon & poireaux',
    '🐟 plat poisson 60 moyen 2 poele,casserole,four 4',
    'Feuilles de lasagne 250, Pavé de saumon 3, Poireau 3, Beurre 40, Farine 40, Lait 600, Gruyère râpé 80, Muscade, Sel',
    `Couper la racine et le vert foncé des 3 poireaux, les fendre, les rincer et les émincer en fines demi-rondelles.
     Les faire fondre 10 minutes à couvert dans une poêle à feu doux avec une noix des 40 g de beurre. Saler.
     Retirer la peau des 3 pavés de saumon et les couper en dés de 2 cm.
     Béchamel : faire fondre le reste du beurre dans une casserole, ajouter 40 g de farine et fouetter 1 minute. Verser les 600 ml de lait en fouettant, puis cuire 5 minutes jusqu'à ce qu'elle nappe. Saler et râper de la muscade.
     Préchauffer le four à 180 °C.
     Dans un plat, étaler un peu de béchamel, puis alterner feuilles de lasagne, poireaux, saumon et béchamel, sur 3 couches. Finir par des feuilles couvertes de béchamel.
     Parsemer de 80 g de gruyère râpé.
     Cuire 35 minutes : le dessus doit être doré et la pointe d'un couteau traverser les feuilles sans résistance.`,
  ),
  recipe(
    'Gratin de chou-fleur au jambon',
    '🥦 plat viande 45 facile 1 casserole,four 4',
    'Chou-fleur 1, Jambon blanc 4, Beurre 30, Farine 30, Lait 400, Gruyère râpé 80, Muscade, Sel',
    `Détacher le chou-fleur en bouquets de 4 cm et les cuire 10 minutes dans une grande casserole d'eau bouillante salée. Bien les égoutter 5 minutes.
     Béchamel : dans la casserole rincée, faire fondre 30 g de beurre, ajouter 30 g de farine et fouetter 1 minute. Verser les 400 ml de lait en fouettant, puis cuire 5 minutes jusqu'à ce qu'elle nappe. Saler et râper de la muscade.
     Préchauffer le four à 200 °C.
     Couper les 4 tranches de jambon en carrés de 2 cm.
     Dans un plat à gratin, mélanger le chou-fleur, le jambon et la béchamel.
     Couvrir de 80 g de gruyère râpé et gratiner 20 minutes : le dessus doit être doré.`,
  ),
  recipe(
    'Parmentier de patate douce au bœuf épicé',
    '🍠 plat viande 50 facile 1 four,casserole 4',
    'Patate douce 3, Steak haché 500, Oignon 1, Tomates concassées 1, Cumin, Paprika, Beurre 20, Cheddar 60, Sel',
    `Éplucher les 3 patates douces, les couper en morceaux et les cuire 15 minutes dans une casserole d'eau salée.
     Les écraser avec 20 g de beurre et du sel.
     Éplucher l'oignon et le hacher. Le faire revenir 3 minutes dans une poêle (ou la casserole vidée) avec un filet d'huile.
     Ajouter les 500 g de viande hachée, 1 c. à c. de cumin et 1 c. à c. de paprika, et dorer 5 minutes en émiettant.
     Ajouter la boîte de tomates concassées, saler et cuire 10 minutes : la sauce doit être épaisse.
     Préchauffer le four à 200 °C.
     Étaler la viande dans un plat, couvrir de purée de patate douce et parsemer de 60 g de cheddar râpé.
     Gratiner 20 minutes : le cheddar doit être doré.`,
  ),

  // ---------------------------------------------------------------- végé du monde
  recipe(
    'Curry rouge de patate douce & pois chiches',
    '🍛 plat vege 30 facile 1 casserole 2',
    'Patate douce 1, Pois chiches 1, Pâte de curry 20, Lait de coco 250, Épinard frais 80, Citron vert 1, Riz 150, Coriandre 1',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Éplucher la patate douce et la couper en cubes de 2 cm.
     Dans une autre casserole à feu moyen, faire chauffer 3 c. à s. de lait de coco avec 20 g de pâte de curry, 1 minute en remuant : elle doit embaumer.
     Ajouter la patate douce et le reste des 250 ml de lait de coco. Saler.
     Cuire 15 minutes à feu doux : la patate douce doit être tendre.
     Ajouter les pois chiches égouttés et rincés et les 80 g d'épinards, et cuire 3 minutes.
     Finir avec le jus du citron vert et servir avec le riz et la coriandre.`,
  ),
  recipe(
    'Tajine de légumes aux pruneaux',
    '🥕 plat vege 50 facile 1 casserole 4',
    'Carotte 3, Courgette 2, Patate douce 1, Pois chiches 1, Pruneaux 80, Oignon 1, Ras el hanout, Miel 15, Amandes effilées 30, Semoule 300, Huile d\'olive, Sel',
    `Éplucher l'oignon et l'émincer. Éplucher les 3 carottes et la patate douce et les couper en gros morceaux de 4 cm. Couper les 2 courgettes en tronçons de 4 cm.
     Chauffer 2 c. à s. d'huile d'olive dans une cocotte à feu moyen et faire revenir l'oignon 4 minutes avec 2 c. à c. de ras el hanout.
     Ajouter les carottes et la patate douce et 40 cl d'eau. Saler, couvrir et cuire 15 minutes.
     Ajouter les courgettes et cuire 10 minutes.
     Ajouter les pois chiches égouttés, les 80 g de pruneaux et 15 g de miel, et cuire 10 minutes à découvert : la sauce doit devenir sirupeuse.
     Pendant ce temps, verser les 300 g de semoule dans un saladier avec un filet d'huile et du sel, couvrir de 300 ml d'eau bouillante, couvrir 5 minutes et égrener.
     Griller les 30 g d'amandes effilées 2 minutes à sec dans une poêle et en parsemer le tajine. Servir avec la semoule.`,
  ),
  recipe(
    'Enchiladas végétariennes haricots & patate douce',
    '🌯 plat vege 45 facile 1 casserole,four 4',
    'Tortilla de blé 6, Patate douce 1, Haricots rouges 1, Maïs en boîte 1, Oignon 1, Coulis de tomate 400, Cumin, Cheddar 120, Crème fraîche 80, Sel',
    `Éplucher la patate douce, la couper en dés d'1 cm et la cuire 10 minutes dans une casserole d'eau salée : elle doit être tendre sans s'écraser. L'égoutter.
     Préchauffer le four à 200 °C.
     Éplucher l'oignon et le hacher très finement.
     Mélanger la patate douce avec les haricots rouges égouttés et rincés, la boîte de maïs égouttée, l'oignon, 1 c. à c. de cumin et du sel.
     Râper les 120 g de cheddar et en ajouter un tiers à la farce.
     Garnir les 6 tortillas sur le tiers bas, les rouler serré et les ranger côte à côte dans un plat, jointure en dessous.
     Napper des 400 g de coulis de tomate et couvrir du reste de cheddar.
     Cuire 20 minutes : le fromage doit être fondu et doré. Servir avec 80 g de crème fraîche.`,
  ),
  recipe(
    'Bao, pains vapeur farcis au porc',
    '🥟 plat viande 90 difficile 1 casserole 4',
    'Farine 300, Levure boulangère 1, Lait 150, Sucre 20, Échine de porc 300, Sauce soja 30, Miel 15, Concombre 0.5, Oignon nouveau 1',
    `Pâte : mélanger les 300 g de farine, le sachet de levure boulangère et 20 g de sucre. Ajouter les 150 ml de lait tiède et pétrir 8 minutes jusqu'à une pâte lisse et élastique (ajouter un peu de farine si elle colle).
     Couvrir d'un torchon et laisser lever 1 heure dans un endroit tiède : elle doit doubler de volume.
     Pendant ce temps, couper les 300 g d'échine en fines lanières. Les cuire 10 minutes dans une poêle à feu moyen avec 30 g de sauce soja et 15 g de miel, en remuant : la sauce doit réduire et laquer la viande.
     Couper le demi-concombre en fins bâtonnets et émincer l'oignon nouveau.
     Dégazer la pâte, la diviser en 8 boules et étaler chacune en ovale de 12 cm sur 8. Huiler légèrement le dessus et les plier en deux sur un morceau de papier cuisson.
     Les laisser reposer 15 minutes, puis les cuire 12 minutes à la vapeur (dans un panier vapeur posé sur une casserole d'eau frémissante) : ils doivent être gonflés et moelleux.
     Ouvrir chaque bao et le garnir de porc laqué, de concombre et d'oignon nouveau.`,
  ),
  recipe(
    'Biryani de légumes',
    '🍚 plat vege 50 moyen 1 casserole 4',
    'Riz 300, Carotte 2, Petits pois surgelés 150, Chou-fleur 0.5, Oignon 2, Garam masala, Curcuma, Yaourt nature 1, Amandes effilées 30, Raisins secs 30, Coriandre 1, Huile de tournesol, Sel',
    `Éplucher les 2 oignons, les couper en deux et les émincer très finement.
     Chauffer 3 c. à s. d'huile dans une cocotte à feu moyen et dorer les oignons 12 minutes en remuant : ils doivent être bruns et un peu croustillants. En réserver un tiers.
     Éplucher les 2 carottes et les couper en petits dés. Détacher le demi-chou-fleur en petits bouquets.
     Ajouter dans la cocotte 2 c. à c. de garam masala et 1 c. à c. de curcuma, puis les carottes, le chou-fleur et le yaourt. Cuire 3 minutes.
     Rincer les 300 g de riz jusqu'à ce que l'eau soit claire, l'ajouter avec les 150 g de petits pois, 60 cl d'eau et du sel.
     Porter à ébullition, couvrir et cuire 20 minutes à feu très doux sans ouvrir. Laisser reposer 10 minutes à couvert.
     Griller les 30 g d'amandes effilées 2 minutes à sec dans une poêle.
     Servir parsemé des oignons réservés, des amandes, des 30 g de raisins secs et de coriandre ciselée.`,
  ),
  recipe(
    'Galettes de pommes de terre & sauce yaourt',
    '🥔 plat vege 30 facile 1 poele 2',
    'Pomme de terre 500, Oignon 0.5, Œuf 1, Farine 20, Yaourt grec 100, Ciboulette 1, Salade verte 0.5, Huile de tournesol, Sel',
    `Éplucher les 500 g de pommes de terre et les râper avec la grosse grille.
     Les presser fort dans un torchon pour retirer le maximum d'eau.
     Éplucher le demi-oignon et le râper finement.
     Mélanger les pommes de terre avec l'oignon, l'œuf, 20 g de farine et du sel.
     Chauffer 3 c. à s. d'huile dans une poêle à feu moyen. Déposer des cuillerées de pâte et les aplatir en galettes fines d'1 cm.
     Cuire 4 minutes par face : elles doivent être dorées et croustillantes. Les égoutter sur du papier absorbant.
     Mélanger les 100 g de yaourt grec avec la ciboulette ciselée et une pincée de sel, et servir avec les galettes et la salade.`,
  ),
  recipe(
    'Ratatouille & polenta crémeuse',
    '🌽 plat vege 50 facile 1 casserole 2',
    'Aubergine 1, Courgette 1, Poivron 1, Tomates concassées 1, Oignon 1, Herbes de Provence, Semoule 120, Lait 300, Parmesan 40, Beurre 15, Huile d\'olive, Sel',
    `Couper l'aubergine, la courgette et le poivron épépiné en dés d'1,5 cm. Éplucher l'oignon et l'émincer.
     Chauffer 3 c. à s. d'huile d'olive dans une cocotte à feu moyen et faire revenir l'oignon 3 minutes, puis l'aubergine 5 minutes, puis la courgette et le poivron 3 minutes.
     Ajouter la boîte de tomates concassées et 1 c. à c. d'herbes de Provence, saler, couvrir et mijoter 35 minutes à feu doux : les légumes doivent être fondants.
     Dix minutes avant la fin, porter les 300 ml de lait et 20 cl d'eau salée à ébullition dans une casserole.
     Verser les 120 g de semoule fine en pluie en fouettant sans arrêt, puis cuire 5 minutes à feu doux en remuant à la cuillère : elle doit être crémeuse.
     Hors du feu, incorporer 15 g de beurre et 40 g de parmesan râpé.
     Servir la ratatouille sur la polenta crémeuse.`,
  ),
  recipe(
    'Tofu brouillé aux légumes & pain grillé',
    '🌱 plat vege 15 facile 1 poele 2',
    'Tofu 300, Curcuma, Poivron 1, Épinard frais 60, Oignon nouveau 1, Sauce soja 15, Pain de campagne 4, Huile d\'olive',
    `Égoutter les 300 g de tofu et l'émietter à la fourchette en morceaux de la taille d'œufs brouillés.
     Épépiner le poivron et le couper en petits dés de 5 mm.
     Chauffer 1 c. à s. d'huile d'olive dans une poêle à feu moyen et faire sauter le poivron 3 minutes.
     Ajouter le tofu et ½ c. à c. de curcuma (il donne la couleur des œufs) et cuire 4 minutes en remuant.
     Ajouter les 60 g d'épinards, 15 g de sauce soja et l'oignon nouveau émincé, et remuer 1 minute jusqu'à ce que les épinards tombent.
     Griller les 4 tranches de pain et servir le tofu brouillé dessus.`,
  ),

  // ---------------------------------------------------------------- poissons
  recipe(
    'Cabillaud au four, tomates & olives',
    '🐟 plat poisson 30 facile 2 four 2',
    'Cabillaud 350, Tomate cerise 250, Olives noires 40, Câpres 10, Ail 1, Pomme de terre 400, Huile d\'olive, Origan, Sel',
    `Préchauffer le four à 210 °C.
     Laver les 400 g de pommes de terre et les couper en rondelles de 5 mm. Les étaler dans un plat avec 2 c. à s. d'huile d'olive et du sel, et les rôtir 15 minutes.
     Pendant ce temps, couper les 250 g de tomates cerises en deux. Éplucher la gousse d'ail et l'émincer.
     Sortir le plat, ajouter les tomates, les 40 g d'olives noires, les 10 g de câpres et l'ail.
     Poser par-dessus les 350 g de cabillaud en 2 portions salées, arroser d'huile d'olive et saupoudrer d'origan.
     Cuire 15 minutes : le poisson doit être nacré et se détacher en lamelles.`,
  ),
  recipe(
    'Saumon au four, purée de brocoli',
    '🐟 plat poisson 25 facile 2 four,casserole 2',
    'Pavé de saumon 2, Brocoli 1, Pomme de terre 200, Beurre 20, Citron 1, Sel',
    `Préchauffer le four à 200 °C.
     Détacher le brocoli en bouquets et peler la tige avant de la couper en rondelles. Éplucher la pomme de terre (200 g) et la couper en cubes.
     Cuire brocoli et pomme de terre 15 minutes dans une casserole d'eau salée : ils doivent être très tendres.
     Pendant ce temps, saler les 2 pavés de saumon, les poser sur une plaque, peau en dessous, et cuire 14 minutes : ils doivent être rose pâle à cœur.
     Égoutter les légumes et les mixer avec 20 g de beurre et du sel jusqu'à une purée verte et lisse.
     Servir le saumon sur la purée, avec le citron coupé en quartiers.`,
  ),
  recipe(
    'Crevettes à la crème d\'ail & riz',
    '🦐 plat poisson 20 facile 2 poele,casserole 2',
    'Crevette 250, Ail 3, Crème liquide 150, Persil 1, Riz 150, Beurre 15',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Éplucher les 3 gousses d'ail et les hacher finement. Décortiquer les 250 g de crevettes si besoin.
     Faire fondre 15 g de beurre dans une poêle à feu moyen-doux et faire dorer l'ail 1 minute : il doit à peine blondir.
     Ajouter les crevettes et les cuire 2 minutes à feu moyen-vif : elles deviennent roses.
     Verser 150 ml de crème liquide, saler et laisser napper 2 minutes.
     Ajouter le persil haché et servir sur le riz.`,
  ),
  recipe(
    'Colin au curry & légumes croquants',
    '🐟 plat poisson 25 facile 1 poele,casserole 2',
    'Filet de colin 300, Curry, Lait de coco 150, Carotte 1, Poivron 1, Petits pois surgelés 80, Riz 150',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Éplucher la carotte et la couper en fins bâtonnets. Épépiner le poivron et le couper en lanières.
     Chauffer un filet d'huile dans une sauteuse à feu vif et faire sauter la carotte et le poivron 4 minutes : ils doivent rester croquants.
     Ajouter 2 c. à c. de curry, 150 ml de lait de coco et les 80 g de petits pois. Saler et porter à frémissement.
     Poser les 300 g de colin en 2 portions salées dans la sauce.
     Couvrir et cuire 7 minutes à feu doux : le poisson doit être nacré.
     Servir sur le riz.`,
  ),
  recipe(
    'Tartare de saumon à l\'avocat',
    '🥑 plat poisson 20 moyen 3 sans-cuisson 2',
    'Pavé de saumon 2, Avocat 1, Citron vert 2, Échalote 1, Ciboulette 1, Pain de campagne 4, Roquette 40, Huile d\'olive, Sel',
    `Retirer la peau des 2 pavés de saumon (très frais, ou surgelés puis décongelés au frais) et le couper en petits dés de 5 mm au couteau bien aiguisé. Le garder au frais.
     Ouvrir l'avocat et couper la chair en dés de même taille.
     Éplucher l'échalote et la hacher très finement. Ciseler la ciboulette.
     Juste avant de servir, mélanger le saumon et l'avocat avec le jus des 2 citrons verts, l'échalote, la ciboulette, 2 c. à s. d'huile d'olive et du sel : le citron commence à « cuire » le saumon, ne pas le préparer trop tôt.
     Dresser dans un emporte-pièce (ou un petit bol retourné) au centre de l'assiette.
     Servir avec les 4 tranches de pain grillées et la roquette.`,
  ),
  recipe(
    'Moules frites à la crème & persil',
    '🦪 plat poisson 30 facile 2 casserole,airfryer 2',
    'Moules 1500, Échalote 2, Crème fraîche 100, Persil 1, Beurre 15, Frites surgelées 400',
    `Lancer la cuisson des 400 g de frites au four ou à l'airfryer selon le temps indiqué sur le paquet.
     Gratter et rincer les 1,5 kg de moules. Jeter celles qui sont cassées ou qui restent ouvertes quand on tapote dessus.
     Éplucher les 2 échalotes et les ciseler finement.
     Faire fondre 15 g de beurre dans une grande casserole à feu moyen et faire suer les échalotes 2 minutes.
     Ajouter les moules et 5 cl d'eau, monter à feu vif et couvrir.
     Cuire 6 minutes en secouant la casserole 2 ou 3 fois : toutes les moules doivent s'ouvrir. Jeter celles qui restent fermées.
     Ajouter 100 g de crème fraîche et le persil haché, remuer et servir aussitôt avec les frites.`,
  ),
  recipe(
    'Brandade de saumon',
    '🐟 plat poisson 45 facile 2 casserole,four 4',
    'Pavé de saumon 3, Pomme de terre 800, Lait 300, Ail 1, Huile d\'olive 50, Ciboulette 1, Gruyère râpé 40, Sel',
    `Éplucher les 800 g de pommes de terre, les couper en morceaux et les cuire 20 minutes dans une casserole d'eau salée.
     Pendant ce temps, porter les 300 ml de lait à frémissement dans une autre casserole et y pocher les 3 pavés de saumon sans peau 6 minutes à feu doux. Les égoutter en gardant le lait et les effeuiller.
     Éplucher la gousse d'ail et la râper.
     Écraser les pommes de terre avec l'ail, le lait de cuisson (petit à petit) et 50 ml d'huile d'olive, jusqu'à une purée souple. Saler.
     Ajouter le saumon effeuillé et la ciboulette ciselée, et mélanger délicatement.
     Préchauffer le four à 200 °C. Verser dans un plat, parsemer de 40 g de gruyère râpé.
     Gratiner 15 minutes : le dessus doit être doré.`,
  ),

  // ---------------------------------------------------------------- volailles du quotidien
  recipe(
    'Poulet basquaise express à la poêle',
    '🫑 plat volaille 30 facile 1 poele,casserole 2',
    'Blanc de poulet 2, Poivron 2, Oignon 1, Tomates concassées 1, Paprika, Ail 1, Riz 150, Huile d\'olive, Sel',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Couper les 2 blancs de poulet en morceaux de 3 cm. Épépiner les 2 poivrons et les couper en lanières d'1 cm. Éplucher l'oignon et l'émincer. Éplucher la gousse d'ail et la hacher.
     Chauffer 2 c. à s. d'huile d'olive dans une sauteuse à feu moyen-vif et dorer le poulet 5 minutes. Saler.
     Ajouter l'oignon, les poivrons et l'ail, et cuire 5 minutes en remuant.
     Ajouter la boîte de tomates concassées et 1 c. à c. de paprika, saler.
     Mijoter 15 minutes à feu doux, à couvert : les poivrons doivent être fondants.
     Servir sur le riz.`,
  ),
  recipe(
    'Poulet aux champignons & riz crémeux',
    '🍄 plat volaille 30 facile 1 poele,casserole 2',
    'Blanc de poulet 2, Champignon de Paris 200, Échalote 1, Crème liquide 100, Riz 150, Parmesan 20, Thym, Sel',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Remettre le riz dans la casserole avec 3 c. à s. de crème et 20 g de parmesan râpé, et mélanger : il devient crémeux. Garder au chaud.
     Couper les 2 blancs de poulet en morceaux de 3 cm. Éplucher l'échalote et la ciseler. Nettoyer les 200 g de champignons et les émincer.
     Chauffer un filet d'huile dans une poêle à feu moyen-vif et dorer le poulet 5 minutes.
     Ajouter l'échalote, les champignons et du thym, et cuire 5 minutes : les champignons doivent dorer.
     Verser le reste de la crème (100 ml au total), saler et laisser napper 2 minutes.
     Servir le poulet sur le riz crémeux.`,
  ),
  recipe(
    'Escalopes de dinde au citron & câpres',
    '🍋 plat volaille 20 facile 2 poele,casserole 2',
    'Escalope de dinde 2, Citron 1, Câpres 15, Beurre 20, Farine 20, Pomme de terre 400, Persil 1, Sel',
    `Laver les 400 g de pommes de terre, les couper en deux et les cuire 20 minutes à la vapeur ou dans une casserole d'eau salée.
     Aplatir les 2 escalopes à 5 mm entre deux feuilles de papier cuisson. Les saler.
     Les passer dans 20 g de farine en tapotant pour retirer l'excédent : la farine fera épaissir la sauce.
     Faire fondre 15 g de beurre dans une poêle à feu moyen-vif et dorer les escalopes 3 minutes par face. Les réserver.
     Dans la poêle, verser le jus du citron et 5 cl d'eau, gratter le fond et laisser réduire 1 minute.
     Ajouter les 15 g de câpres, le reste du beurre (5 g) et le persil haché, et remuer : la sauce devient brillante.
     Remettre les escalopes 30 secondes pour les napper, et servir avec les pommes de terre.`,
  ),
  recipe(
    'Cuisses de poulet au paprika & pommes de terre au four',
    '🍗 plat volaille 50 facile 1 four 2',
    'Cuisse de poulet 2, Pomme de terre 500, Paprika, Ail 2, Oignon 1, Huile d\'olive, Sel',
    `Préchauffer le four à 200 °C.
     Laver les 500 g de pommes de terre et les couper en quartiers. Éplucher l'oignon et le couper en 8.
     Dans un plat, mélanger pommes de terre et oignon avec 2 c. à s. d'huile d'olive, 1 c. à c. de paprika et du sel.
     Éplucher les 2 gousses d'ail et les écraser. Les mélanger avec 1 c. à c. de paprika, un filet d'huile et du sel, et en frotter les 2 cuisses.
     Poser les cuisses sur les légumes, peau vers le haut.
     Cuire 45 minutes en arrosant à mi-cuisson : la peau doit être croustillante et le jus clair quand on pique près de l'os.`,
  ),
  recipe(
    'Poulet au miel & citron, semoule aux herbes',
    '🍯 plat volaille 30 facile 1 poele 2',
    'Blanc de poulet 2, Miel 20, Citron 1, Ail 1, Semoule 150, Persil 1, Menthe 1, Huile d\'olive, Sel',
    `Verser les 150 g de semoule dans un saladier avec une pincée de sel, couvrir de 150 ml d'eau bouillante et couvrir d'une assiette 5 minutes.
     L'égrener à la fourchette avec un filet d'huile d'olive, le persil et la menthe ciselés.
     Couper les 2 blancs de poulet en lanières d'1 cm. Éplucher la gousse d'ail et la hacher.
     Chauffer 1 c. à s. d'huile dans une poêle à feu vif et saisir le poulet 5 minutes : il doit être doré. Saler.
     Ajouter l'ail, 20 g de miel et le jus du citron, et laisser caraméliser 2 minutes en remuant : la sauce doit devenir sirupeuse.
     Servir le poulet sur la semoule.`,
  ),
  recipe(
    'Fricassée de dinde aux légumes',
    '🦃 plat volaille 35 facile 1 casserole 2',
    'Escalope de dinde 2, Carotte 2, Courgette 1, Oignon 1, Bouillon cube 1, Crème fraîche 60, Thym, Riz 150, Sel',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Couper les 2 escalopes de dinde en cubes de 3 cm. Éplucher l'oignon et l'émincer.
     Éplucher les 2 carottes et les couper en rondelles de 5 mm. Couper la courgette en demi-rondelles d'1 cm.
     Dans une cocotte à feu moyen-vif avec un filet d'huile, dorer la dinde 5 minutes avec l'oignon.
     Ajouter les carottes, la courgette, du thym et 20 cl d'eau chaude avec le cube de bouillon.
     Couvrir et cuire 15 minutes à feu doux : les légumes doivent être tendres.
     Ajouter 60 g de crème fraîche, remuer 1 minute et servir avec le riz.`,
  ),
  recipe(
    'Wok de poulet aux noix de cajou',
    '🥜 plat volaille 25 facile 2 poele,casserole 2',
    'Blanc de poulet 2, Noix de cajou 50, Poivron 1, Oignon 1, Sauce soja 30, Miel 10, Ail 1, Riz 150, Huile de tournesol',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Faire griller les 50 g de noix de cajou 3 minutes dans une poêle à sec, à feu moyen, en remuant : elles doivent blondir. Les réserver.
     Couper les 2 blancs de poulet en dés de 2 cm. Épépiner le poivron et le couper en carrés de 2 cm. Éplucher l'oignon et le couper en morceaux. Éplucher la gousse d'ail et la hacher.
     Chauffer 1 c. à s. d'huile dans la poêle à feu vif et saisir le poulet 5 minutes.
     Ajouter le poivron, l'oignon et l'ail, et faire sauter 3 minutes : ils doivent rester croquants.
     Ajouter 30 g de sauce soja et 10 g de miel, et laisser napper 1 minute.
     Ajouter les noix de cajou et servir sur le riz.`,
  ),
  recipe(
    'Poulet rôti à la moutarde & aux herbes',
    '🍗 plat volaille 45 facile 1 four,casserole 2',
    'Cuisse de poulet 2, Moutarde 40, Herbes de Provence, Chapelure 20, Haricot vert 300, Pomme de terre 400, Huile d\'olive, Sel',
    `Préchauffer le four à 200 °C.
     Laver les 400 g de pommes de terre, les couper en quartiers et les étaler sur une plaque avec un filet d'huile d'olive et du sel.
     Saler les 2 cuisses et les badigeonner généreusement de 40 g de moutarde.
     Mélanger 20 g de chapelure avec 1 c. à c. d'herbes de Provence, et en couvrir les cuisses en appuyant.
     Les poser sur la plaque avec les pommes de terre et rôtir 40 minutes : la croûte doit être dorée et le jus clair.
     Pendant les 10 dernières minutes, équeuter les 300 g de haricots verts et les cuire 8 minutes dans une casserole d'eau bouillante salée. Les égoutter et les arroser d'un filet d'huile.
     Servir le poulet avec les pommes de terre et les haricots.`,
  ),

  // ---------------------------------------------------------------- viandes du quotidien
  recipe(
    'Rôti de porc aux pommes & oignons',
    '🐖 plat viande 70 facile 2 poele,four 4',
    'Filet mignon de porc 800, Pomme 4, Oignon 2, Cidre 200, Thym, Pomme de terre 800, Huile d\'olive, Sel, Poivre',
    `Préchauffer le four à 190 °C.
     Saler et poivrer les 800 g de filet mignon. Le dorer 6 minutes sur toutes les faces dans une poêle à feu vif avec un filet d'huile.
     Éplucher les 800 g de pommes de terre et les couper en quartiers. Éplucher les 2 oignons et les couper en 8. Couper les 4 pommes en quartiers et retirer le cœur, sans les éplucher.
     Disposer pommes de terre, oignons et pommes dans un grand plat, saler, et poser la viande au centre.
     Arroser des 200 ml de cidre et parsemer de thym.
     Cuire 50 minutes en arrosant toutes les 15 minutes : la viande doit être juste rosée au centre et les pommes fondantes.
     Laisser reposer 10 minutes sous une feuille d'aluminium, puis trancher et servir avec les légumes et le jus.`,
  ),
  recipe(
    'Bœuf aux oignons & purée',
    '🧅 plat viande 25 facile 2 poele,casserole 2',
    'Bœuf émincé 300, Oignon 3, Vinaigre balsamique, Pomme de terre 500, Lait 120, Beurre 30, Sel',
    `Éplucher les 500 g de pommes de terre, les couper en morceaux et les cuire 20 minutes dans une casserole d'eau salée.
     Les écraser avec 20 g de beurre et 120 ml de lait chaud. Saler et garder au chaud.
     Éplucher les 3 oignons, les couper en deux et les émincer en fines demi-lunes.
     Faire fondre le reste du beurre (10 g) dans une poêle à feu moyen et cuire les oignons 12 minutes en remuant : ils doivent être fondants et dorés.
     Ajouter 1 c. à s. de vinaigre balsamique et remuer 1 minute. Réserver les oignons.
     Dans la même poêle à feu très vif, saisir les 300 g de bœuf émincé 2 minutes : il doit rester rosé. Saler.
     Mélanger le bœuf aux oignons et servir avec la purée.`,
  ),
  recipe(
    'Côtes de porc caramélisées au soja & riz',
    '🐖 plat viande 25 facile 1 poele,casserole 2',
    'Côte de porc 2, Sauce soja 30, Miel 20, Ail 1, Riz 150, Brocoli 1',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, en ajoutant le brocoli en petits bouquets 6 minutes avant la fin. Égoutter.
     Entailler la bande de gras des 2 côtes de porc tous les 2 cm.
     Chauffer un filet d'huile dans une poêle à feu moyen-vif et saisir les côtes 4 minutes par face.
     Éplucher la gousse d'ail et la râper. La mélanger avec 30 g de sauce soja et 20 g de miel.
     Verser dans la poêle et laisser bouillonner 2 minutes en retournant les côtes : la sauce devient sirupeuse et les laque.
     Servir avec le riz et le brocoli, nappé du reste de sauce.`,
  ),
  recipe(
    'Saucisses aux lentilles corail & tomates',
    '🌭 plat viande 35 facile 1 casserole 2',
    'Saucisse 4, Lentilles corail 150, Tomates concassées 1, Oignon 1, Cumin, Épinard frais 60, Sel',
    `Couper les 4 saucisses en tronçons de 3 cm. Éplucher l'oignon et l'émincer.
     Dans une casserole à feu moyen, dorer les saucisses 5 minutes avec l'oignon.
     Rincer les 150 g de lentilles corail et les ajouter avec la boîte de tomates concassées, 1 c. à c. de cumin et 40 cl d'eau. Saler légèrement.
     Cuire 15 minutes à feu doux en remuant souvent : les lentilles doivent se défaire en sauce épaisse.
     Ajouter les 60 g d'épinards et remuer 1 minute jusqu'à ce qu'ils tombent.`,
  ),
  recipe(
    'Boulettes à la grecque, riz & tzatziki',
    '🧆 plat viande 35 facile 1 poele,casserole 2',
    'Steak haché 300, Feta 50, Origan, Menthe 1, Riz 150, Yaourt grec 120, Concombre 0.5, Ail 1, Sel',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Mélanger les 300 g de viande hachée avec les 50 g de feta émiettée, 1 c. à c. d'origan, la moitié de la menthe ciselée et un peu de sel (la feta est salée).
     Former des boulettes de 3 cm entre les paumes mouillées.
     Les dorer 8 minutes dans une poêle à feu moyen avec un filet d'huile, en les faisant rouler : elles doivent être cuites à cœur.
     Tzatziki : râper le demi-concombre, le presser dans les mains pour retirer l'eau, puis le mélanger aux 120 g de yaourt grec avec la gousse d'ail râpée, le reste de menthe et une pincée de sel.
     Servir les boulettes sur le riz avec le tzatziki.`,
  ),
]
