import { recipe } from './dsl'

/** Lot 2 de desserts : pâtisserie de la maison, crèmes, goûters et quelques-uns à l'airfryer. */
export const DESSERTS_2 = [
  recipe(
    'Moelleux au chocolat à l\'airfryer',
    '🍫 dessert 25 facile 1 airfryer 4',
    'Chocolat noir 100, Beurre 70, Sucre 60, Œuf 2, Farine 30',
    `Beurrer généreusement 4 ramequins allant à l'airfryer et les saupoudrer de farine (tapoter pour retirer l'excédent) : ils se démouleront facilement.
     Faire fondre les 100 g de chocolat avec les 70 g de beurre au micro-ondes (1 minute, en remuant toutes les 20 secondes) ou au bain-marie. Mélanger jusqu'à ce que ce soit lisse.
     Ajouter les 60 g de sucre, puis les 2 œufs un à un en mélangeant bien.
     Ajouter les 30 g de farine et mélanger juste ce qu'il faut.
     Répartir la pâte dans les ramequins, aux trois quarts.
     Cuire 8 à 9 minutes à 170 °C à l'airfryer : le dessus doit être pris et le cœur encore coulant (le centre bouge quand on secoue le ramequin).
     Laisser tiédir 2 minutes, passer une lame le long des bords et retourner sur une assiette.`,
  ),
  recipe(
    'Bananes rôties au miel & à la cannelle',
    '🍌 dessert 15 facile 1 airfryer,four 2',
    'Banane 2, Miel 20, Cannelle, Beurre 10, Fromage blanc 100',
    `Préchauffer l'airfryer à 180 °C (ou le four à 200 °C).
     Couper les 2 bananes en deux dans la longueur, sans les éplucher : la peau les protège et sert de barquette.
     Les poser face coupée vers le haut dans le panier (ou sur une plaque).
     Arroser de 20 g de miel, saupoudrer de cannelle et parsemer de 10 g de beurre en petites noisettes.
     Cuire 8 minutes à l'airfryer (12 minutes au four) : la chair doit être fondante et caramélisée.
     Servir dans leur peau avec les 100 g de fromage blanc.`,
  ),
  recipe(
    'Crème brûlée',
    '🍮 dessert 60 moyen 2 casserole,four 4',
    'Crème liquide 400, Œuf 4, Sucre 80, Sucre roux 40, Extrait de vanille',
    `Préchauffer le four à 100 °C.
     Dans une casserole, chauffer les 400 ml de crème liquide avec 1 c. à c. d'extrait de vanille jusqu'à frémissement, sans bouillir.
     Séparer les œufs et garder les 4 jaunes. Les fouetter avec les 80 g de sucre jusqu'à ce que le mélange blanchisse, sans le faire mousser.
     Verser la crème chaude sur les jaunes en filet, en fouettant doucement.
     Laisser reposer 5 minutes et retirer la mousse en surface à la cuillère.
     Répartir dans 4 plats peu profonds et cuire 50 minutes : la crème doit être prise sur les bords et trembloter au centre.
     Laisser refroidir, puis réfrigérer au moins 3 heures.
     Au moment de servir, saupoudrer chaque crème d'une fine couche de sucre roux (40 g au total) et la passer 2 minutes sous le gril du four, très près de la résistance, en surveillant : le sucre doit fondre et caraméliser.`,
  ),
  recipe(
    'Crème caramel',
    '🍮 dessert 60 moyen 1 four,casserole 6',
    'Lait 500, Œuf 4, Sucre 150, Extrait de vanille',
    `Préchauffer le four à 160 °C et faire chauffer de l'eau dans une bouilloire.
     Caramel : dans une petite casserole, chauffer 80 g de sucre avec 2 c. à s. d'eau à feu moyen, sans remuer, en secouant juste la casserole. En 5 minutes il devient un caramel ambré.
     Le verser aussitôt au fond de 6 ramequins en les inclinant pour napper le fond (attention, il est brûlant).
     Chauffer les 500 ml de lait avec 1 c. à c. d'extrait de vanille jusqu'à frémissement.
     Battre les 4 œufs avec les 70 g de sucre restants, puis verser le lait chaud dessus en fouettant doucement.
     Remplir les ramequins et les poser dans un plat. Verser l'eau chaude dans le plat jusqu'à mi-hauteur (bain-marie).
     Cuire 40 minutes : la crème doit être prise et trembloter légèrement au centre.
     Laisser refroidir, puis réfrigérer 4 heures. Pour démouler, passer une lame le long du bord et retourner sur une assiette : le caramel coule en sauce.`,
  ),
  recipe(
    'Panna cotta & coulis de fruits rouges',
    '🍓 dessert 20 facile 2 casserole 4',
    'Crème liquide 500, Sucre 60, Gélatine 3, Extrait de vanille, Fruits rouges surgelés 200, Sucre glace 30',
    `Faire tremper les 3 feuilles de gélatine 5 minutes dans un bol d'eau froide : elles deviennent molles.
     Dans une casserole, chauffer les 500 ml de crème liquide avec les 60 g de sucre et 1 c. à c. d'extrait de vanille, en remuant, jusqu'à frémissement. Ne pas faire bouillir.
     Hors du feu, essorer la gélatine entre les mains et l'ajouter à la crème chaude en remuant jusqu'à ce qu'elle soit fondue.
     Répartir dans 4 verres et laisser tiédir, puis réfrigérer au moins 4 heures : elle doit être prise et trembler quand on bouge le verre.
     Coulis : faire décongeler les 200 g de fruits rouges, puis les mixer avec les 30 g de sucre glace. Passer au tamis pour retirer les graines si on le souhaite.
     Napper chaque panna cotta de coulis au moment de servir.`,
  ),
  recipe(
    'Île flottante',
    '☁️ dessert 40 moyen 1 casserole 4',
    'Lait 500, Œuf 4, Sucre 120, Extrait de vanille, Amandes effilées 20',
    `Séparer les blancs des jaunes des 4 œufs.
     Crème anglaise : chauffer les 500 ml de lait avec 1 c. à c. d'extrait de vanille jusqu'à frémissement. Fouetter les 4 jaunes avec 60 g de sucre jusqu'à ce qu'ils blanchissent.
     Verser le lait chaud sur les jaunes en fouettant, puis remettre le tout dans la casserole à feu doux.
     Cuire en remuant sans arrêt avec une cuillère en bois, en traçant des 8, sans jamais faire bouillir : la crème est prête quand elle nappe la cuillère et qu'un trait de doigt reste net (5 à 8 minutes). La verser aussitôt dans un saladier froid et réfrigérer.
     Monter les blancs en neige ferme, en ajoutant 20 g de sucre à la fin.
     Porter une casserole d'eau à frémissement. Former des grosses quenelles de blanc avec deux cuillères et les pocher 1 minute par face. Les égoutter sur un torchon.
     Caramel : chauffer les 40 g de sucre restants avec 1 c. à s. d'eau dans une petite casserole jusqu'à ce qu'il soit ambré.
     Verser la crème dans des assiettes creuses, poser les blancs, filer de caramel à la cuillère et parsemer des 20 g d'amandes effilées grillées à sec.`,
  ),
  recipe(
    'Tarte tatin',
    '🍏 dessert 75 moyen 1 four,poele 6',
    'Pomme 7, Sucre 120, Beurre 70, Pâte feuilletée 1',
    `Préchauffer le four à 200 °C.
     Éplucher les 7 pommes, les couper en quatre et retirer le cœur.
     Dans une poêle de 24 cm allant au four, faire fondre les 70 g de beurre avec les 120 g de sucre à feu moyen, sans remuer, en secouant la poêle : en 6 à 8 minutes, il devient un caramel blond.
     Y serrer les quartiers de pommes debout, bien serrés (ils réduisent à la cuisson).
     Cuire 15 minutes à feu moyen : les pommes doivent commencer à caraméliser par en dessous.
     Couvrir de la pâte feuilletée en rentrant les bords à l'intérieur de la poêle, contre les pommes. La piquer à la fourchette.
     Enfourner 30 minutes : la pâte doit être gonflée et dorée.
     Laisser tiédir 10 minutes, poser un plat sur la poêle et retourner d'un coup sec (avec des gants). Recoller les pommes qui seraient restées dans la poêle.`,
  ),
  recipe(
    'Tarte aux fraises',
    '🍓 dessert 60 moyen 2 four,casserole 6',
    'Pâte sablée 1, Fraise 500, Lait 400, Œuf 3, Sucre 80, Maïzena 40, Extrait de vanille, Confiture 30',
    `Préchauffer le four à 180 °C.
     Dérouler la pâte sablée dans un moule avec son papier, la piquer, la couvrir de papier cuisson et de légumes secs, et la cuire à blanc 20 minutes. Retirer les légumes secs et cuire encore 5 minutes. Laisser refroidir.
     Crème pâtissière : chauffer les 400 ml de lait avec 1 c. à c. d'extrait de vanille jusqu'à frémissement.
     Fouetter les 3 œufs avec les 80 g de sucre et les 40 g de maïzena.
     Verser le lait chaud dessus en fouettant, remettre dans la casserole et fouetter sans arrêt à feu moyen 2 à 3 minutes : la crème épaissit d'un coup. La verser dans un plat, filmer au contact et réfrigérer.
     Laver rapidement les 500 g de fraises, les équeuter et les couper en deux.
     Étaler la crème refroidie sur le fond de tarte, et disposer les fraises serrées, pointe vers le haut.
     Chauffer les 30 g de confiture avec 1 c. à s. d'eau et en badigeonner les fraises au pinceau : elles brillent et se gardent mieux.`,
  ),
  recipe(
    'Charlotte aux fraises',
    '🍓 dessert 30 moyen 2 sans-cuisson 6',
    'Biscuits à la cuillère 250, Fraise 500, Mascarpone 250, Crème liquide 200, Sucre glace 70, Sucre 30',
    `Sirop : dissoudre les 30 g de sucre dans 15 cl d'eau chaude du robinet en remuant, puis laisser refroidir.
     Laver rapidement les 500 g de fraises, les équeuter et couper les deux tiers en morceaux. Garder les plus belles entières pour le décor.
     Fouetter les 200 ml de crème liquide bien froide avec les 250 g de mascarpone et les 70 g de sucre glace au batteur, jusqu'à une crème ferme.
     Tremper rapidement chaque biscuit dans le sirop (1 seconde de chaque côté).
     Tapisser le fond et les bords d'un moule à charlotte (ou un saladier) de biscuits, face bombée contre le moule.
     Alterner une couche de crème et une couche de fraises en morceaux, deux fois.
     Couvrir d'une dernière couche de biscuits imbibés, poser une assiette dessus avec un poids pour tasser, et réfrigérer une nuit.
     Démouler en retournant sur un plat et décorer des fraises entières.`,
  ),
  recipe(
    'Far breton aux pruneaux',
    '🍮 dessert 60 facile 1 four 8',
    'Farine 200, Sucre 150, Œuf 4, Lait 750, Beurre 30, Pruneaux 200, Sel',
    `Préchauffer le four à 200 °C. Beurrer généreusement un plat avec les 30 g de beurre.
     Dans un saladier, mélanger les 200 g de farine, les 150 g de sucre et une pincée de sel.
     Ajouter les 4 œufs un à un en fouettant, puis verser les 750 ml de lait petit à petit en fouettant toujours : la pâte doit être lisse et liquide, comme une pâte à crêpes.
     Répartir les 200 g de pruneaux dans le plat.
     Verser la pâte par-dessus.
     Cuire 10 minutes à 200 °C, puis baisser à 180 °C et cuire encore 40 minutes : le far doit être gonflé et bien doré.
     Laisser refroidir : il dégonfle et se tient. Il est meilleur froid, coupé en parts.`,
  ),
  recipe(
    'Quatre-quarts',
    '🍰 dessert 55 facile 1 four 8',
    'Œuf 4, Sucre 200, Farine 200, Beurre 200, Levure chimique 0.5, Citron 1',
    `Préchauffer le four à 180 °C. Beurrer un moule à cake.
     Peser les 4 œufs dans leur coquille : il faut le même poids de sucre, de farine et de beurre (environ 200 g chacun).
     Faire fondre le beurre et le laisser tiédir.
     Fouetter les œufs avec le sucre 3 minutes : le mélange doit blanchir et doubler de volume.
     Ajouter le beurre fondu tiède et le zeste râpé du citron.
     Incorporer la farine et la demi-cuillère de levure en pluie, en mélangeant juste ce qu'il faut.
     Verser dans le moule et cuire 40 minutes : le gâteau doit être doré et la lame d'un couteau ressortir sèche.
     Laisser tiédir 10 minutes avant de démouler.`,
  ),
  recipe(
    'Marbré chocolat-vanille',
    '🍰 dessert 60 facile 1 four 8',
    'Beurre 180, Sucre 180, Œuf 4, Farine 200, Levure chimique 1, Cacao en poudre 25, Extrait de vanille',
    `Préchauffer le four à 180 °C. Beurrer un moule à cake.
     Sortir les 180 g de beurre à l'avance pour qu'il soit mou.
     Mélanger le beurre et les 180 g de sucre à la spatule jusqu'à une crème.
     Ajouter les 4 œufs un à un, puis les 200 g de farine et le sachet de levure.
     Partager la pâte en deux. Ajouter 1 c. à c. d'extrait de vanille dans une moitié, et les 25 g de cacao dans l'autre.
     Verser dans le moule en alternant des cuillerées de pâte vanille et de pâte chocolat.
     Passer la lame d'un couteau dans la pâte en traçant quelques boucles : c'est ce qui crée le marbrage. Ne pas trop mélanger.
     Cuire 45 minutes : la lame d'un couteau doit ressortir sèche.`,
  ),
  recipe(
    'Cake au citron glacé',
    '🍋 dessert 60 facile 1 four 8',
    'Farine 200, Sucre 180, Œuf 3, Beurre 120, Citron 2, Levure chimique 1, Sucre glace 100',
    `Préchauffer le four à 180 °C. Beurrer un moule à cake.
     Laver les 2 citrons et râper le zeste des deux. Presser le jus de chacun séparément.
     Faire fondre les 120 g de beurre.
     Fouetter les 3 œufs avec les 180 g de sucre 3 minutes : le mélange doit blanchir.
     Ajouter le beurre fondu, les zestes et le jus d'un citron.
     Incorporer les 200 g de farine et le sachet de levure, et mélanger juste ce qu'il faut.
     Verser dans le moule et cuire 45 minutes : la lame d'un couteau doit ressortir sèche. Laisser refroidir complètement.
     Glaçage : mélanger les 100 g de sucre glace avec le jus du second citron, cuillère par cuillère, jusqu'à une pâte épaisse qui coule lentement. L'étaler sur le cake froid et laisser figer 30 minutes.`,
  ),
  recipe(
    'Madeleines',
    '🐚 dessert 40 facile 1 four 6',
    'Œuf 2, Sucre 100, Farine 100, Beurre 100, Levure chimique 0.5, Citron 1, Miel 10',
    `Faire fondre les 100 g de beurre et le laisser tiédir.
     Dans un saladier, fouetter les 2 œufs avec les 100 g de sucre et les 10 g de miel 2 minutes : le mélange doit mousser.
     Ajouter le zeste râpé du citron, puis les 100 g de farine et la demi-cuillère de levure.
     Incorporer le beurre fondu tiède.
     Couvrir et réfrigérer la pâte au moins 1 heure : c'est le choc entre la pâte froide et le four chaud qui donne la bosse.
     Préchauffer le four à 220 °C. Beurrer et fariner les moules à madeleines.
     Remplir chaque empreinte aux trois quarts, sans étaler.
     Cuire 4 minutes à 220 °C, puis baisser à 180 °C et cuire encore 6 minutes : elles doivent être bombées et dorées sur les bords. Démouler aussitôt.`,
  ),
  recipe(
    'Financiers aux amandes',
    '🟨 dessert 30 facile 2 casserole,four 6',
    'Beurre 100, Poudre d\'amande 80, Sucre glace 120, Farine 40, Œuf 3',
    `Préchauffer le four à 200 °C. Beurrer les moules à financiers (ou à muffins).
     Beurre noisette : faire fondre les 100 g de beurre dans une petite casserole à feu moyen, et le laisser cuire 3 à 4 minutes : il mousse, puis devient doré avec une odeur de noisette. Le verser aussitôt dans un bol pour stopper la cuisson et le laisser tiédir.
     Dans un saladier, mélanger les 80 g de poudre d'amande, les 120 g de sucre glace et les 40 g de farine.
     Séparer les œufs et garder les 3 blancs. Les ajouter sans les monter, juste battus à la fourchette, et mélanger.
     Incorporer le beurre noisette tiède : la pâte doit être lisse et brillante.
     Remplir les moules aux trois quarts.
     Cuire 12 minutes : les bords doivent être dorés et le centre moelleux.
     Démouler tiède.`,
  ),
  recipe(
    'Sablés au beurre',
    '🍪 dessert 40 facile 1 four 6',
    'Farine 250, Beurre 150, Sucre 100, Œuf 1, Sucre vanillé 1, Sel',
    `Couper les 150 g de beurre bien froid en dés.
     Dans un saladier, mélanger les 250 g de farine et une pincée de sel, ajouter le beurre et sabler du bout des doigts jusqu'à obtenir une texture de sable fin.
     Ajouter les 100 g de sucre et le sachet de sucre vanillé, puis l'œuf, et mélanger jusqu'à former une boule. Ne pas trop la travailler.
     Former un boudin de 4 cm de diamètre, l'envelopper de film et le réfrigérer 30 minutes : il sera plus facile à couper.
     Préchauffer le four à 180 °C. Couvrir une plaque de papier cuisson.
     Couper le boudin en rondelles d'1 cm et les poser sur la plaque en les espaçant de 2 cm.
     Cuire 12 minutes : les bords doivent juste blondir, le centre rester pâle.
     Laisser refroidir sur la plaque : ils durcissent en refroidissant.`,
  ),
  recipe(
    'Pancakes banane & avoine',
    '🥞 dessert 20 facile 1 poele 2',
    'Banane 1, Œuf 2, Flocons d\'avoine 80, Lait 80, Levure chimique 0.5, Sirop d\'érable 30, Myrtille 80',
    `Éplucher la banane et la couper en morceaux.
     Mixer la banane avec les 2 œufs, les 80 g de flocons d'avoine, les 80 ml de lait et la demi-cuillère de levure jusqu'à une pâte lisse et épaisse.
     Laisser reposer 5 minutes : les flocons gonflent.
     Chauffer une poêle à feu moyen et l'huiler très légèrement avec un papier.
     Verser des petites louches de pâte (8 cm) et cuire 2 minutes : quand des bulles apparaissent, retourner délicatement.
     Cuire 1 à 2 minutes de l'autre côté : ils doivent être dorés.
     Servir avec les 30 g de sirop d'érable et les 80 g de myrtilles.`,
  ),
  recipe(
    'Compote de pommes maison',
    '🍎 dessert 30 facile 1 casserole 4',
    'Pomme 6, Sucre 30, Cannelle, Extrait de vanille',
    `Éplucher les 6 pommes, les couper en quatre, retirer le cœur et les couper en morceaux de 2 cm.
     Les mettre dans une casserole avec 5 cl d'eau, les 30 g de sucre et 1 c. à c. d'extrait de vanille.
     Couvrir et cuire 20 minutes à feu doux en remuant de temps en temps : les pommes doivent se défaire.
     Les écraser à la fourchette pour une compote rustique, ou les mixer pour une compote lisse.
     Ajouter une pincée de cannelle et servir tiède ou froide. Elle se garde 4 jours au frais.`,
  ),
  recipe(
    'Verrines fraises & mascarpone',
    '🍓 dessert 15 facile 2 sans-cuisson 4',
    'Fraise 300, Mascarpone 200, Crème liquide 100, Sucre glace 40, Spéculoos 60, Menthe 1',
    `Fouetter les 200 g de mascarpone avec les 100 ml de crème liquide bien froide et les 40 g de sucre glace au batteur, jusqu'à une crème ferme qui tient au fouet.
     Laver rapidement les 300 g de fraises, les équeuter et les couper en petits dés.
     Émietter les 60 g de spéculoos à la main.
     Répartir la moitié des spéculoos au fond de 4 verres.
     Alterner une couche de crème et une couche de fraises, deux fois.
     Finir par quelques miettes de spéculoos et une feuille de menthe.
     Réserver au frais jusqu'au moment de servir (au moins 30 minutes).`,
  ),
  recipe(
    'Salade d\'agrumes à la menthe',
    '🍊 dessert 15 facile 1 sans-cuisson 4',
    'Orange 3, Clémentine 4, Kiwi 2, Menthe 1, Miel 20',
    `Peler les 3 oranges à vif : couper le haut et le bas, poser l'orange à plat et retirer la peau et la peau blanche au couteau en suivant la courbe.
     Les couper en rondelles de 5 mm au-dessus d'un saladier pour récupérer le jus.
     Éplucher les 4 clémentines et séparer les quartiers.
     Éplucher les 2 kiwis et les couper en rondelles.
     Mélanger le jus récupéré avec les 20 g de miel.
     Disposer les fruits dans un plat, arroser du jus au miel et parsemer de menthe ciselée.
     Réserver au frais 30 minutes avant de servir.`,
  ),
  recipe(
    'Crumble poires & chocolat',
    '🍐 dessert 45 facile 1 four 4',
    'Poire 4, Chocolat noir 60, Farine 100, Beurre 80, Sucre roux 80, Poudre d\'amande 30',
    `Préchauffer le four à 180 °C.
     Éplucher les 4 poires, retirer le cœur et les couper en dés de 2 cm.
     Hacher grossièrement les 60 g de chocolat au couteau.
     Mélanger poires et chocolat dans un plat à gratin.
     Couper les 80 g de beurre froid en dés. Dans un saladier, mélanger les 100 g de farine, les 30 g de poudre d'amande et les 80 g de sucre roux, ajouter le beurre et sabler du bout des doigts jusqu'à obtenir de grosses miettes.
     Répartir les miettes sur les fruits sans tasser.
     Cuire 30 minutes : le dessus doit être doré et le chocolat fondu entre les poires.
     Servir tiède.`,
  ),
  recipe(
    'Gâteau aux carottes',
    '🥕 dessert 70 facile 2 four 8',
    'Carotte 3, Farine 200, Sucre roux 150, Œuf 3, Huile de tournesol 150, Levure chimique 1, Cannelle, Noix 60, Fromage frais 150, Sucre glace 60',
    `Préchauffer le four à 180 °C. Beurrer un moule de 22 cm.
     Éplucher les 3 carottes et les râper finement.
     Dans un saladier, fouetter les 3 œufs avec les 150 g de sucre roux, puis ajouter les 150 ml d'huile.
     Incorporer les 200 g de farine, le sachet de levure et 2 c. à c. de cannelle.
     Ajouter les carottes râpées et les 60 g de noix concassées.
     Verser dans le moule et cuire 45 minutes : la lame d'un couteau doit ressortir sèche.
     Laisser refroidir complètement : le glaçage fondrait sur un gâteau chaud.
     Glaçage : fouetter les 150 g de fromage frais avec les 60 g de sucre glace jusqu'à ce que ce soit lisse, et l'étaler sur le dessus.`,
  ),
  recipe(
    'Galette des rois à la frangipane',
    '👑 dessert 60 moyen 2 four 8',
    'Pâte feuilletée 2, Poudre d\'amande 125, Beurre 100, Sucre 100, Œuf 3',
    `Préchauffer le four à 200 °C. Sortir les 100 g de beurre à l'avance pour qu'il soit mou.
     Frangipane : mélanger le beurre mou et les 100 g de sucre, puis ajouter les 125 g de poudre d'amande et 2 œufs. Mélanger jusqu'à ce que ce soit lisse.
     Dérouler une pâte feuilletée sur une plaque couverte de papier cuisson.
     Étaler la frangipane au centre en laissant 2 cm de bord libre, et y cacher la fève.
     Badigeonner le bord d'un peu d'eau, couvrir de la seconde pâte et souder les bords en appuyant fort.
     Séparer le dernier œuf et badigeonner le dessus du jaune battu. Tracer des arcs avec la pointe d'un couteau, sans percer la pâte, et faire un petit trou au centre pour laisser s'échapper la vapeur.
     Cuire 30 minutes : la galette doit être gonflée et bien dorée.
     Servir tiède.`,
  ),
  recipe(
    'Rochers à la noix de coco',
    '🥥 dessert 30 facile 1 four 6',
    'Noix de coco râpée 200, Sucre 120, Œuf 3',
    `Préchauffer le four à 180 °C. Couvrir une plaque de papier cuisson.
     Séparer les œufs et garder les 3 blancs.
     Dans un saladier, mélanger les 200 g de noix de coco râpée, les 120 g de sucre et les blancs non montés, juste battus à la fourchette.
     Laisser reposer 5 minutes : la noix de coco s'imbibe.
     Former des petits dômes de la taille d'une noix avec les doigts mouillés, en les pinçant en pointe sur le dessus.
     Les poser sur la plaque.
     Cuire 15 minutes : la pointe et la base doivent dorer, l'intérieur rester moelleux.
     Laisser refroidir sur la plaque.`,
  ),
  recipe(
    'Semoule au lait & caramel',
    '🍮 dessert 25 facile 1 casserole 4',
    'Lait 750, Semoule 80, Sucre 120, Extrait de vanille, Raisins secs 30',
    `Caramel : dans une petite casserole, chauffer 60 g de sucre avec 2 c. à s. d'eau à feu moyen, sans remuer, jusqu'à ce qu'il soit ambré (5 minutes). Le verser aussitôt au fond de 4 ramequins.
     Dans une casserole, porter les 750 ml de lait à ébullition avec 1 c. à c. d'extrait de vanille et les 60 g de sucre restants.
     Verser les 80 g de semoule en pluie en fouettant pour éviter les grumeaux.
     Cuire 8 minutes à feu doux en remuant sans arrêt : la semoule doit épaissir.
     Ajouter les 30 g de raisins secs.
     Répartir dans les ramequins sur le caramel et laisser refroidir, puis réfrigérer au moins 2 heures.
     Passer une lame le long du bord et démouler sur une assiette.`,
  ),
  recipe(
    'Crème dessert au chocolat',
    '🍫 dessert 20 facile 1 casserole 4',
    'Lait 500, Chocolat noir 100, Sucre 40, Maïzena 30, Œuf 1',
    `Dans un bol, délayer les 30 g de maïzena avec 5 c. à s. de lait froid, les 40 g de sucre et l'œuf, jusqu'à ce que ce soit lisse.
     Dans une casserole, chauffer le reste du lait avec les 100 g de chocolat en morceaux, en remuant, jusqu'à ce que le chocolat soit fondu et que le lait frémisse.
     Verser le lait chocolaté sur le mélange à la maïzena en fouettant.
     Remettre le tout dans la casserole à feu moyen et fouetter sans arrêt 2 à 3 minutes : la crème épaissit et nappe la cuillère.
     Répartir aussitôt dans 4 pots.
     Laisser refroidir, puis réfrigérer au moins 2 heures.`,
  ),
  recipe(
    'Tarte au chocolat',
    '🍫 dessert 50 facile 2 casserole,four 8',
    'Pâte sablée 1, Chocolat noir 200, Crème liquide 200, Lait 100, Œuf 2, Sucre 30',
    `Préchauffer le four à 180 °C.
     Dérouler la pâte sablée dans un moule avec son papier, la piquer, la couvrir de papier cuisson et de légumes secs, et la cuire à blanc 20 minutes. Retirer les légumes secs et cuire encore 5 minutes. Baisser le four à 150 °C.
     Casser les 200 g de chocolat en petits morceaux dans un saladier.
     Dans une casserole, porter les 200 ml de crème et les 100 ml de lait à ébullition, puis les verser sur le chocolat.
     Attendre 1 minute, puis mélanger du centre vers l'extérieur jusqu'à obtenir une crème lisse et brillante.
     Battre les 2 œufs avec les 30 g de sucre et les incorporer.
     Verser sur le fond de tarte.
     Cuire 15 minutes à 150 °C : les bords doivent être pris et le centre encore tremblotant. Laisser refroidir au moins 1 heure avant de couper.`,
  ),
]
