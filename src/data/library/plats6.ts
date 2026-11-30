import { recipe } from './dsl'

/** Lot 6 : bistrot, cuisines du monde, mer, végé, airfryer et one pot. */
export const PLATS_6 = [
  // ---------------------------------------------------------------- bistrot
  recipe(
    'Œufs meurette',
    '🍷 plat viande 40 moyen 2 casserole,poele 2',
    'Œuf 4, Vin rouge 400, Lardons 80, Échalote 2, Champignon de Paris 100, Beurre 20, Farine 10, Pain de campagne 4, Thym, Sel',
    `Éplucher les 2 échalotes et les ciseler finement.
     Dans une casserole, porter les 400 ml de vin rouge à ébullition avec les échalotes et du thym, puis laisser réduire de moitié à feu moyen, 12 minutes.
     Pendant ce temps, nettoyer les 100 g de champignons et les couper en lamelles. Dorer les 80 g de lardons 3 minutes dans une poêle à sec, puis ajouter les champignons 4 minutes.
     Beurre manié : écraser 20 g de beurre mou avec 10 g de farine à la fourchette jusqu'à une pâte homogène.
     Ajouter le beurre manié au vin réduit en fouettant, par petits morceaux : la sauce épaissit et devient brillante. Ajouter lardons et champignons. Saler.
     Baisser le feu pour que la sauce frémisse à peine. Casser chaque œuf dans une tasse et le glisser délicatement dans la sauce.
     Pocher 3 minutes en arrosant le dessus de sauce : le blanc doit être pris et le jaune coulant.
     Griller les 4 tranches de pain et servir les œufs dessus, nappés de sauce.`,
  ),
  recipe(
    'Tartare de bœuf & frites',
    '🥩 plat viande 30 moyen 3 sans-cuisson,airfryer 2',
    'Steak de bœuf 2, Œuf 2, Échalote 1, Câpres 15, Cornichons 30, Persil 1, Moutarde, Ketchup, Sauce Worcestershire, Frites surgelées 400, Sel, Poivre',
    `Cuire les 400 g de frites à l'airfryer ou au four selon le temps indiqué sur le paquet.
     Pendant ce temps, éplucher l'échalote et la hacher très finement. Hacher les 15 g de câpres, les 30 g de cornichons et le persil.
     Couper les 2 steaks (très frais, achetés le jour même) en fines lanières, puis en tout petits dés de 3 mm au couteau bien aiguisé. Le garder au frais jusqu'au dernier moment.
     Dans un saladier, mélanger 1 c. à c. de moutarde, 1 c. à c. de ketchup, quelques gouttes de sauce Worcestershire, du sel et du poivre.
     Ajouter le bœuf, l'échalote, les câpres, les cornichons et le persil, et mélanger à la fourchette sans écraser.
     Goûter et ajuster l'assaisonnement.
     Dresser le tartare en dôme dans chaque assiette (avec un emporte-pièce ou un bol), creuser un petit puits et y déposer un jaune d'œuf.
     Servir aussitôt avec les frites.`,
  ),
  recipe(
    'Saucisses grillées & purée à la moutarde',
    '🌭 plat viande 30 facile 1 poele,casserole 2',
    'Saucisse 4, Pomme de terre 600, Moutarde 30, Lait 150, Beurre 30, Salade verte 0.5, Sel',
    `Éplucher les 600 g de pommes de terre, les couper en morceaux et les cuire 20 minutes dans une casserole d'eau froide salée portée à ébullition.
     Les égoutter et les écraser au presse-purée avec 30 g de beurre et 150 ml de lait chaud.
     Incorporer 30 g de moutarde et saler. Garder au chaud.
     Pendant ce temps, piquer les 4 saucisses et les griller 12 minutes dans une poêle à feu moyen, en les retournant : elles doivent être dorées de tous côtés et cuites à cœur.
     Servir avec la purée et la demi-salade assaisonnée.`,
  ),
  recipe(
    'Poulet rôti à l\'ail & jus court',
    '🧄 plat volaille 75 facile 2 four 4',
    'Poulet entier 1, Ail 10, Thym, Beurre 30, Vin blanc 100, Pomme de terre 800, Huile d\'olive, Sel, Poivre',
    `Préchauffer le four à 200 °C. Sortir le poulet du réfrigérateur 30 minutes avant.
     Saler et poivrer l'intérieur, y glisser quelques branches de thym. Badigeonner l'extérieur de 30 g de beurre mou, saler et poivrer.
     Éplucher les 800 g de pommes de terre et les couper en morceaux de 4 cm.
     Poser le poulet dans un grand plat, l'entourer des pommes de terre et des 10 gousses d'ail en chemise (non épluchées). Arroser les pommes de terre d'un filet d'huile et saler.
     Cuire 1 h 10 en arrosant toutes les 20 minutes : la peau doit être dorée et le jus clair quand on pique la cuisse.
     Sortir le poulet et le laisser reposer 10 minutes sous une feuille d'aluminium.
     Pendant ce temps, verser 100 ml de vin blanc dans le plat chaud et gratter les sucs du fond à la spatule : c'est le jus.
     Servir le poulet découpé avec les pommes de terre, le jus, et l'ail confit à presser sur la viande.`,
  ),
  recipe(
    'Croque-monsieur béchamel gratiné',
    '🧀 plat viande 25 facile 1 casserole,four 2',
    'Pain de mie 4, Jambon blanc 2, Beurre 20, Farine 15, Lait 200, Gruyère râpé 80, Muscade, Salade verte 0.5',
    `Préchauffer le four à 220 °C.
     Béchamel épaisse : faire fondre 20 g de beurre dans une casserole, ajouter 15 g de farine et fouetter 1 minute. Verser les 200 ml de lait en fouettant, puis cuire 3 minutes jusqu'à ce qu'elle soit bien épaisse. Râper un peu de muscade.
     Poser 2 tranches de pain de mie sur une plaque. Étaler une cuillère de béchamel sur chacune.
     Ajouter une tranche de jambon pliée et une pincée de gruyère, puis refermer avec les 2 autres tranches.
     Napper le dessus du reste de béchamel et couvrir du reste des 80 g de gruyère.
     Gratiner 10 minutes : le dessus doit être doré et bouillonnant.
     Servir avec la demi-salade assaisonnée.`,
  ),
  recipe(
    'Hachis de bœuf aux oignons confits',
    '🧅 plat viande 40 facile 1 casserole,poele,four 2',
    'Steak haché 300, Oignon 3, Pomme de terre 500, Lait 100, Beurre 30, Thym, Sel, Poivre',
    `Éplucher les 500 g de pommes de terre, les couper en morceaux et les cuire 20 minutes dans une casserole d'eau salée.
     Les écraser avec 20 g de beurre et 100 ml de lait chaud. Saler et poivrer.
     Pendant ce temps, éplucher les 3 oignons et les émincer en fines demi-lunes.
     Faire fondre le reste du beurre (10 g) dans une poêle à feu doux et confire les oignons 15 minutes en remuant : ils doivent être fondants et dorés.
     Ajouter les 300 g de viande hachée et du thym, monter à feu vif et cuire 5 minutes en émiettant. Saler et poivrer.
     Préchauffer le four à 210 °C.
     Étaler la viande dans un plat, couvrir de purée et tracer des stries à la fourchette.
     Gratiner 15 minutes : le dessus doit être doré.`,
  ),
  recipe(
    'Bavette, sauce au bleu & haricots verts',
    '🥩 plat viande 25 facile 2 poele,casserole 2',
    'Steak de bœuf 2, Roquefort 60, Crème liquide 100, Haricot vert 300, Beurre 15, Sel, Poivre',
    `Équeuter les 300 g de haricots verts et les cuire 8 minutes dans une casserole d'eau bouillante salée : ils doivent rester légèrement croquants. Les égoutter.
     Sortir les 2 steaks du réfrigérateur 10 minutes avant.
     Faire fondre 15 g de beurre dans une poêle à feu vif et saisir la viande 2 à 3 minutes par face selon la cuisson voulue. Saler, poivrer et réserver sur une assiette.
     Dans la même poêle, à feu doux, verser 100 ml de crème liquide et émietter les 60 g de roquefort.
     Remuer 2 minutes jusqu'à ce qu'il fonde et que la sauce épaississe. Ne pas saler : le roquefort l'est.
     Napper la viande de sauce et servir avec les haricots verts.`,
  ),
  recipe(
    'Velouté de champignons & tartines',
    '🍄 plat vege 30 facile 1 casserole,four 2',
    'Champignon de Paris 500, Oignon 1, Pomme de terre 150, Bouillon cube 1, Crème liquide 100, Pain de campagne 4, Comté 60, Sel',
    `Nettoyer les 500 g de champignons avec un papier humide et les couper en quatre. Éplucher l'oignon et l'émincer. Éplucher la pomme de terre et la couper en dés.
     Chauffer un filet d'huile dans une casserole à feu moyen et faire revenir l'oignon 3 minutes, puis les champignons 5 minutes.
     Ajouter la pomme de terre et 60 cl d'eau chaude avec le cube de bouillon.
     Cuire 20 minutes à frémissements.
     Mixer longuement avec 100 ml de crème liquide jusqu'à un velouté lisse. Saler.
     Pendant ce temps, préchauffer le four en position gril. Couvrir les 4 tranches de pain de 60 g de comté râpé et les gratiner 4 minutes.
     Servir le velouté bien chaud avec les tartines.`,
  ),
  recipe(
    'Soupe au pistou',
    '🌿 plat vege 50 facile 1 casserole 4',
    'Haricots blancs 1, Haricot vert 150, Courgette 1, Carotte 2, Pomme de terre 200, Tomate 2, Coquillettes 80, Pesto 60, Parmesan 30, Sel',
    `Égoutter et rincer les haricots blancs.
     Équeuter les 150 g de haricots verts et les couper en tronçons d'1 cm. Couper la courgette en dés d'1 cm. Éplucher les 2 carottes et la pomme de terre (200 g) et les couper en dés d'1 cm.
     Plonger les 2 tomates 30 secondes dans l'eau bouillante, les peler et les couper en dés.
     Mettre tous ces légumes frais dans une grande casserole avec 1,5 litre d'eau et 2 c. à c. de sel.
     Porter à ébullition puis cuire 25 minutes à frémissements.
     Ajouter les haricots blancs et les 80 g de coquillettes, et cuire encore 10 minutes : les pâtes doivent être tendres.
     Hors du feu, incorporer les 60 g de pesto (le pistou ne doit pas bouillir, il perdrait son parfum).
     Servir avec 30 g de parmesan râpé.`,
  ),
  recipe(
    'Soupe paysanne au chou & lardons',
    '🥬 plat viande 70 facile 1 casserole 4',
    'Chou vert 0.5, Lardons fumés 150, Haricots blancs 1, Pomme de terre 400, Carotte 2, Navet 1, Poireau 1, Oignon 1, Bouillon cube 1, Pain de campagne 4',
    `Éplucher l'oignon et l'émincer. Faire revenir les 150 g de lardons et l'oignon 5 minutes dans une grande cocotte à feu moyen.
     Couper le demi-chou en lanières d'1 cm en retirant le trognon.
     Éplucher les 400 g de pommes de terre, les 2 carottes et le navet, et les couper en morceaux de 2 cm. Couper la racine et le vert foncé du poireau, le rincer et l'émincer.
     Ajouter tous les légumes dans la cocotte et couvrir d'1,5 litre d'eau chaude avec le cube de bouillon.
     Cuire 45 minutes à frémissements : les légumes doivent être fondants.
     Égoutter et rincer les haricots blancs, et les ajouter 10 minutes avant la fin. Goûter avant de saler (les lardons le sont).
     Griller les 4 tranches de pain, en mettre une au fond de chaque bol et verser la soupe dessus.`,
  ),

  // ---------------------------------------------------------------- Italie
  recipe(
    'Spaghetti alle vongole aux moules',
    '🦪 plat poisson 30 moyen 2 casserole 2',
    'Spaghetti 200, Moules 800, Ail 2, Vin blanc 80, Persil 1, Piment, Huile d\'olive, Sel',
    `Gratter et rincer les 800 g de moules. Jeter celles qui sont cassées ou qui restent ouvertes.
     Les mettre dans une grande casserole avec 80 ml de vin blanc, couvrir et cuire 5 minutes à feu vif en secouant : elles doivent s'ouvrir.
     Les sortir, les décortiquer (en garder quelques-unes dans leur coquille pour le décor), et filtrer le jus de cuisson à travers un papier essuie-tout pour retirer le sable.
     Porter une grande casserole d'eau à ébullition, légèrement salée (le jus des moules est salé), et cuire les 200 g de spaghetti 2 minutes de moins qu'indiqué.
     Pendant ce temps, éplucher les 2 gousses d'ail et les émincer. Les chauffer 2 minutes à feu doux dans la première casserole avec 3 c. à s. d'huile d'olive et une pincée de piment, sans colorer.
     Ajouter le jus des moules et porter à frémissement.
     Ajouter les spaghetti égouttés et les finir 2 minutes dans ce jus en remuant : ils l'absorbent et prennent le goût de la mer.
     Ajouter les moules et le persil haché, mélanger 30 secondes et servir.`,
  ),
  recipe(
    'Pâtes cacio e pepe',
    '🧀 plat vege 15 moyen 1 casserole,poele 2',
    'Spaghetti 200, Parmesan 80, Poivre, Sel',
    `Râper très finement les 80 g de parmesan (une râpe fine donne une sauce lisse).
     Dans une casserole, porter seulement 1,5 litre d'eau à ébullition et la saler légèrement : moins d'eau, c'est une eau de cuisson plus riche en amidon, qui fera la sauce.
     Cuire les 200 g de spaghetti 1 minute de moins qu'indiqué, en remuant souvent.
     Pendant ce temps, concasser grossièrement 1 c. à c. de poivre et le griller 1 minute à sec dans une grande poêle à feu moyen : il embaume.
     Ajouter une louche d'eau de cuisson dans la poêle.
     Ajouter les spaghetti égouttés, couper le feu et attendre 30 secondes pour que la poêle tiédisse.
     Ajouter le parmesan en pluie en remuant vivement avec une pince, et une ou deux cuillères d'eau de cuisson : la sauce doit devenir crémeuse et nappante, sans grumeaux. Si le fromage fait des filaments, c'est que c'était trop chaud.
     Servir aussitôt.`,
  ),
  recipe(
    'Risotto aux crevettes & citron',
    '🦐 plat poisson 35 moyen 2 casserole 2',
    'Riz arborio 160, Crevette 200, Échalote 1, Vin blanc 80, Bouillon cube 1, Citron 1, Persil 1, Beurre 20, Parmesan 20, Sel',
    `Dissoudre le cube de bouillon dans 80 cl d'eau et le garder chaud à feu très doux.
     Éplucher l'échalote et la ciseler finement. Décortiquer les 200 g de crevettes si besoin.
     Faire fondre 10 g de beurre dans une grande casserole à feu moyen et faire suer l'échalote 2 minutes.
     Ajouter les 160 g de riz arborio et remuer 2 minutes : les grains deviennent translucides sur les bords.
     Verser 80 ml de vin blanc et remuer jusqu'à absorption.
     Ajouter le bouillon chaud louche par louche en remuant, pendant 18 minutes. Ajouter les crevettes 3 minutes avant la fin.
     Hors du feu, incorporer le reste du beurre, 20 g de parmesan râpé, le zeste râpé du citron et un trait de son jus.
     Couvrir 2 minutes, puis servir parsemé de persil haché.`,
  ),
  recipe(
    'Gnocchis au roquefort & noix',
    '🧀 plat vege 15 facile 2 casserole 2',
    'Gnocchis 500, Roquefort 80, Crème liquide 100, Noix 30, Épinard frais 60, Poivre',
    `Porter une grande casserole d'eau à ébullition et la saler.
     Pendant ce temps, dans une petite casserole à feu doux, chauffer 100 ml de crème liquide et y émietter les 80 g de roquefort. Remuer 3 minutes jusqu'à ce qu'il fonde. Poivrer.
     Concasser grossièrement les 30 g de noix.
     Cuire les 500 g de gnocchis : ils sont prêts dès qu'ils remontent à la surface. Les égoutter à l'écumoire.
     Verser les gnocchis dans la sauce avec les 60 g d'épinards et mélanger 1 minute : les épinards tombent dans la chaleur.
     Servir parsemé de noix.`,
  ),
  recipe(
    'Pâtes à la ricotta, citron & petits pois',
    '🍋 plat vege 20 facile 1 casserole 2',
    'Penne 200, Petits pois surgelés 150, Ricotta 150, Citron 1, Menthe 1, Parmesan 20, Sel, Poivre',
    `Porter une grande casserole d'eau à ébullition et la saler.
     Laver le citron, râper son zeste et presser son jus.
     Dans un grand saladier, mélanger les 150 g de ricotta avec le zeste, la moitié du jus, du sel et du poivre.
     Cuire les 200 g de penne, en ajoutant les 150 g de petits pois 4 minutes avant la fin. Garder une demi-tasse d'eau de cuisson, puis égoutter.
     Détendre la ricotta avec 3 à 4 c. à s. d'eau de cuisson : elle doit devenir une sauce crémeuse.
     Ajouter les pâtes et les petits pois et mélanger. Goûter et ajouter du jus de citron si besoin.
     Servir avec la menthe ciselée et 20 g de parmesan râpé.`,
  ),
  recipe(
    'Polpette alla pizzaiola',
    '🍅 plat viande 35 facile 1 poele 2',
    'Steak haché 300, Œuf 1, Parmesan 20, Pain de mie 1, Lait 30, Coulis de tomate 300, Mozzarella 1, Origan, Pain de campagne 4, Huile d\'olive, Sel',
    `Retirer la croûte de la tranche de pain de mie et la tremper 5 minutes dans 30 ml de lait, puis l'écraser à la fourchette.
     Mélanger à la main les 300 g de viande hachée avec le pain trempé, l'œuf, 20 g de parmesan râpé et du sel : le pain rend les boulettes moelleuses.
     Former des boulettes de 4 cm entre les paumes mouillées.
     Chauffer 1 c. à s. d'huile d'olive dans une poêle à feu moyen-vif et dorer les boulettes 5 minutes en les faisant rouler.
     Ajouter 300 g de coulis de tomate et 1 c. à c. d'origan, couvrir et mijoter 15 minutes à feu doux.
     Égoutter la mozzarella, la couper en tranches et la poser sur les boulettes.
     Couvrir 2 minutes pour la faire fondre.
     Servir avec les tranches de pain pour saucer.`,
  ),
  recipe(
    'Focaccia garnie tomates & olives',
    '🍞 plat vege 40 facile 1 four 4',
    'Pâte à pizza 2, Tomate cerise 250, Olives noires 60, Romarin, Huile d\'olive 50, Mozzarella 1, Roquette 60, Sel',
    `Préchauffer le four à 220 °C.
     Huiler un plat à four de 20 x 30 cm avec 2 c. à s. d'huile d'olive.
     Dérouler les 2 pâtes, les superposer dans le plat et les étaler avec les doigts jusqu'aux bords, pour obtenir une pâte épaisse (2 cm).
     Enfoncer le bout des doigts sur toute la surface pour creuser des alvéoles profondes.
     Couper les 250 g de tomates cerises en deux et les enfoncer dans les alvéoles avec les 60 g d'olives noires.
     Arroser du reste d'huile d'olive (elle doit remplir les creux), parsemer de romarin et de gros sel.
     Cuire 20 minutes : la focaccia doit être dorée dessus et dessous.
     Servir tiède, coupée en carrés, avec la mozzarella déchirée et la roquette.`,
  ),

  // ---------------------------------------------------------------- Asie
  recipe(
    'Bœuf loc lac & riz à la tomate',
    '🥩 plat viande 30 moyen 2 poele,casserole 2',
    'Steak de bœuf 2, Sauce soja 30, Sucre 10, Ail 1, Riz 150, Concentré de tomate 20, Salade verte 0.5, Tomate 1, Oignon rouge 0.5, Citron vert 1, Poivre',
    `Couper les 2 steaks en cubes de 2,5 cm. Éplucher la gousse d'ail et la hacher.
     Mélanger le bœuf avec 30 g de sauce soja, 10 g de sucre et l'ail. Laisser mariner 15 minutes.
     Pendant ce temps, cuire 150 g de riz dans une casserole d'eau bouillante salée et l'égoutter.
     Chauffer un filet d'huile dans une poêle à feu moyen, ajouter le riz et 20 g de concentré de tomate, et faire sauter 3 minutes : le riz doit devenir orangé. Le réserver.
     Laver la demi-salade, couper la tomate en rondelles et émincer le demi-oignon rouge très finement. Les disposer dans les assiettes.
     Sauce : mélanger le jus du citron vert avec 1 c. à c. de poivre moulu et une pincée de sel.
     Chauffer la poêle à feu très vif et saisir le bœuf égoutté 2 minutes : il doit être caramélisé dehors et rosé dedans.
     Poser le bœuf sur la salade et servir avec le riz et la sauce poivre-citron pour tremper la viande.`,
  ),
  recipe(
    'Porc haché sauté aux haricots verts',
    '🫛 plat viande 20 facile 1 poele,casserole 2',
    'Échine de porc 250, Haricot vert 300, Ail 2, Sauce soja 30, Piment, Riz 150, Huile de tournesol',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Couper les 250 g d'échine en petits morceaux, puis les hacher au couteau (ou au mixeur par à-coups).
     Équeuter les 300 g de haricots verts et les couper en tronçons de 2 cm. Éplucher les 2 gousses d'ail et les hacher.
     Chauffer 1 c. à s. d'huile dans une poêle à feu vif et sauter le porc avec l'ail et une pincée de piment 5 minutes en émiettant : il doit dorer.
     Ajouter les haricots verts et 5 c. à s. d'eau, couvrir et cuire 6 minutes : ils doivent rester croquants.
     Assaisonner de 30 g de sauce soja, mélanger 1 minute à découvert et servir avec le riz.`,
  ),
  recipe(
    'Nouilles dan dan',
    '🌶️ plat viande 25 moyen 1 poele,casserole 2',
    'Nouilles chinoises 160, Échine de porc 200, Beurre de cacahuète 30, Sauce soja 30, Piment, Ail 1, Pak choï 2, Oignon nouveau 1, Huile de sésame',
    `Hacher les 200 g d'échine au couteau en petits morceaux. Éplucher la gousse d'ail et la hacher.
     Chauffer 1 c. à s. d'huile dans une poêle à feu vif et faire sauter le porc avec l'ail et une pincée de piment 8 minutes, en l'émiettant : il doit devenir croustillant et bien doré.
     Pendant ce temps, cuire les 160 g de nouilles dans une casserole d'eau bouillante, en ajoutant les 2 pak choï coupés en deux pour les 2 dernières minutes. Garder une demi-tasse d'eau de cuisson, puis égoutter.
     Sauce : dans un saladier, mélanger 30 g de beurre de cacahuète, 30 g de sauce soja, 1 c. à c. d'huile de sésame et 4 c. à s. d'eau de cuisson chaude jusqu'à ce que ce soit lisse.
     Ajouter les nouilles dans le saladier et les enrober de sauce.
     Répartir dans deux bols, poser le pak choï et le porc croustillant par-dessus, et parsemer d'oignon nouveau émincé. Mélanger au moment de manger.`,
  ),
  recipe(
    'Curry japonais de légumes',
    '🍛 plat vege 35 facile 1 casserole 2',
    'Pomme de terre 300, Carotte 2, Oignon 1, Curry, Farine 20, Beurre 20, Sauce soja 15, Miel 10, Riz 150, Œuf 2',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Cuire les 2 œufs 6 min 30 dans une petite casserole d'eau bouillante, les refroidir dans de l'eau froide et les écaler.
     Éplucher l'oignon et l'émincer. Éplucher les 300 g de pommes de terre et les 2 carottes et les couper en morceaux de 3 cm.
     Faire fondre 20 g de beurre dans une cocotte à feu moyen et faire revenir l'oignon 5 minutes jusqu'à ce qu'il soit doré.
     Ajouter 20 g de farine et 1 c. à s. de curry et remuer 2 minutes : c'est le roux qui épaissira la sauce.
     Verser 50 cl d'eau en fouettant, puis ajouter les carottes, les pommes de terre, 15 g de sauce soja et 10 g de miel.
     Cuire 20 minutes à feu doux en remuant de temps en temps : les légumes doivent être tendres et la sauce épaisse et brillante.
     Servir sur le riz avec un œuf mollet coupé en deux.`,
  ),
  recipe(
    'Soupe thaïe au poulet & lait de coco',
    '🥥 plat volaille 25 facile 1 casserole 2',
    'Blanc de poulet 1, Lait de coco 400, Bouillon cube 1, Champignon de Paris 120, Gingembre frais 15, Citron vert 2, Nuoc-mâm, Coriandre 1, Piment',
    `Couper les 15 g de gingembre en fines rondelles sans l'éplucher.
     Dans une casserole, porter les 400 ml de lait de coco et 40 cl d'eau avec le cube de bouillon à frémissement, avec le gingembre.
     Couper le blanc de poulet en fines lamelles de 5 mm. Nettoyer les 120 g de champignons et les émincer.
     Ajouter le poulet et les champignons et cuire 8 minutes à petits frémissements : le poulet doit être cuit.
     Assaisonner avec 1 c. à s. de nuoc-mâm, le jus des 2 citrons verts et une pincée de piment.
     Goûter : la soupe doit être à la fois douce, salée, acidulée et légèrement piquante.
     Servir parsemé de coriandre.`,
  ),
  recipe(
    'Riz frit au chou pimenté & bacon',
    '🍚 plat viande 20 facile 1 poele,casserole 2',
    'Riz 150, Chou vert 0.25, Bacon 4, Œuf 2, Sauce soja 20, Piment, Oignon nouveau 1, Huile de tournesol',
    `Idéalement la veille, cuire 150 g de riz dans une casserole d'eau bouillante salée, l'égoutter et le garder au frais.
     Couper les 4 tranches de bacon en morceaux de 2 cm. Émincer le quart de chou en fines lanières.
     Dans une grande poêle à feu moyen-vif, dorer le bacon 3 minutes : il doit rendre son gras.
     Ajouter le chou et une pincée de piment et faire sauter 4 minutes : il doit être tendre et légèrement doré.
     Ajouter le riz froid et 20 g de sauce soja, et faire sauter 3 minutes à feu vif en écrasant les mottes.
     Dans une autre poêle, chauffer un fond d'huile et cuire les 2 œufs au plat 2 à 3 minutes : bords croustillants, jaune coulant.
     Servir le riz surmonté d'un œuf et parsemé d'oignon nouveau émincé.`,
  ),
  recipe(
    'Poulet au gingembre & oignons nouveaux',
    '🫚 plat volaille 25 facile 1 poele,casserole 2',
    'Blanc de poulet 2, Gingembre frais 25, Oignon nouveau 2, Sauce soja 30, Miel 10, Maïzena 5, Riz 150, Huile de tournesol',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Couper les 2 blancs de poulet en morceaux de 2,5 cm et les enrober de 5 g de maïzena.
     Gratter la peau des 25 g de gingembre et le tailler en julienne (fins bâtonnets). Couper les 2 oignons nouveaux en tronçons de 3 cm, en séparant le blanc et le vert.
     Mélanger 30 g de sauce soja, 10 g de miel et 3 c. à s. d'eau.
     Chauffer 1 c. à s. d'huile dans une poêle à feu vif et saisir le poulet 5 minutes : il doit être doré.
     Ajouter le gingembre et le blanc des oignons, et faire sauter 2 minutes.
     Verser la sauce et le vert des oignons, et laisser napper 1 minute.
     Servir sur le riz.`,
  ),
  recipe(
    'Bœuf mijoté à la badiane & carottes',
    '🥕 plat viande 120 moyen 2 casserole 4',
    'Bœuf à braiser 800, Carotte 4, Sauce soja 60, Sucre roux 20, Badiane, Cannelle, Gingembre frais 20, Ail 2, Riz 300',
    `Couper les 800 g de bœuf en cubes de 4 cm.
     Chauffer un filet d'huile dans une cocotte à feu vif et dorer la viande en 3 fois. Remettre toute la viande.
     Éplucher les 2 gousses d'ail et les écraser. Couper les 20 g de gingembre en rondelles.
     Ajouter 60 g de sauce soja, 20 g de sucre roux, 2 étoiles de badiane, une pincée de cannelle, l'ail, le gingembre, et de l'eau à hauteur.
     Couvrir et mijoter 1 h 30 à feu doux.
     Éplucher les 4 carottes et les couper en tronçons de 3 cm. Les ajouter et cuire encore 30 minutes, à découvert pour que la sauce réduise et devienne sirupeuse.
     Pendant ce temps, cuire 300 g de riz dans une grande casserole d'eau bouillante salée.
     Retirer la badiane et servir le bœuf avec le riz.`,
  ),
  recipe(
    'Saumon laqué au miel & sésame, riz et concombre',
    '🍣 plat poisson 25 facile 2 four,casserole 2',
    'Pavé de saumon 2, Miel 20, Sauce soja 30, Graines de sésame 15, Riz 150, Concombre 1, Vinaigre de cidre, Sucre',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Préchauffer le four à 200 °C.
     Concombre mariné : couper le concombre en très fines rondelles et le mélanger avec 2 c. à s. de vinaigre de cidre, 1 c. à c. de sucre et une pincée de sel. Laisser mariner au frais.
     Mélanger 20 g de miel et 30 g de sauce soja. Badigeonner les 2 pavés de saumon de cette laque.
     Rouler le dessus de chaque pavé dans les 15 g de graines de sésame en appuyant.
     Les poser sur une plaque couverte de papier cuisson et cuire 12 minutes : le sésame doit être doré et le saumon rose pâle à cœur.
     Servir avec le riz et le concombre mariné.`,
  ),

  // ---------------------------------------------------------------- Inde & Moyen-Orient
  recipe(
    'Chana masala',
    '🫘 plat vege 30 facile 1 casserole 2',
    'Pois chiches 2, Tomates concassées 1, Oignon 1, Ail 2, Gingembre frais 10, Garam masala, Cumin, Citron 0.5, Riz 150, Coriandre 1, Huile de tournesol, Sel',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Éplucher l'oignon et le hacher. Éplucher les 2 gousses d'ail et gratter la peau des 10 g de gingembre, puis les râper.
     Chauffer 2 c. à s. d'huile dans une cocotte à feu moyen et faire revenir l'oignon 6 minutes jusqu'à ce qu'il soit bien doré.
     Ajouter l'ail, le gingembre, 2 c. à c. de garam masala et 1 c. à c. de cumin, et remuer 1 minute.
     Ajouter la boîte de tomates concassées et les 2 boîtes de pois chiches égouttées et rincées. Saler et ajouter un demi-verre d'eau.
     Mijoter 20 minutes à feu doux. Écraser quelques pois chiches contre la paroi pour épaissir la sauce.
     Finir avec le jus du demi-citron et la coriandre ciselée, et servir avec le riz.`,
  ),
  recipe(
    'Aloo gobi',
    '🥔 plat vege 35 facile 1 poele 2',
    'Pomme de terre 400, Chou-fleur 0.5, Oignon 1, Tomate 2, Curcuma, Cumin, Garam masala, Coriandre 1, Pain pita 2, Huile de tournesol, Sel',
    `Éplucher les 400 g de pommes de terre et les couper en cubes de 2 cm. Détacher le demi-chou-fleur en bouquets de 3 cm.
     Éplucher l'oignon et l'émincer. Couper les 2 tomates en dés.
     Chauffer 2 c. à s. d'huile dans une grande poêle à feu moyen et faire revenir l'oignon 4 minutes.
     Ajouter 1 c. à c. de curcuma, 1 c. à c. de cumin et 1 c. à c. de garam masala, et remuer 30 secondes.
     Ajouter les pommes de terre et le chou-fleur et les enrober d'épices 2 minutes.
     Ajouter les tomates et 10 cl d'eau, saler, couvrir et cuire 20 minutes à feu moyen-doux en remuant de temps en temps : les légumes doivent être tendres et l'eau évaporée. Ajouter un peu d'eau si ça attache.
     Parsemer de coriandre et servir avec les pitas réchauffées.`,
  ),
  recipe(
    'Palak paneer au halloumi',
    '🥬 plat vege 30 facile 2 poele,casserole 2',
    'Halloumi 200, Épinards surgelés 400, Oignon 1, Ail 2, Gingembre frais 10, Garam masala, Crème liquide 80, Riz 150, Sel',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Éplucher l'oignon et le hacher. Éplucher les 2 gousses d'ail et gratter la peau des 10 g de gingembre, puis les râper.
     Chauffer un filet d'huile dans une poêle à feu moyen et faire revenir l'oignon 5 minutes, puis l'ail, le gingembre et 2 c. à c. de garam masala 1 minute.
     Ajouter les 400 g d'épinards surgelés et cuire 10 minutes en remuant : ils décongèlent et l'eau s'évapore.
     Mixer les épinards avec 80 ml de crème liquide jusqu'à une purée lisse. Saler. Les remettre dans la poêle au chaud.
     Couper les 200 g d'halloumi en cubes de 2 cm et les dorer 4 minutes dans une autre poêle à sec, à feu moyen-vif, en les retournant.
     Ajouter l'halloumi aux épinards et servir aussitôt avec le riz.`,
  ),
  recipe(
    'Poulet au beurre d\'épices & naans maison',
    '🫓 plat volaille 50 moyen 2 poele 2',
    'Blanc de poulet 2, Coulis de tomate 200, Crème liquide 80, Beurre 30, Garam masala, Ail 1, Farine 200, Yaourt nature 1, Levure chimique 0.5, Sel',
    `Naans : dans un saladier, mélanger les 200 g de farine, la demi-cuillère de levure chimique et une pincée de sel. Ajouter le yaourt et 2 à 3 c. à s. d'eau, et pétrir 3 minutes jusqu'à une pâte souple qui ne colle plus. Couvrir et laisser reposer 20 minutes.
     Couper les 2 blancs de poulet en cubes de 2,5 cm. Éplucher la gousse d'ail et la hacher.
     Faire fondre 20 g de beurre dans une poêle à feu moyen-vif et dorer le poulet 5 minutes avec l'ail et 2 c. à c. de garam masala.
     Ajouter 200 g de coulis de tomate et 80 ml de crème liquide, saler et mijoter 12 minutes à feu doux : la sauce doit épaissir. Verser dans un plat et garder au chaud.
     Diviser la pâte en 4 et étaler chaque morceau en galette fine (3 mm) au rouleau sur le plan fariné.
     Dans la poêle essuyée, à feu moyen-vif et sans matière grasse, cuire chaque naan 2 minutes par face : il doit gonfler par endroits et se tacher de brun.
     Badigeonner les naans chauds du reste de beurre fondu (10 g) et servir avec le poulet.`,
  ),
  recipe(
    'Mujadara (lentilles, riz & oignons frits)',
    '🧅 plat vege 45 facile 1 casserole,poele 2',
    'Lentilles 120, Riz 100, Oignon 3, Cumin, Yaourt grec 100, Concombre 0.5, Huile d\'olive, Sel',
    `Rincer les 120 g de lentilles et les cuire 10 minutes dans une casserole avec 60 cl d'eau, sans sel.
     Ajouter les 100 g de riz, 1 c. à c. de cumin et du sel. Couvrir et cuire 15 minutes à feu doux : le riz et les lentilles doivent absorber toute l'eau. Laisser reposer 5 minutes à couvert.
     Pendant ce temps, éplucher les 3 oignons, les couper en deux et les émincer en demi-lunes fines de 2 mm.
     Chauffer 4 c. à s. d'huile d'olive dans une poêle à feu moyen et faire frire les oignons 15 minutes en remuant souvent : ils doivent être bruns et croustillants. Les égoutter sur du papier absorbant et saler.
     Couper le demi-concombre en dés et le mélanger aux 100 g de yaourt grec avec une pincée de sel.
     Servir les lentilles au riz surmontées d'oignons frits, avec le yaourt au concombre.`,
  ),
  recipe(
    'Fattoush au poulet',
    '🥗 plat volaille 25 facile 1 poele 2',
    'Blanc de poulet 2, Pain pita 2, Salade verte 0.5, Tomate 2, Concombre 1, Radis 0.5, Menthe 1, Persil 1, Citron 1, Huile d\'olive, Sel',
    `Saler les 2 blancs de poulet et les cuire dans une poêle à feu moyen avec un filet d'huile, 6 minutes par face. Les laisser tiédir et les trancher.
     Couper les 2 pitas en carrés de 3 cm. Les faire griller 4 minutes dans la poêle avec 2 c. à s. d'huile d'olive, en remuant : ils doivent être dorés et croustillants. Saler.
     Laver la demi-salade et la couper en lanières. Couper les 2 tomates en quartiers et le concombre en demi-rondelles épaisses. Couper les radis en fines rondelles.
     Effeuiller la menthe et le persil.
     Vinaigrette : le jus du citron, 4 c. à s. d'huile d'olive et du sel.
     Dans un saladier, mélanger les légumes, les herbes et la vinaigrette.
     Ajouter le pain croustillant et le poulet au dernier moment, pour que le pain reste craquant.`,
  ),
  recipe(
    'Kofta de bœuf au four & boulgour',
    '🍢 plat viande 35 facile 1 four,casserole 2',
    'Steak haché 300, Oignon 0.5, Cumin, Cannelle, Persil 1, Boulgour 150, Tomate 1, Yaourt grec 100, Huile d\'olive, Sel',
    `Préchauffer le four à 220 °C.
     Éplucher le demi-oignon, le râper et le presser pour retirer son jus. Hacher le persil.
     Mélanger les 300 g de viande hachée avec l'oignon, 1 c. à c. de cumin, une pincée de cannelle, le persil et du sel.
     Former 8 boudins de 8 cm en serrant bien la viande, et les poser sur une plaque couverte de papier cuisson.
     Cuire 15 minutes en les retournant à mi-cuisson : ils doivent être dorés et cuits à cœur.
     Pendant ce temps, couper la tomate en petits dés. Les mettre dans une casserole avec 150 g de boulgour, 300 ml d'eau, un filet d'huile et du sel.
     Porter à ébullition, couvrir et cuire 10 minutes à feu doux, puis laisser gonfler 5 minutes.
     Servir les kofta sur le boulgour, avec 100 g de yaourt grec salé.`,
  ),

  // ---------------------------------------------------------------- Amériques
  recipe(
    'Jambalaya végétarien',
    '🌶️ plat vege 40 facile 1 casserole 2',
    'Riz 150, Haricots rouges 1, Poivron 1, Oignon 1, Céleri 1, Tomates concassées 1, Paprika, Bouillon cube 1, Huile d\'olive, Sel',
    `Éplucher l'oignon et le hacher. Épépiner le poivron et couper la branche de céleri en dés d'1 cm.
     Dissoudre le cube de bouillon dans 40 cl d'eau chaude.
     Chauffer 2 c. à s. d'huile d'olive dans une cocotte à feu moyen et faire revenir l'oignon, le poivron et le céleri 5 minutes.
     Ajouter les 150 g de riz et 2 c. à c. de paprika et remuer 1 minute.
     Ajouter la boîte de tomates concassées et le bouillon, saler, couvrir et cuire 18 minutes à feu doux.
     Égoutter et rincer les haricots rouges, les ajouter 5 minutes avant la fin.
     Laisser reposer 5 minutes à couvert avant de servir.`,
  ),
  recipe(
    'Sloppy joes',
    '🍔 plat viande 25 facile 1 poele 2',
    'Steak haché 300, Oignon 1, Poivron 0.5, Ketchup 60, Sauce Worcestershire, Moutarde, Pain à burger 2, Salade verte 0.25',
    `Éplucher l'oignon et le hacher. Épépiner le demi-poivron et le couper en petits dés.
     Chauffer un filet d'huile dans une poêle à feu moyen et faire revenir l'oignon et le poivron 4 minutes.
     Ajouter les 300 g de viande hachée, monter à feu vif et la cuire 5 minutes en l'émiettant.
     Ajouter 60 g de ketchup, 1 c. à s. de sauce Worcestershire, 1 c. à c. de moutarde et 5 cl d'eau.
     Mijoter 10 minutes à feu doux : la sauce doit épaissir et enrober la viande.
     Toaster les 2 pains coupés en deux.
     Garnir de salade, puis d'une généreuse cuillerée de viande en sauce, et refermer.`,
  ),
  recipe(
    'Mac & cheese au bacon',
    '🥓 plat viande 30 facile 1 casserole,four 2',
    'Coquillettes 200, Bacon 4, Cheddar 120, Lait 300, Beurre 20, Farine 20, Chapelure 20',
    `Préchauffer le four à 200 °C.
     Cuire les 200 g de coquillettes dans une grande casserole d'eau bouillante salée, 2 minutes de moins qu'indiqué. Les égoutter.
     Griller les 4 tranches de bacon 4 minutes dans une poêle à sec, puis les émietter.
     Sauce : dans la casserole rincée, faire fondre 20 g de beurre, ajouter 20 g de farine et fouetter 1 minute. Verser les 300 ml de lait en fouettant, puis cuire 4 minutes jusqu'à ce qu'elle nappe.
     Hors du feu, ajouter les 120 g de cheddar râpé et remuer jusqu'à ce qu'il fonde.
     Mélanger les pâtes, le bacon et la sauce, et verser dans un plat à gratin.
     Couvrir de 20 g de chapelure et gratiner 12 minutes : le dessus doit être doré et croustillant.`,
  ),
  recipe(
    'Quesadillas haricots rouges & maïs',
    '🫓 plat vege 20 facile 1 poele 2',
    'Tortilla de blé 4, Haricots rouges 1, Maïs en boîte 0.5, Cheddar 100, Cumin, Coriandre 1, Crème fraîche 50, Citron vert 1',
    `Égoutter et rincer les haricots rouges. Les écraser grossièrement à la fourchette avec ½ c. à c. de cumin, le jus d'un demi-citron vert et une pincée de sel.
     Égoutter la demi-boîte de maïs. Râper les 100 g de cheddar.
     Étaler les haricots sur 2 tortillas, puis répartir le maïs et le cheddar. Couvrir des 2 autres tortillas en appuyant.
     Chauffer une grande poêle à feu moyen, sans matière grasse, et cuire chaque quesadilla 2 minutes par face : elle doit être dorée et le fromage fondu. La retourner à l'aide d'une assiette.
     Couper en 4 parts et servir avec 50 g de crème fraîche, la coriandre ciselée et le reste du citron vert.`,
  ),
  recipe(
    'Poulet cajun & maïs grillé',
    '🌽 plat volaille 30 facile 1 poele,four 2',
    'Blanc de poulet 2, Paprika, Cumin, Ail 1, Origan, Maïs en boîte 1, Pomme de terre 400, Beurre 15, Salade verte 0.5, Sel',
    `Préchauffer le four à 200 °C.
     Éplucher la gousse d'ail et la râper. Mélanger avec 1 c. à c. de paprika, ½ c. à c. de cumin, ½ c. à c. d'origan, un filet d'huile et du sel.
     Frotter les 2 blancs de poulet avec ce mélange.
     Laver les 400 g de pommes de terre et les couper en quartiers. Les mettre dans un plat avec un filet d'huile et du sel, et poser le poulet par-dessus.
     Rôtir 20 minutes : le poulet doit être doré et le jus clair, les pommes de terre tendres (les laisser 5 minutes de plus si besoin).
     Pendant ce temps, égoutter le maïs et le faire griller 5 minutes dans une poêle à feu vif avec 15 g de beurre, sans trop remuer : les grains doivent dorer par endroits. Saler.
     Servir le poulet tranché avec les pommes de terre, le maïs et la salade.`,
  ),
  recipe(
    'Ceviche de cabillaud & patate douce',
    '🍋 plat poisson 30 moyen 2 sans-cuisson,casserole 2',
    'Cabillaud 300, Citron vert 4, Oignon rouge 0.5, Coriandre 1, Piment, Patate douce 1, Avocat 1, Sel',
    `Éplucher la patate douce, la couper en rondelles d'1 cm et la cuire 12 minutes dans une casserole d'eau salée : elle doit être tendre mais tenir. L'égoutter et la laisser refroidir.
     Couper les 300 g de cabillaud (très frais, ou surgelé puis décongelé au frais) en dés d'1,5 cm en retirant la peau et les arêtes.
     Éplucher le demi-oignon rouge et l'émincer très finement.
     Dans un plat en verre, mélanger le poisson avec l'oignon, une pincée de piment, du sel et le jus des 4 citrons verts : le poisson doit être couvert de jus.
     Réserver 15 minutes au frais : l'acidité « cuit » le poisson, qui devient blanc et opaque.
     Couper l'avocat en dés.
     Servir le ceviche égoutté avec la patate douce, l'avocat et la coriandre ciselée.`,
  ),

  // ---------------------------------------------------------------- mer
  recipe(
    'Cabillaud en croûte de chorizo',
    '🐟 plat poisson 25 facile 2 four 2',
    'Cabillaud 300, Chorizo 40, Chapelure 20, Pomme de terre 400, Huile d\'olive, Sel',
    `Préchauffer le four à 210 °C.
     Éplucher les 400 g de pommes de terre et les couper en dés de 2 cm. Les mélanger avec 2 c. à s. d'huile d'olive et du sel sur une plaque, et les rôtir 25 minutes en remuant à mi-cuisson.
     Pendant ce temps, retirer la peau des 40 g de chorizo et le mixer avec 20 g de chapelure jusqu'à une poudre grossière et rouge.
     Couper les 300 g de cabillaud en 2 portions, les éponger et les saler légèrement.
     Presser le mélange au chorizo sur le dessus du poisson en tassant.
     Poser le poisson sur la plaque avec les pommes de terre pour les 12 dernières minutes : la croûte doit être croustillante et le poisson nacré.`,
  ),
  recipe(
    'Brochettes de crevettes & ananas',
    '🍍 plat poisson 20 facile 2 poele,airfryer,casserole 2',
    'Crevette 300, Ananas 0.5, Poivron 1, Sauce soja 20, Miel 10, Riz 150, Citron vert 1',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Décortiquer les 300 g de crevettes en gardant le bout de la queue.
     Couper le demi-ananas en cubes de 2,5 cm. Épépiner le poivron et le couper en carrés de 2,5 cm.
     Enfiler sur les piques, en alternant, les crevettes, l'ananas et le poivron.
     Mélanger 20 g de sauce soja et 10 g de miel, et en badigeonner les brochettes.
     Les griller 6 minutes dans une poêle chaude huilée en les retournant (ou 8 minutes à 200 °C à l'airfryer) : les crevettes doivent être roses et l'ananas caramélisé.
     Servir sur le riz avec le citron vert en quartiers.`,
  ),
  recipe(
    'Bouillabaisse simplifiée',
    '🐟 plat poisson 50 moyen 3 casserole 4',
    'Cabillaud 400, Filet de colin 300, Moules 500, Tomates concassées 1, Fenouil 1, Oignon 1, Ail 3, Curcuma, Orange 1, Pomme de terre 400, Baguette 0.5, Huile d\'olive, Sel',
    `Gratter et rincer les 500 g de moules. Jeter celles qui sont cassées ou ouvertes.
     Éplucher l'oignon et les 3 gousses d'ail et les hacher. Couper les tiges du fenouil et émincer le bulbe finement.
     Chauffer 3 c. à s. d'huile d'olive dans une grande cocotte à feu moyen et faire revenir l'oignon, le fenouil et l'ail 6 minutes.
     Ajouter la boîte de tomates concassées, 1 c. à c. de curcuma, le zeste de l'orange prélevé en ruban et 1 litre d'eau. Saler.
     Éplucher les 400 g de pommes de terre, les couper en rondelles d'1 cm et les ajouter. Cuire 15 minutes à frémissements.
     Couper le cabillaud et le colin en morceaux de 4 cm. Les poser dans le bouillon, puis les moules par-dessus.
     Couvrir et cuire 8 minutes à frémissements : le poisson doit être nacré et les moules ouvertes. Ne pas remuer pour ne pas casser le poisson.
     Griller la demi-baguette en tranches et servir la soupe avec les tranches au fond des assiettes.`,
  ),
  recipe(
    'Pavé de saumon, beurre blanc & poireaux',
    '🐟 plat poisson 30 moyen 2 poele,casserole 2',
    'Pavé de saumon 2, Échalote 2, Vin blanc 80, Vinaigre de vin 30, Beurre 80, Poireau 2, Riz 150, Sel',
    `Cuire 150 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Couper la racine et le vert foncé des 2 poireaux, les rincer et les émincer finement. Les faire fondre 12 minutes à couvert dans une poêle avec une noix des 80 g de beurre, à feu doux. Saler.
     Couper le reste du beurre en petits dés et le garder au réfrigérateur : il doit être bien froid.
     Éplucher les 2 échalotes et les ciseler très finement. Les mettre dans une petite casserole avec 80 ml de vin blanc et 30 ml de vinaigre de vin.
     Faire réduire à feu moyen jusqu'à ce qu'il ne reste qu'une cuillère à soupe de liquide (8 minutes).
     Baisser à feu très doux et ajouter le beurre froid quelques dés à la fois en fouettant sans arrêt : la sauce devient mousseuse et épaisse. Ne jamais la laisser bouillir. Saler.
     Pendant ce temps, cuire les 2 pavés de saumon côté peau dans une poêle à feu moyen, 7 minutes sans les retourner.
     Servir le saumon sur les poireaux, nappé de beurre blanc, avec le riz.`,
  ),
  recipe(
    'Croquettes de saumon & pommes de terre',
    '🐟 plat poisson 35 facile 2 casserole,poele,airfryer 2',
    'Pavé de saumon 2, Pomme de terre 400, Œuf 1, Aneth 1, Chapelure 50, Citron 1, Salade verte 0.5, Yaourt grec 80, Sel',
    `Éplucher les 400 g de pommes de terre, les couper en morceaux et les cuire 15 minutes dans une casserole d'eau salée.
     Ajouter les 2 pavés de saumon sans la peau dans la casserole pour les 6 dernières minutes. Égoutter le tout.
     Écraser les pommes de terre et le saumon à la fourchette, puis laisser tiédir.
     Ajouter l'œuf, l'aneth ciselé, le zeste râpé du citron et du sel. Mélanger.
     Former 8 croquettes de 6 cm de diamètre et 2 cm d'épaisseur avec les mains humides.
     Les rouler dans 50 g de chapelure en appuyant.
     Les dorer 3 minutes par face dans une poêle à feu moyen avec 2 c. à s. d'huile (ou 12 minutes à 200 °C à l'airfryer, vaporisées d'huile) : elles doivent être dorées et croustillantes.
     Servir avec 80 g de yaourt grec mélangé au jus du citron, et la salade.`,
  ),
  recipe(
    'Tagliatelles aux crevettes & tomates cerises',
    '🦐 plat poisson 20 facile 2 casserole,poele 2',
    'Tagliatelles 200, Crevette 250, Tomate cerise 200, Ail 2, Basilic 1, Vin blanc 50, Huile d\'olive, Sel',
    `Porter une grande casserole d'eau à ébullition et la saler.
     Éplucher les 2 gousses d'ail et les émincer. Couper les 200 g de tomates cerises en deux. Décortiquer les 250 g de crevettes si besoin.
     Cuire les 200 g de tagliatelles le temps indiqué sur le paquet. Garder une demi-tasse d'eau de cuisson, puis égoutter.
     Pendant ce temps, chauffer 2 c. à s. d'huile d'olive dans une grande poêle à feu moyen et faire sauter l'ail et les tomates 3 minutes : elles doivent commencer à éclater.
     Verser 50 ml de vin blanc et laisser bouillonner 1 minute.
     Ajouter les crevettes et cuire 3 minutes : elles deviennent roses. Saler.
     Ajouter les pâtes, 2 c. à s. d'eau de cuisson et les feuilles de basilic, et mélanger 1 minute.`,
  ),
  recipe(
    'Sardines poêlées, pommes de terre & salade',
    '🐟 plat poisson 15 facile 1 poele,casserole 2',
    'Sardines en boîte 2, Pomme de terre 400, Salade verte 0.5, Tomate 2, Citron 1, Persil 1, Huile d\'olive, Sel',
    `Laver les 400 g de pommes de terre et les cuire entières 20 minutes dans une casserole d'eau froide salée portée à ébullition. Les couper en deux.
     Égoutter les 2 boîtes de sardines délicatement pour ne pas les casser.
     Chauffer une poêle à feu moyen avec un filet d'huile d'olive et réchauffer les sardines 2 minutes par face : la peau doit dorer légèrement.
     Couper les 2 tomates en quartiers et laver la demi-salade.
     Assaisonner la salade et les tomates d'huile d'olive, de jus de citron et de sel.
     Servir les sardines avec les pommes de terre, la salade, du persil haché et le reste du citron.`,
  ),

  // ---------------------------------------------------------------- one pot & cocotte
  recipe(
    'One pot pasta poulet & champignons',
    '🍝 plat volaille 25 facile 1 casserole 2',
    'Penne 200, Blanc de poulet 1, Champignon de Paris 150, Oignon 1, Bouillon cube 1, Crème liquide 80, Parmesan 30, Thym',
    `Couper le blanc de poulet en dés d'1,5 cm. Nettoyer les 150 g de champignons et les émincer. Éplucher l'oignon et l'émincer finement.
     Dissoudre le cube de bouillon dans 60 cl d'eau chaude.
     Mettre dans une grande casserole les 200 g de penne crues, le poulet, les champignons, l'oignon, du thym et le bouillon.
     Porter à ébullition à feu vif.
     Cuire 12 minutes à gros frémissements en remuant souvent pour que les pâtes ne collent pas : le bouillon doit être presque entièrement absorbé et le poulet cuit.
     Hors du feu, ajouter 80 ml de crème liquide et 30 g de parmesan râpé, et mélanger jusqu'à ce que ce soit crémeux.`,
  ),
  recipe(
    'One pot riz, chorizo & poivrons',
    '🍚 plat viande 30 facile 1 casserole 2',
    'Riz 150, Chorizo 80, Poivron 1, Oignon 1, Tomates concassées 1, Paprika, Bouillon cube 1, Petits pois surgelés 80',
    `Retirer la peau des 80 g de chorizo et le couper en rondelles. Éplucher l'oignon et l'émincer. Épépiner le poivron et le couper en lanières.
     Dissoudre le cube de bouillon dans 35 cl d'eau chaude.
     Dans une casserole à feu moyen, dorer le chorizo 2 minutes : il rend une huile rouge. Ajouter l'oignon et le poivron et cuire 5 minutes.
     Ajouter les 150 g de riz et 1 c. à c. de paprika et remuer 1 minute.
     Ajouter la boîte de tomates concassées et le bouillon, couvrir et cuire 18 minutes à feu doux sans remuer.
     Ajouter les 80 g de petits pois 5 minutes avant la fin.
     Laisser reposer 5 minutes à couvert avant de servir.`,
  ),
  recipe(
    'One pot lentilles corail, épinards & feta',
    '🫘 plat vege 25 facile 1 casserole 2',
    'Lentilles corail 150, Épinard frais 100, Tomates concassées 1, Oignon 1, Cumin, Feta 80, Pain pita 2, Sel',
    `Éplucher l'oignon et le hacher.
     Chauffer un filet d'huile dans une casserole à feu moyen et faire revenir l'oignon 4 minutes avec 1 c. à c. de cumin.
     Rincer les 150 g de lentilles corail et les ajouter avec la boîte de tomates concassées et 40 cl d'eau. Saler légèrement.
     Cuire 15 minutes à feu doux en remuant souvent : les lentilles se défont et épaississent le plat.
     Ajouter les 100 g d'épinards et remuer 1 minute jusqu'à ce qu'ils tombent.
     Servir avec les 80 g de feta émiettée par-dessus et les pitas réchauffées.`,
  ),
  recipe(
    'One pot gnocchis tomate & mozzarella',
    '🍅 plat vege 20 facile 1 poele 2',
    'Gnocchis 500, Coulis de tomate 300, Épinard frais 80, Mozzarella 1, Ail 1, Basilic 1, Sel',
    `Éplucher la gousse d'ail et la hacher.
     Dans une grande poêle à bords hauts, chauffer 300 g de coulis de tomate avec l'ail, 10 cl d'eau et du sel jusqu'à frémissement.
     Ajouter les 500 g de gnocchis crus et cuire 6 minutes en remuant : ils cuisent directement dans la sauce et l'épaississent.
     Ajouter les 80 g d'épinards et remuer 1 minute.
     Égoutter la mozzarella, la déchirer en morceaux et la poser sur les gnocchis.
     Couvrir 2 minutes pour la faire fondre, puis parsemer de basilic.`,
  ),
  recipe(
    'One pot coquillettes au poulet & citron',
    '🍋 plat volaille 25 facile 1 casserole 2',
    'Coquillettes 180, Blanc de poulet 2, Citron 1, Ail 1, Bouillon cube 1, Épinard frais 80, Parmesan 30',
    `Couper les 2 blancs de poulet en dés d'1,5 cm. Éplucher la gousse d'ail et la hacher.
     Dissoudre le cube de bouillon dans 50 cl d'eau chaude. Laver le citron, râper son zeste et presser son jus.
     Dans une casserole à feu moyen-vif avec un filet d'huile, dorer le poulet 4 minutes avec l'ail.
     Ajouter les 180 g de coquillettes et le bouillon. Porter à ébullition et cuire 10 minutes en remuant souvent : le bouillon doit être presque absorbé.
     Ajouter les 80 g d'épinards, le zeste, le jus de citron et 30 g de parmesan râpé, et mélanger 1 minute : la sauce devient crémeuse.
     Servir aussitôt.`,
  ),

  // ---------------------------------------------------------------- airfryer
  recipe(
    'Poisson pané & frites à l\'airfryer',
    '🐠 plat poisson 25 facile 1 airfryer 2',
    'Poisson pané 4, Frites surgelées 400, Salade verte 0.5, Citron 1, Mayonnaise',
    `Étaler les 400 g de frites surgelées dans le panier de l'airfryer et les cuire 12 minutes à 200 °C en secouant à mi-cuisson.
     Ajouter les 4 poissons panés par-dessus, sans qu'ils se chevauchent.
     Poursuivre 10 minutes en secouant délicatement à mi-cuisson : la panure doit être dorée et les frites croustillantes.
     Pendant ce temps, laver et assaisonner la demi-salade. Couper le citron en quartiers.
     Servir avec le citron et de la mayonnaise.`,
  ),
  recipe(
    'Chipolatas, pommes de terre & oignons à l\'airfryer',
    '🌭 plat viande 30 facile 1 airfryer 2',
    'Chipolata 6, Pomme de terre 500, Oignon 1, Thym, Moutarde, Huile d\'olive, Sel',
    `Laver les 500 g de pommes de terre et les couper en quartiers de 3 cm. Éplucher l'oignon et le couper en 8 quartiers.
     Les mélanger avec 1 c. à s. d'huile d'olive, du thym et du sel.
     Cuire 15 minutes à 200 °C à l'airfryer en secouant à mi-cuisson.
     Piquer les 6 chipolatas à la fourchette et les poser sur les pommes de terre.
     Poursuivre 12 minutes en secouant à mi-cuisson : les chipolatas doivent être dorées et les pommes de terre tendres.
     Servir avec de la moutarde.`,
  ),
  recipe(
    'Brocolis & pois chiches rôtis, sauce yaourt-citron',
    '🥦 plat vege 25 facile 1 airfryer,casserole 2',
    'Brocoli 1, Pois chiches 1, Paprika, Yaourt grec 120, Citron 1, Ail 1, Quinoa 120, Huile d\'olive, Sel',
    `Rincer 120 g de quinoa et le cuire dans 240 ml d'eau salée, 12 minutes à feu doux et à couvert. Laisser gonfler 5 minutes.
     Détacher le brocoli en bouquets de 3 cm. Égoutter, rincer et sécher les pois chiches.
     Les mélanger avec 2 c. à s. d'huile d'olive, 1 c. à c. de paprika et du sel.
     Cuire 15 minutes à 200 °C à l'airfryer en secouant toutes les 5 minutes : le brocoli doit être grillé sur les pointes et les pois chiches croustillants.
     Sauce : éplucher la gousse d'ail et la râper. La mélanger aux 120 g de yaourt grec avec le jus du citron et une pincée de sel.
     Servir les légumes rôtis sur le quinoa, nappés de sauce.`,
  ),
  recipe(
    'Croque-poulet barbecue à l\'airfryer',
    '🍗 plat volaille 20 facile 1 poele,airfryer 2',
    'Pain de mie 4, Blanc de poulet 1, Sauce barbecue 30, Cheddar 60, Oignon rouge 0.5, Salade verte 0.5',
    `Saler le blanc de poulet et le cuire dans une poêle à feu moyen avec un filet d'huile, 6 minutes par face.
     Le laisser tiédir, puis l'émincer finement et le mélanger avec 30 g de sauce barbecue.
     Éplucher le demi-oignon rouge et l'émincer très finement. Râper les 60 g de cheddar.
     Sur 2 tranches de pain de mie, répartir la moitié du cheddar, le poulet, l'oignon, puis le reste du cheddar. Refermer avec les 2 autres tranches.
     Cuire 8 minutes à 180 °C à l'airfryer en retournant à mi-cuisson : le pain doit être doré et le fromage fondu.
     Couper en triangles et servir avec la demi-salade.`,
  ),
]
