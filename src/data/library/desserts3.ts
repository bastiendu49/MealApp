import { recipe } from './dsl'

/** Lot 3 de desserts : desserts protéinés pour le sport, puis fruits, goûters et classiques. */
export const DESSERTS_3 = [
  // ---------------------------------------------------------------- protéinés
  recipe(
    'Overnight oats fruits rouges & yaourt grec',
    '🥣 dessert 10 facile 1 sans-cuisson 2',
    'Flocons d\'avoine 100, Yaourt grec 200, Lait 150, Fruits rouges surgelés 150, Miel 20, Graines de sésame 10',
    `La veille au soir, dans deux bocaux ou deux bols, répartir les 100 g de flocons d'avoine.
     Ajouter dans chacun la moitié des 200 g de yaourt grec, des 150 ml de lait et des 20 g de miel.
     Mélanger bien avec une cuillère jusqu'à ce que tous les flocons soient imbibés.
     Ajouter les 150 g de fruits rouges encore surgelés par-dessus, sans mélanger : ils décongèlent pendant la nuit et parfument le dessus.
     Fermer et réfrigérer toute la nuit (au moins 6 heures) : les flocons gonflent et la texture devient crémeuse.
     Le matin, parsemer des 10 g de graines de sésame et manger froid. Ajouter un peu de lait si c'est trop épais.`,
  ),
  recipe(
    'Fromage blanc protéiné, banane & beurre de cacahuète',
    '🍌 dessert 5 facile 1 sans-cuisson 2',
    'Fromage blanc 400, Banane 2, Beurre de cacahuète 30, Miel 15, Flocons d\'avoine 40',
    `Répartir les 400 g de fromage blanc dans deux bols.
     Éplucher les 2 bananes et les couper en rondelles de 5 mm, puis les disposer sur le fromage blanc.
     Parsemer des 40 g de flocons d'avoine.
     Tiédir les 30 g de beurre de cacahuète 10 secondes au micro-ondes : il devient fluide et se verse en filet.
     Napper chaque bol de beurre de cacahuète et d'un filet de miel (15 g au total).`,
  ),
  recipe(
    'Pancakes protéinés au fromage blanc',
    '🥞 dessert 20 facile 1 poele 2',
    'Flocons d\'avoine 80, Fromage blanc 200, Œuf 3, Banane 1, Levure chimique 0.5, Myrtille 100, Miel 15',
    `Éplucher la banane et la couper en morceaux.
     Mixer les 80 g de flocons d'avoine, les 200 g de fromage blanc, les 3 œufs, la banane et la demi-cuillère de levure jusqu'à une pâte lisse et épaisse.
     Laisser reposer 5 minutes : les flocons gonflent.
     Chauffer une poêle à feu moyen et l'huiler très légèrement avec un papier.
     Verser des petites louches de pâte (8 cm) et cuire 2 minutes : quand des bulles apparaissent, retourner délicatement.
     Cuire 1 à 2 minutes de l'autre côté : ils doivent être dorés et gonflés.
     Servir avec les 100 g de myrtilles et un filet de miel (15 g).`,
  ),
  recipe(
    'Cheesecake protéiné au four',
    '🍰 dessert 60 moyen 1 four 6',
    'Fromage blanc 500, Œuf 3, Maïzena 30, Miel 60, Citron 1, Flocons d\'avoine 80, Beurre 30, Extrait de vanille',
    `Préchauffer le four à 160 °C. Tapisser le fond d'un moule à charnière de 20 cm de papier cuisson.
     Mixer les 80 g de flocons d'avoine en poudre grossière, puis les mélanger avec les 30 g de beurre fondu.
     Tasser ce mélange au fond du moule avec le dos d'une cuillère.
     Dans un saladier, fouetter les 500 g de fromage blanc (bien égoutté) avec les 3 œufs, les 30 g de maïzena, les 60 g de miel, le zeste râpé du citron et 1 c. à c. d'extrait de vanille, jusqu'à ce que ce soit lisse.
     Verser sur le fond.
     Cuire 45 minutes : les bords doivent être pris et le centre encore légèrement tremblotant.
     Éteindre le four et laisser refroidir le cheesecake dedans, porte entrouverte : il ne se fendra pas.
     Réfrigérer au moins 4 heures avant de démouler.`,
  ),
  recipe(
    'Mousse au chocolat protéinée au yaourt grec',
    '🍫 dessert 15 facile 1 casserole 4',
    'Chocolat noir 120, Yaourt grec 400, Miel 20, Cacao en poudre 10',
    `Casser les 120 g de chocolat en morceaux et le faire fondre au bain-marie (un bol posé sur une casserole d'eau frémissante) ou au micro-ondes par tranches de 20 secondes en remuant.
     Le laisser tiédir 5 minutes : trop chaud, il ferait trancher le yaourt.
     Dans un saladier, fouetter les 400 g de yaourt grec avec les 20 g de miel.
     Verser le chocolat tiède en filet en fouettant vivement : le mélange doit devenir lisse et mousseux.
     Répartir dans 4 verres et réfrigérer au moins 2 heures : la mousse se raffermit.
     Saupoudrer des 10 g de cacao au moment de servir.`,
  ),
  recipe(
    'Porridge chaud pomme-cannelle',
    '🍎 dessert 10 facile 1 casserole 2',
    'Flocons d\'avoine 100, Lait 400, Pomme 1, Cannelle, Miel 20, Noix 20, Yaourt grec 100',
    `Dans une casserole, verser les 100 g de flocons d'avoine et les 400 ml de lait.
     Porter à frémissement à feu moyen, puis cuire 5 minutes en remuant souvent : le porridge doit épaissir et devenir crémeux.
     Pendant ce temps, laver la pomme, retirer le cœur et la râper avec la peau.
     Ajouter la pomme râpée et une bonne pincée de cannelle, et cuire encore 1 minute.
     Répartir dans deux bols.
     Ajouter une cuillère de yaourt grec (100 g au total), un filet de miel (20 g) et les 20 g de noix concassées.`,
  ),
  recipe(
    'Muffins protéinés banane & myrtilles',
    '🧁 dessert 30 facile 1 four,airfryer 6',
    'Flocons d\'avoine 150, Banane 2, Œuf 3, Fromage blanc 150, Levure chimique 1, Myrtille 100, Miel 30',
    `Préchauffer le four à 180 °C (ou l'airfryer à 160 °C). Poser des caissettes en papier dans un moule à muffins.
     Éplucher les 2 bananes et les couper en morceaux.
     Mixer les 150 g de flocons d'avoine, les bananes, les 3 œufs, les 150 g de fromage blanc, le sachet de levure et les 30 g de miel jusqu'à une pâte lisse.
     Ajouter les 100 g de myrtilles à la cuillère, sans mixer.
     Remplir les caissettes aux trois quarts.
     Cuire 20 minutes au four (14 minutes à l'airfryer) : les muffins doivent être dorés et la lame d'un couteau ressortir sèche.
     Laisser tiédir avant de démouler. Ils se gardent 3 jours au frais.`,
  ),
  recipe(
    'Bowl yaourt grec, granola maison & fruits',
    '🥣 dessert 25 facile 1 four 4',
    'Yaourt grec 600, Flocons d\'avoine 120, Noisettes 40, Miel 40, Huile de tournesol 20, Fraise 200, Kiwi 2',
    `Préchauffer le four à 170 °C. Couvrir une plaque de papier cuisson.
     Concasser grossièrement les 40 g de noisettes au couteau.
     Dans un saladier, mélanger les 120 g de flocons d'avoine, les noisettes, les 40 g de miel et les 20 ml d'huile jusqu'à ce que tout soit enrobé.
     Étaler sur la plaque en couche fine.
     Cuire 15 minutes en remuant à mi-cuisson : le granola doit être doré. Surveiller la fin, il brûle vite.
     Le laisser refroidir complètement sur la plaque : il devient croustillant en refroidissant.
     Laver et équeuter les 200 g de fraises et les couper en deux. Éplucher les 2 kiwis et les couper en rondelles.
     Répartir les 600 g de yaourt grec dans 4 bols, et ajouter les fruits et le granola. Le reste de granola se garde 2 semaines dans un bocal.`,
  ),
  recipe(
    'Clafoutis protéiné aux cerises',
    '🍒 dessert 45 facile 1 four 4',
    'Cerise 400, Œuf 4, Fromage blanc 250, Maïzena 30, Miel 40, Extrait de vanille',
    `Préchauffer le four à 180 °C. Huiler légèrement un plat à gratin.
     Laver et équeuter les 400 g de cerises, et les répartir dans le plat.
     Dans un saladier, fouetter les 4 œufs avec les 250 g de fromage blanc, les 30 g de maïzena, les 40 g de miel et 1 c. à c. d'extrait de vanille jusqu'à ce que ce soit lisse.
     Verser sur les cerises.
     Cuire 35 minutes : le clafoutis doit être gonflé, doré et pris au centre.
     Servir tiède ou froid.`,
  ),
  recipe(
    'Energy balls avoine, cacahuète & chocolat',
    '⚡ dessert 15 facile 1 sans-cuisson 6',
    'Flocons d\'avoine 120, Beurre de cacahuète 100, Miel 50, Pépites de chocolat 40, Graines de sésame 15',
    `Dans un saladier, mélanger les 120 g de flocons d'avoine, les 100 g de beurre de cacahuète et les 50 g de miel avec une cuillère, puis avec les mains, jusqu'à une pâte qui se tient.
     Ajouter les 40 g de pépites de chocolat et les 15 g de graines de sésame et mélanger.
     Si la pâte est trop sèche, ajouter une cuillère de beurre de cacahuète ; si elle colle trop, quelques flocons.
     Prélever des portions de la taille d'une noix et les rouler entre les paumes en boules bien serrées.
     Les poser sur une assiette et réfrigérer 30 minutes : elles se raffermissent.
     Elles se gardent une semaine au frais dans une boîte.`,
  ),
  recipe(
    'Riz au lait protéiné',
    '🍚 dessert 40 facile 1 casserole 4',
    'Riz rond 100, Lait 800, Fromage blanc 200, Miel 40, Extrait de vanille, Cannelle',
    `Rincer rapidement les 100 g de riz rond.
     Dans une casserole à fond épais, porter les 800 ml de lait à frémissement avec 1 c. à c. d'extrait de vanille.
     Verser le riz et cuire 35 minutes à feu très doux, à petits frémissements, en remuant toutes les 2 à 3 minutes et en raclant le fond.
     Le riz est prêt quand il est tendre et que le lait a épaissi.
     Laisser tiédir 10 minutes : le fromage blanc ne doit pas cuire.
     Incorporer les 200 g de fromage blanc et les 40 g de miel.
     Répartir dans des bols et servir tiède ou froid avec une pincée de cannelle.`,
  ),
  recipe(
    'Crêpes protéinées à l\'avoine',
    '🥞 dessert 20 facile 1 poele 2',
    'Flocons d\'avoine 80, Œuf 3, Lait 200, Fromage blanc 100, Banane 1, Miel 15',
    `Mixer les 80 g de flocons d'avoine, les 3 œufs, les 200 ml de lait et une pincée de sel jusqu'à une pâte bien lisse et fluide.
     Laisser reposer 10 minutes. Ajouter un peu de lait si elle a trop épaissi.
     Chauffer une poêle antiadhésive à feu moyen et l'huiler très légèrement avec un papier.
     Verser une petite louche de pâte et incliner la poêle pour l'étaler en couche fine.
     Cuire 1 min 30 : quand les bords se décollent, retourner et cuire 1 minute.
     Éplucher la banane et la couper en rondelles.
     Garnir chaque crêpe de fromage blanc (100 g au total), de banane et d'un filet de miel, puis la plier en quatre.`,
  ),

  // ---------------------------------------------------------------- fruits & légers
  recipe(
    'Fraises au mascarpone & basilic',
    '🍓 dessert 10 facile 2 sans-cuisson 4',
    'Fraise 400, Mascarpone 150, Yaourt grec 100, Sucre glace 30, Basilic 1, Citron 0.5',
    `Laver rapidement les 400 g de fraises, les équeuter et les couper en quatre.
     Ciseler finement quelques feuilles de basilic.
     Mélanger les fraises avec le jus du demi-citron et le basilic. Laisser reposer 10 minutes au frais.
     Fouetter les 150 g de mascarpone avec les 100 g de yaourt grec et les 30 g de sucre glace jusqu'à une crème lisse et souple.
     Répartir la crème dans 4 coupes et poser les fraises par-dessus avec leur jus.
     Décorer d'une feuille de basilic.`,
  ),
  recipe(
    'Ananas rôti à la vanille',
    '🍍 dessert 20 facile 1 poele,airfryer 4',
    'Ananas 1, Beurre 20, Sucre roux 30, Extrait de vanille, Fromage blanc 200',
    `Couper le haut et la base de l'ananas, retirer l'écorce au couteau en suivant la courbe, puis enlever les petits points noirs.
     Le couper en tranches épaisses de 1,5 cm et retirer le cœur dur au centre avec un petit emporte-pièce ou un couteau.
     Faire fondre les 20 g de beurre avec les 30 g de sucre roux dans une poêle à feu moyen.
     Dorer les tranches 3 minutes par face : elles doivent être caramélisées. (À l'airfryer : badigeonner de beurre fondu et de sucre et cuire 10 minutes à 200 °C.)
     Ajouter 1 c. à c. d'extrait de vanille dans la poêle et napper les tranches du jus.
     Servir tiède avec les 200 g de fromage blanc.`,
  ),
  recipe(
    'Poires rôties au miel & noix',
    '🍐 dessert 30 facile 1 four,airfryer 4',
    'Poire 4, Miel 30, Noix 40, Beurre 15, Yaourt grec 150, Cannelle',
    `Préchauffer le four à 190 °C (ou l'airfryer).
     Couper les 4 poires en deux dans la longueur, sans les éplucher, et retirer le cœur avec une petite cuillère pour former un creux.
     Les poser dans un plat, face coupée vers le haut.
     Concasser les 40 g de noix et les répartir dans les creux.
     Arroser de 30 g de miel, saupoudrer de cannelle et poser une petite noisette de beurre sur chaque demi-poire (15 g au total).
     Cuire 20 minutes au four (14 minutes à l'airfryer) : la pointe d'un couteau doit s'enfoncer facilement.
     Servir tiède avec les 150 g de yaourt grec.`,
  ),
  recipe(
    'Soupe de fraises à la menthe',
    '🍓 dessert 15 facile 1 sans-cuisson 4',
    'Fraise 500, Sucre 40, Citron 1, Menthe 1',
    `Laver rapidement les 500 g de fraises et les équeuter.
     Mixer la moitié des fraises avec les 40 g de sucre et le jus du citron jusqu'à un coulis lisse.
     Couper le reste des fraises en quatre et les ajouter au coulis.
     Réfrigérer au moins 30 minutes : la soupe doit être servie bien froide.
     Répartir dans des assiettes creuses et parsemer de menthe ciselée.`,
  ),
  recipe(
    'Brochettes de fruits & chocolat fondu',
    '🍫 dessert 15 facile 1 casserole 4',
    'Fraise 200, Banane 2, Kiwi 2, Ananas 0.5, Chocolat noir 100, Crème liquide 50',
    `Laver et équeuter les 200 g de fraises. Éplucher les 2 bananes et les 2 kiwis. Retirer l'écorce du demi-ananas.
     Couper tous les fruits en morceaux de 2 à 3 cm.
     Les enfiler sur des piques en alternant les couleurs.
     Dans une petite casserole, chauffer les 50 ml de crème liquide jusqu'à frémissement, couper le feu et ajouter les 100 g de chocolat en morceaux.
     Attendre 1 minute puis mélanger jusqu'à une sauce lisse et brillante.
     Servir les brochettes avec le chocolat chaud à part, pour les tremper, ou les napper en filet.`,
  ),
  recipe(
    'Melon & pêches à la menthe',
    '🍈 dessert 10 facile 1 sans-cuisson 4',
    'Melon 1, Pêche 3, Menthe 1, Citron vert 1, Miel 15',
    `Couper le melon en deux, retirer les graines, enlever la peau et couper la chair en cubes de 2 cm.
     Laver les 3 pêches, les couper en deux, retirer le noyau et les couper en quartiers fins.
     Mélanger le jus du citron vert avec les 15 g de miel.
     Arroser les fruits de ce mélange et parsemer de menthe ciselée.
     Réserver au frais au moins 30 minutes : servir très frais.`,
  ),
  recipe(
    'Abricots rôtis au miel & amandes',
    '🍑 dessert 25 facile 1 four 4',
    'Abricot 10, Miel 30, Amandes effilées 30, Beurre 15, Fromage blanc 200',
    `Préchauffer le four à 190 °C.
     Laver les 10 abricots, les couper en deux et retirer le noyau.
     Les disposer dans un plat, face coupée vers le haut, serrés les uns contre les autres.
     Arroser des 30 g de miel et parsemer des 30 g d'amandes effilées.
     Poser les 15 g de beurre en petites noisettes.
     Cuire 15 minutes : les abricots doivent être fondants et les amandes dorées.
     Servir tiède avec les 200 g de fromage blanc.`,
  ),
  recipe(
    'Figues rôties au chèvre frais & miel',
    '🍯 dessert 20 facile 2 four,airfryer 4',
    'Figue 8, Chèvre frais 100, Miel 30, Noix 30, Thym',
    `Préchauffer le four à 190 °C (ou l'airfryer).
     Laver les 8 figues et couper le bout de la queue.
     Les inciser en croix depuis le haut jusqu'à mi-hauteur, puis appuyer à la base pour les ouvrir comme une fleur.
     Glisser une petite cuillerée de chèvre frais au centre de chacune (100 g au total).
     Les poser dans un plat, arroser des 30 g de miel et parsemer de thym.
     Cuire 12 minutes au four (8 minutes à l'airfryer) : les figues doivent être fondantes et le chèvre tiède.
     Parsemer des 30 g de noix concassées et servir aussitôt.`,
  ),
  recipe(
    'Compote pommes-rhubarbe & crumble express',
    '🌿 dessert 30 facile 1 casserole,poele 4',
    'Rhubarbe 400, Pomme 3, Sucre 80, Flocons d\'avoine 60, Beurre 30, Sucre roux 30',
    `Éplucher les tiges de rhubarbe (tirer les fils avec un couteau) et les couper en tronçons de 2 cm. Éplucher les 3 pommes et les couper en dés.
     Les mettre dans une casserole avec les 80 g de sucre et 3 c. à s. d'eau.
     Cuire 15 minutes à feu doux à couvert, en remuant : les fruits doivent se défaire en compote.
     Pendant ce temps, faire fondre les 30 g de beurre dans une poêle à feu moyen. Ajouter les 60 g de flocons d'avoine et les 30 g de sucre roux.
     Faire dorer 5 minutes en remuant sans arrêt : les flocons doivent être blonds et croustillants. Les étaler sur une assiette pour qu'ils refroidissent.
     Servir la compote tiède ou froide, surmontée du crumble croustillant au dernier moment.`,
  ),
  recipe(
    'Clémentines au sirop d\'épices',
    '🍊 dessert 20 facile 1 casserole 4',
    'Clémentine 8, Sucre 80, Cannelle, Badiane, Extrait de vanille',
    `Dans une casserole, mettre 25 cl d'eau, les 80 g de sucre, un bâton (ou une pincée) de cannelle, une étoile de badiane et 1 c. à c. d'extrait de vanille.
     Porter à ébullition et laisser frémir 5 minutes : le sirop doit être légèrement épaissi et parfumé.
     Pendant ce temps, peler les 8 clémentines à vif : couper le haut et le bas, puis retirer la peau et la peau blanche au couteau.
     Les couper en rondelles de 5 mm et les disposer dans un plat creux.
     Verser le sirop tiède sur les fruits (avec les épices).
     Réfrigérer au moins 1 heure avant de servir.`,
  ),

  // ---------------------------------------------------------------- goûters & gâteaux
  recipe(
    'Gâteau au chocolat à la courgette',
    '🍫 dessert 50 facile 1 four 8',
    'Courgette 1, Chocolat noir 150, Œuf 3, Sucre 100, Farine 80, Levure chimique 0.5, Cacao en poudre 20',
    `Préchauffer le four à 180 °C. Tapisser un moule de 20 cm de papier cuisson.
     Laver la courgette et la râper finement, sans l'éplucher. La presser fort dans un torchon pour retirer le maximum d'eau.
     Faire fondre les 150 g de chocolat au bain-marie ou au micro-ondes.
     Dans un saladier, fouetter les 3 œufs avec les 100 g de sucre, puis ajouter le chocolat fondu et la courgette.
     Incorporer les 80 g de farine, les 20 g de cacao et la demi-cuillère de levure.
     Verser dans le moule.
     Cuire 35 minutes : la lame d'un couteau doit ressortir presque sèche. La courgette remplace le beurre et rend le gâteau très moelleux, sans qu'on la sente.
     Laisser refroidir avant de démouler.`,
  ),
  recipe(
    'Cake marbré au yaourt',
    '🍰 dessert 55 facile 1 four 8',
    'Yaourt nature 1, Sucre 150, Farine 220, Œuf 3, Huile de tournesol 80, Levure chimique 1, Cacao en poudre 20',
    `Préchauffer le four à 180 °C. Beurrer un moule à cake.
     Dans un saladier, mélanger le yaourt, les 150 g de sucre et les 3 œufs.
     Ajouter les 80 ml d'huile, puis les 220 g de farine et le sachet de levure, et mélanger jusqu'à une pâte lisse.
     Partager la pâte en deux et ajouter les 20 g de cacao dans une moitié.
     Verser dans le moule en alternant des cuillerées des deux pâtes.
     Passer la lame d'un couteau en traçant quelques boucles pour marbrer, sans trop mélanger.
     Cuire 45 minutes : la lame d'un couteau doit ressortir sèche.`,
  ),
  recipe(
    'Cookies à l\'avoine & raisins',
    '🍪 dessert 25 facile 1 four 6',
    'Flocons d\'avoine 120, Farine 100, Beurre 100, Sucre roux 100, Œuf 1, Raisins secs 60, Cannelle, Levure chimique 0.5',
    `Préchauffer le four à 180 °C. Couvrir une plaque de papier cuisson.
     Mélanger les 100 g de beurre mou et les 100 g de sucre roux à la spatule jusqu'à une crème.
     Ajouter l'œuf et mélanger.
     Incorporer les 100 g de farine, les 120 g de flocons d'avoine, la demi-cuillère de levure, 1 c. à c. de cannelle et les 60 g de raisins secs.
     Former des petits tas de la taille d'une noix sur la plaque, espacés de 5 cm, et les aplatir légèrement.
     Cuire 12 minutes : les bords doivent être dorés, le centre encore tendre.
     Laisser refroidir 10 minutes sur la plaque avant de les décoller.`,
  ),
  recipe(
    'Brownie aux haricots rouges',
    '🍫 dessert 40 facile 1 four 8',
    'Haricots rouges 1, Chocolat noir 150, Œuf 3, Sucre roux 80, Cacao en poudre 20, Noix 50',
    `Préchauffer le four à 180 °C. Tapisser un moule carré de 20 cm de papier cuisson.
     Égoutter et rincer soigneusement les haricots rouges : il ne doit plus rester de jus.
     Les mixer avec les 3 œufs et les 80 g de sucre roux jusqu'à une purée parfaitement lisse : il ne doit rester aucun morceau.
     Faire fondre les 150 g de chocolat au micro-ondes ou au bain-marie.
     Ajouter le chocolat fondu et les 20 g de cacao et mixer encore.
     Incorporer les 50 g de noix concassées à la spatule.
     Verser dans le moule et cuire 25 minutes : le dessus doit être pris et la lame ressortir légèrement humide.
     Laisser refroidir complètement avant de couper : texture fondante, avec plus de protéines et de fibres qu'un brownie classique.`,
  ),
  recipe(
    'Gâteau renversé à l\'ananas',
    '🍍 dessert 55 facile 1 four 8',
    'Ananas 1, Sucre roux 60, Beurre 120, Sucre 100, Œuf 3, Farine 150, Levure chimique 1',
    `Préchauffer le four à 180 °C.
     Couper le haut et la base de l'ananas, retirer l'écorce au couteau, puis le couper en tranches d'1 cm en retirant le cœur dur.
     Dans un moule à manqué sans fond amovible, mettre 30 g de beurre et les 60 g de sucre roux, et les faire fondre 5 minutes au four : ils forment un caramel.
     Sortir le moule et y disposer les tranches d'ananas côte à côte sur le caramel.
     Faire fondre le reste du beurre (90 g). Fouetter les 3 œufs avec les 100 g de sucre, ajouter le beurre fondu, puis les 150 g de farine et le sachet de levure.
     Verser la pâte sur l'ananas.
     Cuire 40 minutes : la lame d'un couteau doit ressortir sèche.
     Laisser tiédir 10 minutes, puis retourner sur un plat : l'ananas caramélisé se retrouve sur le dessus.`,
  ),
  recipe(
    'Moelleux aux amandes & framboises',
    '🍰 dessert 40 facile 2 four 6',
    'Poudre d\'amande 100, Sucre 100, Œuf 3, Beurre 80, Farine 40, Framboise 150, Amandes effilées 20',
    `Préchauffer le four à 180 °C. Beurrer un moule de 20 cm.
     Faire fondre les 80 g de beurre.
     Dans un saladier, mélanger les 100 g de poudre d'amande, les 100 g de sucre et les 3 œufs.
     Ajouter le beurre fondu et les 40 g de farine, et mélanger jusqu'à une pâte lisse.
     Verser dans le moule.
     Enfoncer légèrement les 150 g de framboises dans la pâte, et parsemer des 20 g d'amandes effilées.
     Cuire 30 minutes : le gâteau doit être doré et la lame ressortir sèche (sauf si elle touche une framboise).
     Laisser tiédir avant de démouler.`,
  ),
  recipe(
    'Crumble aux pêches & amandes',
    '🍑 dessert 40 facile 1 four,airfryer 4',
    'Pêche 5, Farine 80, Poudre d\'amande 40, Beurre 70, Sucre roux 70',
    `Préchauffer le four à 180 °C (ou l'airfryer à 170 °C).
     Laver les 5 pêches, les couper en deux, retirer le noyau et les couper en quartiers.
     Les disposer dans un plat à gratin.
     Couper les 70 g de beurre bien froid en petits dés.
     Dans un saladier, mélanger les 80 g de farine, les 40 g de poudre d'amande et les 70 g de sucre roux, ajouter le beurre et sabler du bout des doigts jusqu'à obtenir de grosses miettes.
     Répartir sur les fruits sans tasser.
     Cuire 30 minutes au four (20 minutes à l'airfryer) : le dessus doit être doré et le jus des pêches bouillonner sur les bords.`,
  ),
  recipe(
    'Tarte fine aux pommes feuilletée',
    '🍏 dessert 35 facile 1 four 6',
    'Pâte feuilletée 1, Pomme 4, Sucre 40, Beurre 20, Cannelle',
    `Préchauffer le four à 200 °C.
     Dérouler la pâte feuilletée sur une plaque couverte de papier cuisson et la piquer à la fourchette en laissant 1 cm de bord intact.
     Éplucher les 4 pommes, les couper en deux, retirer le cœur et les trancher en lamelles très fines de 2 mm.
     Les disposer en rangées serrées sur la pâte, en les faisant se chevaucher.
     Saupoudrer des 40 g de sucre et d'une pincée de cannelle, et poser les 20 g de beurre en petites noisettes.
     Cuire 25 minutes : la pâte doit être gonflée et dorée, et les bords des pommes caramélisés.
     Servir tiède.`,
  ),
  recipe(
    'Beignets de pommes',
    '🍎 dessert 30 moyen 1 poele 4',
    'Pomme 3, Farine 125, Œuf 1, Lait 150, Sucre 30, Levure chimique 0.5, Huile de tournesol 200, Sucre glace 20, Cannelle',
    `Dans un saladier, fouetter les 125 g de farine avec l'œuf, les 150 ml de lait, les 30 g de sucre et la demi-cuillère de levure jusqu'à une pâte épaisse et lisse.
     Éplucher les 3 pommes, retirer le cœur avec un vide-pomme, puis les couper en rondelles d'1 cm.
     Chauffer les 200 ml d'huile dans une poêle à bords hauts à feu moyen-vif : elle est prête quand une goutte de pâte remonte aussitôt en grésillant.
     Tremper chaque rondelle dans la pâte et la laisser égoutter 2 secondes.
     Les plonger dans l'huile chaude 3 ou 4 à la fois et les dorer 2 minutes par face.
     Les égoutter sur du papier absorbant.
     Mélanger les 20 g de sucre glace avec une pincée de cannelle et en saupoudrer les beignets encore chauds.`,
  ),
  recipe(
    'Crêpes fines au caramel',
    '🍮 dessert 30 moyen 1 poele,casserole 4',
    'Farine 200, Œuf 3, Lait 450, Beurre 40, Sucre 120, Crème liquide 100, Sel',
    `Pâte : mélanger les 200 g de farine et 20 g de sucre, creuser un puits, ajouter les 3 œufs et une pincée de sel, puis les 450 ml de lait petit à petit en fouettant. Incorporer les 40 g de beurre fondu.
     Caramel : dans une petite casserole, chauffer les 100 g de sucre restants à feu moyen, sans remuer, en secouant la casserole : en 5 minutes il devient ambré.
     Pendant ce temps, chauffer les 100 ml de crème liquide.
     Hors du feu, verser la crème chaude sur le caramel en fouettant (attention aux projections) : la sauce devient lisse et onctueuse.
     Chauffer une poêle à crêpes légèrement beurrée à feu moyen-vif.
     Verser une petite louche de pâte et incliner la poêle pour obtenir une crêpe très fine. Cuire 1 minute, retourner et cuire 30 secondes.
     Plier les crêpes en quatre et les napper de caramel tiède.`,
  ),
  recipe(
    'Mi-cuit chocolat & cœur caramel',
    '🍫 dessert 25 moyen 2 four 4',
    'Chocolat noir 120, Beurre 80, Sucre 60, Œuf 2, Farine 30, Lait concentré sucré 40',
    `Préchauffer le four à 200 °C. Beurrer et fariner 4 ramequins.
     Faire fondre les 120 g de chocolat avec les 80 g de beurre au bain-marie ou au micro-ondes, et mélanger jusqu'à ce que ce soit lisse.
     Ajouter les 60 g de sucre, puis les 2 œufs un à un, puis les 30 g de farine.
     Remplir les ramequins à moitié de pâte.
     Déposer au centre une cuillère de lait concentré sucré (40 g au total), sans toucher les bords.
     Couvrir avec le reste de pâte.
     Cuire 9 minutes : le dessus doit être pris et le centre encore souple.
     Démouler aussitôt sur les assiettes : le cœur de caramel coule à la première cuillère.`,
  ),
  recipe(
    'Tiramisu aux fraises',
    '🍓 dessert 30 moyen 2 sans-cuisson 6',
    'Mascarpone 250, Œuf 3, Sucre 70, Biscuits à la cuillère 200, Fraise 400, Jus de fruits 200',
    `Séparer les blancs des jaunes des 3 œufs.
     Fouetter les jaunes avec les 70 g de sucre 3 minutes jusqu'à ce qu'ils blanchissent, puis ajouter les 250 g de mascarpone et fouetter jusqu'à une crème lisse.
     Monter les blancs en neige ferme et les incorporer délicatement à la spatule.
     Laver et équeuter les 400 g de fraises, et les couper en petits morceaux.
     Tremper rapidement chaque biscuit dans les 200 ml de jus de fruits, 1 seconde de chaque côté.
     Tapisser le fond d'un plat de biscuits, couvrir de la moitié des fraises et de la moitié de la crème.
     Recommencer : biscuits, fraises, crème.
     Réfrigérer au moins 4 heures.`,
  ),
  recipe(
    'Panna cotta au chocolat',
    '🍫 dessert 20 facile 2 casserole 4',
    'Crème liquide 400, Lait 100, Chocolat noir 100, Sucre 40, Gélatine 3',
    `Faire tremper les 3 feuilles de gélatine 5 minutes dans un bol d'eau froide.
     Dans une casserole, chauffer les 400 ml de crème, les 100 ml de lait et les 40 g de sucre jusqu'à frémissement, sans bouillir.
     Hors du feu, ajouter les 100 g de chocolat en morceaux, attendre 1 minute, puis mélanger jusqu'à ce qu'il soit fondu.
     Essorer la gélatine entre les mains et l'ajouter en remuant jusqu'à ce qu'elle soit fondue.
     Répartir dans 4 verres et laisser tiédir.
     Réfrigérer au moins 4 heures : la panna cotta doit être prise et trembler au centre.`,
  ),
  recipe(
    'Mousse au citron légère',
    '🍋 dessert 20 facile 1 sans-cuisson 4',
    'Citron 2, Fromage blanc 300, Crème liquide 150, Sucre glace 60',
    `Fouetter les 150 ml de crème liquide bien froide (sortie du frigo au dernier moment) avec les 60 g de sucre glace au batteur, jusqu'à une chantilly ferme.
     Laver les 2 citrons, râper leur zeste et presser leur jus.
     Dans un saladier, mélanger les 300 g de fromage blanc avec le zeste et le jus.
     Incorporer la chantilly délicatement à la spatule, en soulevant la masse, jusqu'à ce que ce soit homogène.
     Répartir dans 4 verres.
     Réfrigérer au moins 2 heures : la mousse se raffermit.`,
  ),
  recipe(
    'Crème au café',
    '☕ dessert 40 facile 1 casserole,four 4',
    'Lait 400, Café expresso 100, Œuf 3, Sucre 80',
    `Préchauffer le four à 160 °C et faire chauffer de l'eau dans une bouilloire.
     Dans une casserole, chauffer les 400 ml de lait jusqu'à frémissement, puis ajouter les 100 ml de café.
     Dans un saladier, fouetter les 3 œufs avec les 80 g de sucre, sans faire mousser.
     Verser le lait au café chaud dessus en filet, en fouettant doucement.
     Retirer la mousse en surface et répartir dans 4 ramequins.
     Les poser dans un plat et verser l'eau chaude jusqu'à mi-hauteur (bain-marie).
     Cuire 30 minutes : la crème doit être prise et trembloter légèrement au centre.
     Laisser refroidir, puis réfrigérer au moins 2 heures.`,
  ),
  recipe(
    'Biscuits sablés au chocolat',
    '🍪 dessert 30 facile 1 four 6',
    'Farine 200, Beurre 120, Sucre 80, Cacao en poudre 25, Œuf 1, Pépites de chocolat 60',
    `Couper les 120 g de beurre bien froid en dés.
     Dans un saladier, mélanger les 200 g de farine et les 25 g de cacao, ajouter le beurre et sabler du bout des doigts jusqu'à une texture de sable.
     Ajouter les 80 g de sucre et l'œuf, et mélanger jusqu'à former une boule.
     Incorporer les 60 g de pépites de chocolat.
     Former un boudin de 4 cm de diamètre, l'envelopper de film et le réfrigérer 30 minutes.
     Préchauffer le four à 180 °C. Couvrir une plaque de papier cuisson.
     Couper le boudin en rondelles d'1 cm et les poser sur la plaque, espacées de 2 cm.
     Cuire 12 minutes : ils doivent être fermes sur les bords. Ils durcissent en refroidissant.`,
  ),
  recipe(
    'Pain d\'épices maison',
    '🍞 dessert 70 facile 1 casserole,four 8',
    'Farine 250, Miel 250, Lait 150, Œuf 1, Sucre roux 50, Levure chimique 1, Cannelle, Gingembre en poudre, Muscade',
    `Préchauffer le four à 160 °C. Beurrer un moule à cake ou le tapisser de papier cuisson.
     Dans une casserole, chauffer les 150 ml de lait avec les 250 g de miel à feu doux en remuant, jusqu'à ce que le miel soit fondu. Laisser tiédir.
     Dans un saladier, mélanger les 250 g de farine, les 50 g de sucre roux, le sachet de levure, 2 c. à c. de cannelle, 1 c. à c. de gingembre en poudre et une pincée de muscade.
     Verser le lait au miel tiède et l'œuf, et mélanger jusqu'à une pâte lisse et épaisse.
     Verser dans le moule.
     Cuire 50 minutes : la lame d'un couteau doit ressortir sèche. Couvrir de papier aluminium à mi-cuisson s'il brunit trop vite (le miel colore beaucoup).
     Laisser refroidir, puis l'envelopper de film : il est encore meilleur le lendemain, plus moelleux.`,
  ),
  recipe(
    'Gâteau aux pommes moelleux',
    '🍎 dessert 50 facile 1 four 8',
    'Pomme 4, Farine 180, Sucre 120, Œuf 3, Beurre 100, Lait 80, Levure chimique 1, Cannelle',
    `Préchauffer le four à 180 °C. Beurrer un moule de 22 cm.
     Éplucher les 4 pommes, retirer le cœur et les couper en petits dés d'1 cm.
     Faire fondre les 100 g de beurre.
     Fouetter les 3 œufs avec les 120 g de sucre 2 minutes, puis ajouter le beurre fondu et les 80 ml de lait.
     Incorporer les 180 g de farine, le sachet de levure et 1 c. à c. de cannelle.
     Ajouter les pommes et mélanger : il doit y avoir presque autant de pommes que de pâte.
     Verser dans le moule et cuire 40 minutes : le dessus doit être doré et la lame ressortir sèche.
     Laisser tiédir avant de démouler.`,
  ),
  recipe(
    'Fondant au chocolat blanc & framboises',
    '🍫 dessert 40 facile 2 four 6',
    'Chocolat blanc 150, Beurre 100, Œuf 3, Sucre 60, Farine 60, Framboise 150',
    `Préchauffer le four à 170 °C. Beurrer un moule de 20 cm.
     Faire fondre les 150 g de chocolat blanc avec les 100 g de beurre au bain-marie, à feu très doux : le chocolat blanc brûle facilement. Mélanger jusqu'à ce que ce soit lisse.
     Dans un saladier, fouetter les 3 œufs avec les 60 g de sucre.
     Ajouter le chocolat fondu, puis les 60 g de farine.
     Verser dans le moule et répartir les 150 g de framboises en les enfonçant légèrement.
     Cuire 25 minutes : le dessus doit être doré et le centre encore un peu souple.
     Laisser refroidir dans le moule avant de démouler.`,
  ),
]
