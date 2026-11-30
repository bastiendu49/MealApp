import { recipe } from './dsl'

/** Lot 1 de desserts : les grands classiques de la maison. */
export const DESSERTS_1 = [
  recipe(
    'Fondant au chocolat',
    '🍫 dessert 35 facile 2 four 6',
    'Chocolat noir 200, Beurre 150, Sucre 120, Œuf 4, Farine 40',
    `Préchauffer le four à 180 °C. Beurrer un moule de 20 cm et le fariner légèrement.
     Casser les 200 g de chocolat en morceaux et les faire fondre avec les 150 g de beurre en dés, au bain-marie (un bol posé sur une casserole d'eau frémissante) ou 1 minute 30 au micro-ondes en remuant toutes les 30 secondes. Mélanger jusqu'à ce que ce soit lisse.
     Dans un saladier, fouetter les 4 œufs avec les 120 g de sucre 2 minutes : le mélange doit mousser légèrement.
     Verser le chocolat fondu et mélanger.
     Ajouter les 40 g de farine en pluie et mélanger juste ce qu'il faut pour qu'il n'y ait plus de traces blanches.
     Verser dans le moule et cuire 20 minutes : les bords doivent être pris et le centre encore tremblotant.
     Laisser tiédir 15 minutes avant de démouler. Il se tient en refroidissant.`,
  ),
  recipe(
    'Mousse au chocolat',
    '🍫 dessert 20 facile 1 casserole 4',
    'Chocolat noir 150, Œuf 4, Sucre 20, Sel',
    `Casser les 150 g de chocolat en morceaux et le faire fondre au bain-marie : un bol posé sur une casserole d'eau frémissante, sans que le fond du bol touche l'eau. Remuer jusqu'à ce qu'il soit lisse, puis le laisser tiédir 5 minutes.
     Séparer les blancs des jaunes des 4 œufs : casser l'œuf au-dessus d'un saladier propre et faire passer le jaune d'une demi-coquille à l'autre pour laisser tomber le blanc.
     Incorporer les jaunes un à un au chocolat tiède en mélangeant bien.
     Monter les blancs en neige avec une pincée de sel au batteur électrique. Quand ils commencent à être fermes, ajouter les 20 g de sucre et fouetter encore 1 minute : ils doivent former un bec qui tient au bout du fouet.
     Ajouter un tiers des blancs au chocolat et mélanger vivement pour l'assouplir.
     Incorporer le reste des blancs très délicatement à la spatule, en soulevant la masse du fond vers le haut et en tournant le bol, jusqu'à ce qu'il n'y ait plus de traces blanches. Ne pas fouetter : on casserait les bulles.
     Répartir dans des verrines et réserver au frais au moins 4 heures.`,
  ),
  recipe(
    'Tiramisu',
    '☕ dessert 30 moyen 2 sans-cuisson 6',
    'Mascarpone 250, Œuf 3, Sucre 80, Biscuits à la cuillère 200, Café expresso 300, Cacao en poudre 15',
    `Préparer les 300 ml de café et le laisser refroidir complètement.
     Séparer les blancs des jaunes des 3 œufs.
     Fouetter les jaunes avec les 80 g de sucre 3 minutes : le mélange doit blanchir et devenir mousseux.
     Ajouter les 250 g de mascarpone et fouetter jusqu'à une crème lisse.
     Monter les blancs en neige ferme au batteur, puis les incorporer délicatement à la spatule en soulevant la masse.
     Tremper rapidement chaque biscuit dans le café froid, 1 seconde de chaque côté : trop trempé, il se défait.
     Tapisser le fond d'un plat de biscuits, couvrir de la moitié de la crème, refaire une couche de biscuits et finir par la crème.
     Couvrir et réserver une nuit au frais. Saupoudrer de 15 g de cacao à travers une petite passoire au moment de servir.`,
  ),
  recipe(
    'Crêpes',
    '🥞 dessert 30 facile 1 poele 4',
    'Farine 250, Œuf 4, Lait 500, Sucre 30, Beurre 50, Sucre vanillé 1, Sel',
    `Dans un grand saladier, mélanger les 250 g de farine, les 30 g de sucre, le sachet de sucre vanillé et une pincée de sel.
     Creuser un puits au centre et y casser les 4 œufs.
     Fouetter en partant du centre, en ajoutant le lait petit à petit : la pâte doit rester lisse, sans grumeaux. Verser tout le lait (500 ml).
     Faire fondre les 50 g de beurre et l'incorporer.
     Laisser reposer 30 minutes si possible : les crêpes seront plus souples.
     Chauffer une poêle à crêpes à feu moyen-vif et l'essuyer avec un papier légèrement beurré.
     Verser une petite louche de pâte en inclinant la poêle pour couvrir tout le fond en couche fine.
     Cuire 1 minute : les bords doivent se décoller et dorer. Retourner à la spatule et cuire 30 secondes. Empiler les crêpes sur une assiette.`,
  ),
  recipe(
    'Pancakes moelleux',
    '🥞 dessert 25 facile 1 poele 4',
    'Farine 200, Lait 250, Œuf 2, Sucre 30, Levure chimique 1, Beurre 30, Sirop d\'érable 60, Sel',
    `Dans un saladier, mélanger les 200 g de farine, les 30 g de sucre, le sachet de levure et une pincée de sel.
     Dans un bol, battre les 2 œufs avec les 250 ml de lait. Faire fondre les 30 g de beurre.
     Verser les liquides sur les ingrédients secs et mélanger juste assez pour qu'il n'y ait plus de farine sèche : quelques grumeaux sont normaux, trop mélanger rend les pancakes plats. Ajouter le beurre fondu.
     Chauffer une poêle à feu moyen et l'huiler très légèrement avec un papier.
     Verser des petites louches de pâte (8 cm de diamètre), sans les étaler.
     Cuire 2 minutes : quand des bulles apparaissent à la surface et que les bords sont mats, retourner.
     Cuire 1 minute de l'autre côté : ils doivent être dorés et gonflés.
     Servir chaud avec les 60 g de sirop d'érable.`,
  ),
  recipe(
    'Cookies aux pépites de chocolat',
    '🍪 dessert 30 facile 1 four 6',
    'Beurre 120, Sucre roux 120, Œuf 1, Farine 220, Levure chimique 0.5, Pépites de chocolat 150, Sel',
    `Préchauffer le four à 180 °C. Couvrir une plaque de papier cuisson.
     Sortir les 120 g de beurre à l'avance pour qu'il soit mou (il doit s'écraser au doigt).
     Dans un saladier, mélanger le beurre et les 120 g de sucre roux à la spatule jusqu'à une crème.
     Ajouter l'œuf et mélanger.
     Incorporer les 220 g de farine, la demi-cuillère de levure et une pincée de sel, puis les 150 g de pépites de chocolat.
     Former des boules de la taille d'une noix et les poser sur la plaque en les espaçant de 5 cm : elles s'étalent à la cuisson.
     Cuire 10 à 12 minutes : les bords doivent être dorés et le centre encore mou. Ils durcissent en refroidissant.
     Laisser refroidir 10 minutes sur la plaque avant de les décoller.`,
  ),
  recipe(
    'Crumble aux pommes',
    '🍏 dessert 45 facile 1 four,airfryer 4',
    'Pomme 5, Farine 100, Beurre 80, Sucre roux 80, Cannelle',
    `Préchauffer le four à 180 °C (ou l'airfryer à 170 °C).
     Éplucher les 5 pommes, les couper en quatre, retirer le cœur et les couper en dés de 2 cm.
     Les mettre dans un plat à gratin et saupoudrer d'une c. à c. de cannelle. Mélanger.
     Couper les 80 g de beurre bien froid en petits dés.
     Dans un saladier, mélanger les 100 g de farine et les 80 g de sucre roux, puis ajouter le beurre.
     Sabler du bout des doigts : frotter le beurre dans la farine jusqu'à obtenir de grosses miettes irrégulières, sans former de boule.
     Répartir les miettes sur les pommes sans tasser.
     Cuire 30 minutes au four (20 minutes à l'airfryer) : le dessus doit être doré et croustillant, et les pommes fondantes. Servir tiède.`,
  ),
  recipe(
    'Tarte aux pommes',
    '🥧 dessert 50 facile 1 casserole,four 6',
    'Pâte brisée 1, Pomme 5, Sucre 40, Beurre 20, Sucre vanillé 1',
    `Préchauffer le four à 190 °C.
     Dérouler la pâte brisée dans un moule à tarte avec son papier et la piquer à la fourchette.
     Éplucher les 5 pommes. En couper 2 en dés et les mettre dans une casserole avec la moitié des 40 g de sucre et 3 c. à s. d'eau.
     Cuire 10 minutes à couvert en remuant, puis écraser à la fourchette : c'est la compote.
     L'étaler sur le fond de tarte.
     Couper les 3 autres pommes en quartiers, retirer le cœur, puis les trancher en fines lamelles de 3 mm.
     Les disposer en rosace sur la compote, en les faisant se chevaucher.
     Parsemer du reste de sucre et du sucre vanillé, et poser les 20 g de beurre en petites noisettes. Cuire 35 minutes : les pommes doivent être dorées sur les bords.`,
  ),
  recipe(
    'Clafoutis aux cerises',
    '🍒 dessert 50 facile 2 four 6',
    'Cerise 500, Œuf 3, Sucre 100, Farine 80, Lait 300, Beurre 15, Sucre vanillé 1',
    `Préchauffer le four à 180 °C. Beurrer un plat à gratin avec les 15 g de beurre.
     Laver et équeuter les 500 g de cerises. Les garder entières avec le noyau : il parfume le clafoutis (prévenir les convives).
     Dans un saladier, fouetter les 3 œufs avec les 100 g de sucre et le sachet de sucre vanillé jusqu'à ce que le mélange blanchisse.
     Ajouter les 80 g de farine et fouetter jusqu'à une pâte lisse.
     Verser les 300 ml de lait petit à petit en fouettant.
     Répartir les cerises dans le plat et verser la pâte dessus.
     Cuire 40 minutes : le clafoutis doit être gonflé, doré et pris au centre.
     Servir tiède.`,
  ),
  recipe(
    'Riz au lait vanillé',
    '🍚 dessert 45 facile 1 casserole 4',
    'Riz rond 100, Lait 1000, Sucre 80, Extrait de vanille, Cannelle',
    `Rincer rapidement les 100 g de riz rond sous l'eau froide.
     Dans une casserole à fond épais, porter le litre de lait à frémissement avec 1 c. à c. d'extrait de vanille : petites bulles sur le bord, sans bouillir.
     Verser le riz et cuire 35 minutes à feu très doux, à petits frémissements, en remuant toutes les 2 à 3 minutes et en raclant le fond pour qu'il n'attache pas.
     Le riz est prêt quand il est tendre et que le lait a épaissi comme une crème.
     Hors du feu, ajouter les 80 g de sucre et mélanger.
     Répartir dans des bols : il épaissit encore en refroidissant. Servir tiède ou froid, saupoudré d'une pincée de cannelle.`,
  ),
  recipe(
    'Flan pâtissier',
    '🍮 dessert 60 moyen 1 four,casserole 8',
    'Pâte brisée 1, Lait 750, Œuf 3, Sucre 150, Maïzena 70, Extrait de vanille',
    `Préchauffer le four à 180 °C.
     Dérouler la pâte brisée dans un moule haut de 22 cm (à manqué ou à charnière) en remontant bien sur les bords.
     Dans une casserole, porter les 750 ml de lait à frémissement avec 1 c. à c. d'extrait de vanille.
     Dans un saladier, fouetter les 3 œufs avec les 150 g de sucre et les 70 g de maïzena jusqu'à ce que ce soit lisse.
     Verser le lait chaud sur ce mélange en fouettant sans arrêt.
     Remettre le tout dans la casserole sur feu moyen et fouetter sans arrêt 3 à 4 minutes : la crème épaissit d'un coup et devient très épaisse.
     La verser aussitôt dans le moule et lisser.
     Cuire 45 minutes : le dessus doit être bien doré, voire brun par endroits. Laisser refroidir complètement (au moins 3 heures, idéalement une nuit au frais) avant de couper.`,
  ),
  recipe(
    'Gâteau au yaourt',
    '🍰 dessert 45 facile 1 four 6',
    'Yaourt nature 1, Sucre 200, Farine 250, Œuf 3, Huile de tournesol 80, Levure chimique 1, Citron 1',
    `Préchauffer le four à 180 °C. Beurrer un moule à manqué.
     Vider le yaourt dans un saladier et garder le pot : il sert de mesure.
     Ajouter les 3 œufs et 2 pots de sucre (200 g), et fouetter.
     Râper le zeste du citron et l'ajouter.
     Incorporer 3 pots de farine (250 g) et le sachet de levure, puis l'huile (un petit pot, 80 ml) : la pâte doit être lisse.
     Verser dans le moule.
     Cuire 35 minutes : le gâteau doit être doré et la lame d'un couteau plantée au centre doit ressortir sèche.
     Laisser tiédir 10 minutes avant de démouler.`,
  ),
  recipe(
    'Banana bread',
    '🍌 dessert 70 facile 1 four 8',
    'Banane 3, Farine 220, Sucre roux 100, Beurre 80, Œuf 2, Levure chimique 1, Cannelle, Noix 50',
    `Préchauffer le four à 175 °C. Beurrer un moule à cake ou le tapisser de papier cuisson.
     Éplucher les 3 bananes (bien mûres, tachées de noir : plus sucrées et parfumées) et les écraser à la fourchette en purée.
     Faire fondre les 80 g de beurre et l'ajouter avec les 100 g de sucre roux et les 2 œufs. Mélanger.
     Dans un autre bol, mélanger les 220 g de farine, le sachet de levure et 1 c. à c. de cannelle.
     Verser les ingrédients secs sur les bananes et mélanger juste assez pour qu'il n'y ait plus de farine sèche.
     Concasser grossièrement les 50 g de noix et les incorporer.
     Verser dans le moule et cuire 55 minutes : la lame d'un couteau doit ressortir sèche. Couvrir de papier aluminium à mi-cuisson si le dessus brunit trop vite.
     Laisser tiédir 15 minutes avant de démouler.`,
  ),
  recipe(
    'Pommes au four à la cannelle',
    '🍎 dessert 35 facile 1 four,airfryer 4',
    'Pomme 4, Beurre 30, Sucre roux 40, Cannelle, Raisins secs 30',
    `Préchauffer le four à 180 °C (ou l'airfryer à 170 °C).
     Laver les 4 pommes. Retirer le cœur avec un vide-pomme ou un petit couteau, sans percer le fond, pour former un puits.
     Inciser la peau tout autour à mi-hauteur, sur 2 mm de profondeur : elles n'éclateront pas à la cuisson.
     Mélanger les 40 g de sucre roux, 1 c. à c. de cannelle et les 30 g de raisins secs.
     Garnir le puits de chaque pomme de ce mélange et finir par une noisette de beurre (30 g au total).
     Poser les pommes dans un plat avec 3 c. à s. d'eau au fond.
     Cuire 30 minutes au four (20 minutes à l'airfryer) : la pointe d'un couteau doit s'enfoncer sans résistance.
     Servir tièdes, arrosées du jus caramélisé du plat.`,
  ),
  recipe(
    'Salade de fruits frais',
    '🍓 dessert 15 facile 1 sans-cuisson 4',
    'Fraise 250, Kiwi 2, Orange 2, Banane 1, Mangue 1, Menthe 1, Sucre 20',
    `Laver les 250 g de fraises, les équeuter et les couper en deux (en quatre si elles sont grosses).
     Éplucher les 2 kiwis et les couper en rondelles, puis en demi-lunes.
     Peler une orange à vif : couper le haut et le bas, retirer la peau et la peau blanche au couteau en suivant la courbe, puis la couper en morceaux au-dessus du saladier.
     Éplucher la banane et la couper en rondelles.
     Éplucher la mangue au couteau et couper la chair en dés autour du noyau.
     Presser la seconde orange et mélanger son jus avec les 20 g de sucre.
     Arroser les fruits de ce jus sucré, ajouter la menthe ciselée et mélanger délicatement.
     Réserver au frais au moins 30 minutes.`,
  ),
  recipe(
    'Cheesecake spéculoos sans cuisson',
    '🍰 dessert 30 moyen 2 sans-cuisson 8',
    'Spéculoos 200, Beurre 80, Fromage frais 400, Crème liquide 200, Sucre glace 80, Citron 1, Fruits rouges surgelés 200',
    `Mixer les 200 g de spéculoos en poudre fine (ou les écraser dans un sac avec un rouleau).
     Faire fondre les 80 g de beurre et le mélanger aux biscuits.
     Tasser ce mélange au fond d'un moule à charnière de 20 cm avec le dos d'une cuillère, et réserver au frais.
     Fouetter les 200 ml de crème liquide bien froide (sortie du frigo au dernier moment) au batteur jusqu'à une chantilly ferme.
     Dans un autre saladier, fouetter les 400 g de fromage frais avec les 80 g de sucre glace et le zeste râpé du citron jusqu'à ce que ce soit lisse.
     Incorporer la chantilly délicatement à la spatule.
     Verser sur le biscuit, lisser, couvrir et réserver une nuit au frais.
     Coulis : faire décongeler les 200 g de fruits rouges, les écraser ou les mixer avec un peu de sucre. Démouler le cheesecake et servir avec le coulis.`,
  ),
  recipe(
    'Brownie aux noix',
    '🍫 dessert 40 facile 2 four 8',
    'Chocolat noir 200, Beurre 150, Sucre 150, Œuf 3, Farine 80, Noix 80',
    `Préchauffer le four à 180 °C. Tapisser un moule carré de 20 cm de papier cuisson.
     Faire fondre les 200 g de chocolat avec les 150 g de beurre au bain-marie ou au micro-ondes, en remuant jusqu'à ce que ce soit lisse.
     Ajouter les 150 g de sucre et mélanger, puis les 3 œufs un à un en mélangeant bien entre chaque.
     Ajouter les 80 g de farine et mélanger juste ce qu'il faut.
     Concasser grossièrement les 80 g de noix et les incorporer.
     Verser dans le moule et lisser.
     Cuire 25 minutes : la surface doit être craquelée et la lame d'un couteau ressortir légèrement humide (un brownie trop cuit devient sec).
     Laisser refroidir complètement dans le moule avant de couper en carrés.`,
  ),
  recipe(
    'Muffins aux myrtilles',
    '🧁 dessert 35 facile 2 four 6',
    'Farine 250, Sucre 120, Œuf 2, Lait 150, Beurre 80, Levure chimique 1, Myrtille 150',
    `Préchauffer le four à 190 °C. Poser des caissettes en papier dans un moule à muffins.
     Dans un saladier, mélanger les 250 g de farine, les 120 g de sucre et le sachet de levure.
     Dans un autre bol, faire fondre les 80 g de beurre et le mélanger avec les 2 œufs et les 150 ml de lait.
     Verser les liquides sur les secs et mélanger rapidement à la spatule, 10 à 15 tours seulement : la pâte doit rester grumeleuse. Trop mélangée, elle donne des muffins durs.
     Ajouter les 150 g de myrtilles délicatement (si elles sont surgelées, ne pas les décongeler).
     Remplir les caissettes aux trois quarts.
     Cuire 20 minutes : les muffins doivent être bombés, dorés, et la lame d'un couteau ressortir sèche.`,
  ),
  recipe(
    'Pain perdu',
    '🍞 dessert 15 facile 1 poele 2',
    'Pain de mie 4, Œuf 2, Lait 150, Sucre 30, Beurre 20, Cannelle',
    `Dans une assiette creuse, battre les 2 œufs avec les 150 ml de lait, les 30 g de sucre et une pincée de cannelle.
     Faire fondre 10 g de beurre dans une poêle à feu moyen jusqu'à ce qu'il mousse.
     Tremper une tranche de pain 5 secondes de chaque côté dans le mélange : elle doit être imbibée mais pas détrempée.
     La déposer dans la poêle avec une deuxième tranche trempée.
     Cuire 2 minutes par face : elles doivent être dorées et caramélisées.
     Recommencer avec le reste du beurre et les 2 dernières tranches.
     Servir chaud, saupoudré d'un peu de sucre.`,
  ),
  recipe(
    'Poires pochées au chocolat',
    '🍐 dessert 35 facile 2 casserole 4',
    'Poire 4, Sucre 100, Extrait de vanille, Chocolat noir 100, Crème liquide 100',
    `Éplucher les 4 poires à l'économe en gardant la queue. Couper une fine tranche à la base pour qu'elles tiennent debout.
     Dans une casserole juste assez grande, porter 1 litre d'eau à ébullition avec les 100 g de sucre et 1 c. à c. d'extrait de vanille.
     Plonger les poires debout et les pocher 20 minutes à petits frémissements : la pointe d'un couteau doit s'enfoncer facilement.
     Les égoutter et les laisser tiédir.
     Pendant ce temps, chauffer les 100 ml de crème liquide jusqu'à frémissement, couper le feu et y ajouter les 100 g de chocolat en morceaux.
     Attendre 1 minute, puis mélanger jusqu'à une sauce lisse et brillante.
     Servir les poires tièdes nappées de sauce chocolat.`,
  ),
  recipe(
    'Tarte au citron',
    '🍋 dessert 60 moyen 2 four,casserole 6',
    'Pâte sablée 1, Citron 4, Œuf 4, Sucre 150, Beurre 100, Maïzena 15',
    `Préchauffer le four à 180 °C.
     Dérouler la pâte sablée dans un moule à tarte avec son papier et la piquer à la fourchette. La couvrir d'une feuille de papier cuisson et de légumes secs (ou de riz) pour qu'elle ne gonfle pas.
     La cuire à blanc 20 minutes, retirer les légumes secs et le papier, et cuire encore 5 minutes : elle doit être dorée. Laisser refroidir.
     Laver les 4 citrons, râper le zeste de deux, et presser le jus des quatre.
     Dans une casserole hors du feu, fouetter les zestes, le jus, les 4 œufs, les 150 g de sucre et les 15 g de maïzena.
     Cuire à feu doux sans cesser de fouetter 5 à 6 minutes : la crème doit épaissir et napper la cuillère. Ne pas la laisser bouillir.
     Hors du feu, incorporer les 100 g de beurre en morceaux en fouettant jusqu'à ce qu'il fonde : la crème devient lisse et brillante.
     La verser sur la pâte refroidie et laisser prendre au frais au moins 2 heures.`,
  ),
  recipe(
    'Crumble aux fruits rouges',
    '🫐 dessert 40 facile 2 four 4',
    'Fruits rouges surgelés 400, Farine 80, Poudre d\'amande 40, Beurre 80, Sucre roux 80',
    `Préchauffer le four à 180 °C.
     Étaler les 400 g de fruits rouges encore surgelés dans un plat à gratin : ainsi ils ne rendent pas trop de jus avant que le crumble cuise.
     Couper les 80 g de beurre bien froid en petits dés.
     Dans un saladier, mélanger les 80 g de farine, les 40 g de poudre d'amande et les 80 g de sucre roux, puis ajouter le beurre.
     Sabler du bout des doigts jusqu'à obtenir de grosses miettes irrégulières.
     Répartir les miettes sur les fruits sans tasser.
     Cuire 30 minutes : le dessus doit être doré et le jus des fruits bouillonner sur les bords.
     Servir tiède.`,
  ),
]
