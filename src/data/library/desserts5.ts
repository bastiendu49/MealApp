import { recipe } from './dsl'

/** Lot 5 de desserts : desserts du monde, goûters simples et quelques protéinés. */
export const DESSERTS_5 = [
  // ---------------------------------------------------------------- du monde
  recipe(
    'Pastéis de nata maison',
    '🥧 dessert 45 moyen 2 four,casserole 6',
    'Pâte feuilletée 1, Lait 250, Crème liquide 100, Œuf 3, Sucre 100, Maïzena 20, Cannelle, Citron 1',
    `Préchauffer le four à sa température maximale (250 °C au moins). Beurrer un moule à muffins.
     Dérouler la pâte feuilletée, la rouler serré en boudin depuis le côté long, puis couper 12 rondelles de 1,5 cm.
     Poser chaque rondelle à plat dans une alvéole et l'étaler avec les pouces mouillés, du centre vers les bords, jusqu'à dépasser légèrement du moule.
     Crème : dans une casserole hors du feu, fouetter les 3 jaunes d'œufs (garder les blancs pour autre chose) avec les 100 g de sucre et les 20 g de maïzena.
     Ajouter les 250 ml de lait, les 100 ml de crème et le zeste du citron en ruban, puis cuire à feu moyen en fouettant sans arrêt 4 à 5 minutes : la crème doit épaissir et napper. Retirer le zeste.
     Remplir les fonds de pâte aux trois quarts.
     Cuire 12 minutes : la pâte doit être dorée et le dessus de la crème caramélisé par endroits, presque brûlé.
     Laisser tiédir, démouler et saupoudrer de cannelle.`,
  ),
  recipe(
    'Baklava aux noix & miel',
    '🍯 dessert 60 moyen 2 four,casserole 8',
    'Pâte feuilletée 2, Noix 200, Noisettes 100, Beurre 80, Sucre 100, Miel 100, Cannelle, Citron 1',
    `Préchauffer le four à 180 °C. Faire fondre les 80 g de beurre.
     Hacher finement au couteau (ou mixer par à-coups) les 200 g de noix et les 100 g de noisettes, puis les mélanger avec 1 c. à c. de cannelle et 50 g de sucre.
     Dérouler une pâte feuilletée dans un plat rectangulaire beurré et la badigeonner de beurre fondu.
     Étaler les fruits secs en couche régulière et arroser d'un peu de beurre.
     Couvrir de la seconde pâte, la badigeonner du reste de beurre.
     Avec un couteau pointu, prédécouper des losanges jusqu'au fond : après cuisson, la pâte s'émietterait.
     Cuire 35 minutes : la pâte doit être bien dorée.
     Pendant ce temps, faire chauffer dans une casserole les 100 g de miel, les 50 g de sucre restants, 10 cl d'eau et le jus du citron, 5 minutes à frémissements. Verser ce sirop chaud sur les baklavas à la sortie du four, et laisser refroidir plusieurs heures pour qu'ils s'imbibent.`,
  ),
  recipe(
    'Tarte au sucre',
    '🍰 dessert 50 facile 1 four 8',
    'Farine 250, Levure boulangère 1, Lait 100, Œuf 2, Beurre 80, Sucre roux 100, Crème fraîche 50, Sel',
    `Faire tiédir les 100 ml de lait (il doit être tiède au doigt, pas chaud : la chaleur tuerait la levure).
     Dans un saladier, mélanger les 250 g de farine, le sachet de levure boulangère et une pincée de sel. Ajouter le lait tiède, 1 œuf et 50 g de beurre mou.
     Pétrir 8 minutes à la main jusqu'à une pâte souple et élastique.
     Couvrir d'un torchon et laisser lever 1 heure dans un endroit tiède : elle doit doubler de volume.
     Préchauffer le four à 190 °C.
     Étaler la pâte dans un moule à tarte beurré, en l'aplatissant avec les doigts.
     Couvrir des 100 g de sucre roux et des 30 g de beurre restants en petites noisettes, en appuyant légèrement avec les doigts pour creuser des petits trous.
     Battre le second œuf avec les 50 g de crème fraîche et napper le dessus. Cuire 25 minutes : la tarte doit être dorée et le sucre caramélisé.`,
  ),
  recipe(
    'Boules de riz coco à la mangue',
    '🍡 dessert 40 difficile 2 casserole 4',
    'Riz rond 150, Lait de coco 200, Sucre 60, Mangue 1, Noix de coco râpée 30',
    `Rincer les 150 g de riz rond jusqu'à ce que l'eau soit claire.
     Dans une casserole, mettre le riz avec les 200 ml de lait de coco, 20 cl d'eau et les 60 g de sucre.
     Cuire 25 minutes à feu doux en remuant souvent : le riz doit absorber tout le liquide et devenir très collant.
     L'étaler dans un plat et le laisser tiédir : il doit pouvoir se manipuler.
     Éplucher la mangue et couper la chair en petits dés d'1 cm.
     Avec les mains mouillées, prendre une cuillerée de riz, l'aplatir dans la paume, poser un dé de mangue au centre et refermer en boule.
     Rouler chaque boule dans les 30 g de noix de coco râpée.
     Servir tiède ou froid.`,
  ),
  recipe(
    'Sticky rice à la mangue',
    '🥭 dessert 35 facile 2 casserole 4',
    'Riz rond 200, Lait de coco 300, Sucre 60, Mangue 2, Graines de sésame 10, Sel',
    `Rincer les 200 g de riz rond plusieurs fois jusqu'à ce que l'eau soit claire.
     Le cuire dans une casserole avec 30 cl d'eau, à couvert, 15 minutes à feu doux.
     Pendant ce temps, chauffer les 300 ml de lait de coco avec les 60 g de sucre et une pincée de sel dans une petite casserole, en remuant jusqu'à ce que le sucre fonde. Ne pas bouillir.
     Verser les deux tiers du lait de coco sur le riz chaud, mélanger, couvrir et laisser reposer 15 minutes : le riz l'absorbe et devient crémeux.
     Éplucher les 2 mangues et couper la chair en tranches fines autour du noyau.
     Servir le riz avec les tranches de mangue, napper du reste de lait de coco et parsemer des 10 g de graines de sésame.`,
  ),
  recipe(
    'Tres leches, gâteau aux trois laits',
    '🥛 dessert 60 moyen 2 four 8',
    'Œuf 4, Sucre 150, Farine 120, Levure chimique 1, Lait 200, Lait concentré sucré 200, Crème liquide 200, Cannelle',
    `Préchauffer le four à 180 °C. Beurrer un plat à gratin de 20 x 25 cm.
     Fouetter les 4 œufs avec les 150 g de sucre au batteur 5 minutes : le mélange doit tripler de volume.
     Incorporer les 120 g de farine et le sachet de levure en pluie, délicatement à la spatule.
     Verser dans le plat et cuire 25 minutes : le gâteau doit être doré et la lame ressortir sèche.
     Pendant ce temps, mélanger les 200 ml de lait, les 200 g de lait concentré sucré et les 200 ml de crème liquide.
     Piquer le gâteau tiède partout avec une fourchette, jusqu'au fond.
     Verser lentement le mélange des trois laits sur toute la surface : le gâteau doit tout absorber.
     Réfrigérer au moins 4 heures, et saupoudrer de cannelle au moment de servir.`,
  ),
  recipe(
    'Arroz con leche à la cannelle',
    '🍚 dessert 40 facile 1 casserole 4',
    'Riz rond 100, Lait 800, Sucre 80, Cannelle, Citron 1, Lait concentré sucré 60',
    `Prélever le zeste du citron en larges rubans à l'économe, sans la peau blanche, qui est amère.
     Rincer rapidement 100 g de riz rond sous l'eau froide.
     Dans une casserole à fond épais, porter 800 ml de lait à frémissement (petites bulles au bord, sans bouillir) avec le zeste et ½ c. à c. de cannelle.
     Verser le riz et cuire 30 minutes à feu doux, à petits frémissements. Remuer toutes les 2 à 3 minutes en raclant le fond, sinon le lait attache.
     Le riz est prêt quand il est tendre et que le lait a épaissi comme une crème légère.
     Retirer le zeste, ajouter 80 g de sucre et 60 g de lait concentré, et cuire encore 5 minutes en remuant.
     Répartir dans 4 bols : il épaissit en refroidissant. Servir tiède, ou froid après 2 heures au frais, saupoudré de cannelle.`,
  ),
  recipe(
    'Apple pie',
    '🥧 dessert 70 moyen 1 four 8',
    'Pâte brisée 2, Pomme 6, Sucre roux 80, Cannelle, Maïzena 15, Beurre 20, Œuf 1, Citron 1',
    `Préchauffer le four à 190 °C.
     Dérouler une pâte brisée dans un moule à tarte en la laissant dépasser des bords.
     Éplucher les 6 pommes, les couper en quatre, retirer le cœur et les trancher en lamelles de 5 mm.
     Les mélanger avec les 80 g de sucre roux, 1 c. à c. de cannelle, les 15 g de maïzena et le jus du citron : la maïzena épaissit le jus pendant la cuisson.
     Verser dans le moule en formant un dôme, et parsemer des 20 g de beurre en noisettes.
     Couvrir de la seconde pâte. Souder les bords en les pinçant ensemble et en les roulant vers l'intérieur.
     Faire 4 entailles sur le dessus pour la vapeur, et badigeonner d'œuf battu.
     Cuire 50 minutes : la pâte doit être bien dorée et le jus bouillonner par les entailles. Laisser tiédir au moins 1 heure avant de couper.`,
  ),
  recipe(
    'Muffins aux carottes & noix',
    '🥕 dessert 35 facile 1 four 6',
    'Carotte 2, Farine 150, Sucre roux 100, Œuf 2, Huile de tournesol 80, Levure chimique 1, Cannelle, Noix 40, Fromage frais 100, Sucre glace 40',
    `Préchauffer le four à 180 °C. Poser des caissettes dans un moule à muffins.
     Éplucher les 2 carottes et les râper finement.
     Dans un saladier, fouetter les 2 œufs avec les 100 g de sucre roux, puis ajouter les 80 ml d'huile.
     Incorporer les 150 g de farine, le sachet de levure et 1 c. à c. de cannelle.
     Ajouter les carottes râpées et les 40 g de noix concassées.
     Remplir les caissettes aux trois quarts.
     Cuire 22 minutes : la lame d'un couteau doit ressortir sèche. Laisser refroidir complètement.
     Fouetter les 100 g de fromage frais avec les 40 g de sucre glace et en napper chaque muffin.`,
  ),
  recipe(
    'Pavlova aux fruits rouges',
    '🍓 dessert 120 difficile 2 four 6',
    'Œuf 4, Sucre 200, Maïzena 10, Vinaigre de cidre 5, Crème liquide 250, Mascarpone 100, Fruits rouges surgelés 300',
    `Préchauffer le four à 120 °C. Tracer un cercle de 20 cm sur une feuille de papier cuisson et la retourner sur une plaque.
     Séparer les œufs et garder les 4 blancs dans un saladier parfaitement propre et sec (la moindre trace de jaune les empêche de monter).
     Monter les blancs au batteur. Quand ils sont mousseux, ajouter les 200 g de sucre cuillère par cuillère, en fouettant 30 secondes entre chaque : la meringue doit devenir ferme, épaisse et brillante.
     Ajouter les 10 g de maïzena et les 5 ml de vinaigre et fouetter encore 30 secondes : c'est ce qui donne le cœur moelleux.
     Étaler la meringue sur le cercle en formant un disque épais, avec un creux au centre.
     Cuire 1 h 30 : elle doit être sèche dehors et crème pâle. Éteindre et laisser refroidir dans le four, porte fermée.
     Faire décongeler les 300 g de fruits rouges. Fouetter les 250 ml de crème bien froide avec les 100 g de mascarpone en chantilly ferme.
     Au dernier moment, garnir le creux de crème, puis de fruits rouges.`,
  ),
  recipe(
    'Cheesecake new-yorkais',
    '🍰 dessert 90 moyen 2 four 8',
    'Spéculoos 200, Beurre 80, Fromage frais 600, Sucre 150, Œuf 3, Crème fraîche 150, Citron 1, Extrait de vanille',
    `Préchauffer le four à 160 °C. Tapisser le fond d'un moule à charnière de 22 cm de papier cuisson.
     Mixer les 200 g de spéculoos, les mélanger avec les 80 g de beurre fondu et tasser au fond du moule.
     Sortir les 600 g de fromage frais à l'avance : froid, il fait des grumeaux.
     Fouetter le fromage frais avec les 150 g de sucre jusqu'à ce que ce soit lisse.
     Ajouter les 3 œufs un à un, puis les 150 g de crème fraîche, le zeste râpé du citron et 1 c. à c. de vanille, en fouettant doucement : trop d'air le ferait fendre.
     Verser sur le biscuit et cuire 1 heure : les bords doivent être pris et le centre encore tremblotant.
     Éteindre le four et laisser refroidir dedans, porte entrouverte, 1 heure.
     Réfrigérer une nuit avant de démouler.`,
  ),
  recipe(
    'Panna cotta coco & mangue',
    '🥥 dessert 20 facile 2 casserole 4',
    'Lait de coco 400, Crème liquide 100, Sucre 50, Gélatine 3, Mangue 1, Citron vert 1',
    `Faire tremper les 3 feuilles de gélatine 5 minutes dans un bol d'eau froide.
     Dans une casserole, chauffer les 400 ml de lait de coco, les 100 ml de crème et les 50 g de sucre en remuant, jusqu'à frémissement. Ne pas bouillir.
     Hors du feu, essorer la gélatine et l'ajouter en remuant jusqu'à ce qu'elle soit fondue.
     Répartir dans 4 verres, laisser tiédir, puis réfrigérer au moins 4 heures.
     Éplucher la mangue, couper la chair autour du noyau et la mixer avec le jus du citron vert jusqu'à un coulis lisse.
     Napper chaque panna cotta de coulis de mangue au moment de servir.`,
  ),

  // ---------------------------------------------------------------- goûters simples
  recipe(
    'Gâteau au chocolat express',
    '🍫 dessert 35 facile 1 four 6',
    'Chocolat noir 150, Beurre 100, Sucre 100, Œuf 3, Farine 60',
    `Préchauffer le four à 180 °C. Beurrer un moule de 20 cm.
     Faire fondre les 150 g de chocolat avec les 100 g de beurre au micro-ondes (1 minute 30, en remuant toutes les 30 secondes) ou au bain-marie.
     Ajouter les 100 g de sucre, puis les 3 œufs un à un, en mélangeant bien.
     Ajouter les 60 g de farine et mélanger juste ce qu'il faut.
     Verser dans le moule.
     Cuire 22 minutes : les bords doivent être pris et le centre encore un peu souple.
     Laisser tiédir avant de démouler.`,
  ),
  recipe(
    'Clafoutis aux pommes & cannelle',
    '🍎 dessert 45 facile 1 poele,four 6',
    'Pomme 4, Œuf 3, Sucre 80, Farine 80, Lait 300, Beurre 20, Cannelle',
    `Préchauffer le four à 180 °C.
     Éplucher les 4 pommes, les couper en 8 quartiers et retirer le cœur.
     Faire fondre les 20 g de beurre dans une poêle à feu moyen et dorer les pommes 6 minutes avec une pincée de cannelle : elles doivent être dorées mais encore fermes.
     Les disposer dans un plat à gratin beurré.
     Dans un saladier, fouetter les 3 œufs avec les 80 g de sucre, puis ajouter les 80 g de farine et fouetter jusqu'à ce que ce soit lisse.
     Verser les 300 ml de lait petit à petit en fouettant.
     Verser la pâte sur les pommes.
     Cuire 35 minutes : le clafoutis doit être gonflé, doré et pris au centre. Servir tiède.`,
  ),
  recipe(
    'Muffins au chocolat',
    '🧁 dessert 30 facile 1 four 6',
    'Farine 200, Cacao en poudre 30, Sucre 120, Œuf 2, Lait 150, Beurre 80, Levure chimique 1, Pépites de chocolat 80',
    `Préchauffer le four à 190 °C. Poser des caissettes dans un moule à muffins.
     Dans un saladier, mélanger les 200 g de farine, les 30 g de cacao, les 120 g de sucre et le sachet de levure.
     Dans un autre bol, faire fondre les 80 g de beurre et le mélanger avec les 2 œufs et les 150 ml de lait.
     Verser les liquides sur les secs et mélanger rapidement à la spatule, 10 à 15 tours : la pâte doit rester grumeleuse.
     Ajouter les 80 g de pépites de chocolat.
     Remplir les caissettes aux trois quarts.
     Cuire 20 minutes : les muffins doivent être bombés et la lame ressortir sèche (sauf si elle touche une pépite).`,
  ),
  recipe(
    'Cake à la banane & pépites de chocolat',
    '🍌 dessert 60 facile 1 four 8',
    'Banane 3, Farine 200, Sucre 100, Œuf 2, Beurre 80, Levure chimique 1, Pépites de chocolat 80',
    `Préchauffer le four à 180 °C. Beurrer un moule à cake.
     Éplucher les 3 bananes (bien mûres) et les écraser à la fourchette en purée.
     Faire fondre les 80 g de beurre et l'ajouter avec les 100 g de sucre et les 2 œufs. Mélanger.
     Incorporer les 200 g de farine et le sachet de levure, juste assez pour qu'il n'y ait plus de farine sèche.
     Ajouter les 80 g de pépites de chocolat.
     Verser dans le moule.
     Cuire 50 minutes : la lame d'un couteau doit ressortir sèche. Couvrir de papier aluminium à mi-cuisson si le dessus brunit trop.
     Laisser tiédir 15 minutes avant de démouler.`,
  ),
  recipe(
    'Sablés à la confiture',
    '🍪 dessert 40 facile 1 four 6',
    'Farine 250, Beurre 150, Sucre 100, Œuf 1, Confiture 120, Sucre glace 20',
    `Couper les 150 g de beurre bien froid en dés. Sabler du bout des doigts avec les 250 g de farine jusqu'à une texture de sable.
     Ajouter les 100 g de sucre et l'œuf, et mélanger jusqu'à former une boule. L'envelopper de film et réfrigérer 30 minutes.
     Préchauffer le four à 180 °C. Couvrir deux plaques de papier cuisson.
     Étaler la pâte au rouleau sur 3 mm entre deux feuilles de papier cuisson.
     Découper des disques de 6 cm avec un verre. Dans la moitié des disques, découper un petit trou au centre (avec un bouchon de bouteille).
     Cuire 12 minutes : les bords doivent juste blondir. Laisser refroidir complètement.
     Étaler une cuillère à café de confiture sur les disques pleins (120 g au total).
     Saupoudrer les disques troués de sucre glace (20 g), puis les poser sur la confiture.`,
  ),
  recipe(
    'Crêpes au chocolat & banane',
    '🍫 dessert 30 facile 1 poele,casserole 4',
    'Farine 250, Œuf 4, Lait 500, Beurre 50, Sucre 30, Chocolat noir 100, Banane 3',
    `Pâte : mélanger les 250 g de farine et les 30 g de sucre, creuser un puits, ajouter les 4 œufs, puis les 500 ml de lait petit à petit en fouettant. Garder 5 c. à s. de lait pour la sauce. Incorporer les 50 g de beurre fondu.
     Chauffer une poêle à crêpes légèrement beurrée à feu moyen-vif.
     Verser une petite louche de pâte en inclinant la poêle, cuire 1 minute, retourner et cuire 30 secondes. Empiler les crêpes.
     Sauce : dans une petite casserole à feu doux, faire fondre les 100 g de chocolat avec les 5 c. à s. de lait gardées, en remuant jusqu'à ce que ce soit lisse.
     Éplucher les 3 bananes et les couper en rondelles.
     Garnir chaque crêpe de rondelles de banane et d'une cuillère de sauce, puis la plier en quatre.
     Napper d'un filet de sauce chocolat et servir chaud.`,
  ),
  recipe(
    'Moelleux au citron',
    '🍋 dessert 40 facile 1 four 6',
    'Citron 2, Œuf 3, Sucre 120, Farine 100, Beurre 100, Poudre d\'amande 50, Levure chimique 0.5',
    `Préchauffer le four à 180 °C. Beurrer un moule de 20 cm.
     Laver les 2 citrons, râper leur zeste et presser leur jus.
     Faire fondre les 100 g de beurre.
     Fouetter les 3 œufs avec les 120 g de sucre 2 minutes : le mélange doit blanchir.
     Ajouter le beurre fondu, les zestes et le jus.
     Incorporer les 100 g de farine, les 50 g de poudre d'amande et la demi-cuillère de levure.
     Verser dans le moule et cuire 25 minutes : le gâteau doit être doré et la lame ressortir sèche.
     Laisser tiédir avant de démouler.`,
  ),
  recipe(
    'Fondant aux poires & chocolat',
    '🍐 dessert 45 facile 1 four 8',
    'Poire 3, Chocolat noir 150, Beurre 100, Sucre 100, Œuf 3, Farine 60',
    `Préchauffer le four à 180 °C. Beurrer un moule de 22 cm.
     Faire fondre les 150 g de chocolat avec les 100 g de beurre au bain-marie ou au micro-ondes.
     Ajouter les 100 g de sucre, puis les 3 œufs un à un, puis les 60 g de farine.
     Verser dans le moule.
     Éplucher les 3 poires, les couper en quartiers et retirer le cœur.
     Les enfoncer dans la pâte en rosace, pointe vers le centre.
     Cuire 30 minutes : le gâteau doit être pris sur les bords et encore fondant au centre.
     Laisser tiédir avant de démouler.`,
  ),
  recipe(
    'Crème vanille maison',
    '🍮 dessert 20 facile 1 casserole 4',
    'Lait 500, Œuf 2, Sucre 60, Maïzena 30, Extrait de vanille',
    `Dans une casserole, chauffer les 500 ml de lait avec 1 c. à c. d'extrait de vanille jusqu'à frémissement.
     Dans un saladier, fouetter les 2 œufs avec les 60 g de sucre et les 30 g de maïzena jusqu'à ce que ce soit lisse.
     Verser le lait chaud dessus en fouettant.
     Remettre le tout dans la casserole à feu moyen et fouetter sans arrêt 2 à 3 minutes : la crème épaissit et nappe la cuillère.
     Répartir aussitôt dans 4 pots.
     Laisser refroidir, puis réfrigérer au moins 2 heures.`,
  ),
  recipe(
    'Petits pots de crème au chocolat au four',
    '🍫 dessert 40 facile 1 casserole,four 4',
    'Lait 300, Crème liquide 200, Chocolat noir 100, Œuf 3, Sucre 50',
    `Préchauffer le four à 150 °C et faire chauffer de l'eau dans une bouilloire.
     Dans une casserole, chauffer les 300 ml de lait et les 200 ml de crème jusqu'à frémissement.
     Hors du feu, ajouter les 100 g de chocolat en morceaux, attendre 1 minute et mélanger jusqu'à ce qu'il soit fondu.
     Dans un saladier, battre les 3 œufs avec les 50 g de sucre, sans faire mousser.
     Verser le mélange chocolaté en filet en fouettant doucement.
     Répartir dans 4 ramequins, les poser dans un plat et verser l'eau chaude jusqu'à mi-hauteur (bain-marie).
     Cuire 30 minutes : la crème doit être prise et trembloter légèrement au centre.
     Laisser refroidir, puis réfrigérer au moins 2 heures.`,
  ),
  recipe(
    'Palets bretons au beurre salé',
    '🧈 dessert 35 facile 1 four 6',
    'Farine 200, Beurre 150, Sucre 100, Œuf 2, Levure chimique 0.5, Sel',
    `Sortir les 150 g de beurre à l'avance pour qu'il soit mou.
     Séparer un œuf et garder le blanc pour autre chose.
     Mélanger le beurre et les 100 g de sucre, puis ajouter l'œuf entier et le jaune.
     Incorporer les 200 g de farine, la demi-cuillère de levure et une bonne pincée de sel (c'est ce qui fait leur goût).
     Envelopper la pâte de film et réfrigérer 1 heure : elle est très molle sans repos.
     Préchauffer le four à 180 °C. Étaler la pâte sur 1 cm d'épaisseur et découper des disques de 6 cm (avec un verre ou des cercles).
     Les poser dans des cercles ou des moules à muffins beurrés pour qu'ils ne s'étalent pas. Les dorer au jaune d'œuf battu et tracer des croisillons à la fourchette.
     Cuire 15 minutes : ils doivent être bien dorés. Laisser refroidir avant de démouler.`,
  ),
  recipe(
    'Mendiants au chocolat',
    '🍫 dessert 20 facile 2 casserole 6',
    'Chocolat noir 150, Amandes effilées 30, Noisettes 30, Raisins secs 30',
    `Couvrir une plaque de papier cuisson.
     Casser les 150 g de chocolat en morceaux et le faire fondre au bain-marie ou au micro-ondes, en remuant jusqu'à ce qu'il soit lisse.
     Déposer des petites cuillerées de chocolat sur le papier et les étaler en disques de 4 cm avec le dos de la cuillère.
     Avant qu'il durcisse, poser sur chaque disque quelques amandes effilées, une ou deux noisettes et quelques raisins secs (30 g de chacun au total).
     Laisser durcir 30 minutes au frais.
     Décoller les mendiants et les garder dans une boîte au frais.`,
  ),

  // ---------------------------------------------------------------- protéinés
  recipe(
    'Mousse de fromage blanc aux fruits rouges',
    '🍓 dessert 15 facile 1 sans-cuisson 4',
    'Fromage blanc 400, Œuf 2, Miel 40, Fruits rouges surgelés 200',
    `Faire décongeler les 200 g de fruits rouges dans une passoire au-dessus d'un bol, pour qu'ils perdent leur jus.
     Séparer les blancs des jaunes des 2 œufs (garder les jaunes pour autre chose).
     Monter les blancs en neige ferme au batteur.
     Dans un saladier, mélanger les 400 g de fromage blanc avec les 40 g de miel.
     Incorporer les blancs délicatement à la spatule, en soulevant la masse.
     Dans 4 verres, alterner une couche de mousse et une couche de fruits rouges, deux fois.
     Réfrigérer au moins 30 minutes et servir frais.`,
  ),
  recipe(
    'Gâteau protéiné au yaourt grec & citron',
    '🍋 dessert 45 facile 1 four 6',
    'Yaourt grec 300, Œuf 4, Flocons d\'avoine 100, Miel 60, Citron 1, Levure chimique 1',
    `Préchauffer le four à 180 °C. Tapisser un moule de 20 cm de papier cuisson.
     Mixer les 100 g de flocons d'avoine en farine fine.
     Laver le citron et râper son zeste.
     Dans un saladier, fouetter les 300 g de yaourt grec avec les 4 œufs, les 60 g de miel et le zeste.
     Ajouter la farine d'avoine et le sachet de levure, et mélanger jusqu'à ce que ce soit lisse.
     Verser dans le moule.
     Cuire 35 minutes : le gâteau doit être doré et la lame ressortir sèche.
     Laisser refroidir avant de démouler. Il se garde 3 jours au frais.`,
  ),
  recipe(
    'Bowl fromage blanc, avoine & kiwi',
    '🥝 dessert 5 facile 1 sans-cuisson 2',
    'Fromage blanc 400, Flocons d\'avoine 60, Noisettes 30, Kiwi 2, Miel 20',
    `Répartir les 400 g de fromage blanc dans deux bols.
     Éplucher les 2 kiwis et les couper en dés d'1 cm.
     Concasser grossièrement les 30 g de noisettes au couteau.
     Parsemer chaque bol de flocons d'avoine (60 g au total), de noisettes et de kiwi.
     Arroser d'un filet de miel (20 g au total) et manger aussitôt, pour que les flocons restent croquants.`,
  ),
  recipe(
    'Brownie protéiné au fromage blanc',
    '🍫 dessert 35 facile 1 four 6',
    'Chocolat noir 100, Fromage blanc 200, Œuf 3, Flocons d\'avoine 60, Cacao en poudre 20, Miel 50',
    `Préchauffer le four à 180 °C. Tapisser un moule carré de 20 cm de papier cuisson.
     Mixer les 60 g de flocons d'avoine en farine fine.
     Faire fondre les 100 g de chocolat au bain-marie ou au micro-ondes, et le laisser tiédir.
     Dans un saladier, fouetter les 200 g de fromage blanc avec les 3 œufs et les 50 g de miel.
     Ajouter le chocolat fondu, puis la farine d'avoine et les 20 g de cacao, et mélanger jusqu'à ce que ce soit lisse.
     Verser dans le moule.
     Cuire 20 minutes : le dessus doit être pris et la lame ressortir légèrement humide.
     Laisser refroidir complètement avant de couper : il se raffermit en refroidissant.`,
  ),
  recipe(
    'Panna cotta légère au fromage blanc',
    '🍮 dessert 20 facile 1 casserole 4',
    'Lait 200, Fromage blanc 300, Miel 40, Gélatine 3, Extrait de vanille, Framboise 150',
    `Faire tremper les 3 feuilles de gélatine 5 minutes dans un bol d'eau froide.
     Dans une casserole, chauffer les 200 ml de lait avec 1 c. à c. d'extrait de vanille et les 40 g de miel, jusqu'à frémissement.
     Hors du feu, essorer la gélatine et l'ajouter en remuant jusqu'à ce qu'elle soit fondue. Laisser tiédir 5 minutes.
     Dans un saladier, fouetter les 300 g de fromage blanc, puis verser le lait tiède en fouettant jusqu'à ce que ce soit lisse.
     Répartir dans 4 verres.
     Réfrigérer au moins 4 heures : elle doit être prise.
     Servir avec les 150 g de framboises par-dessus.`,
  ),
]
