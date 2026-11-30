import { recipe } from './dsl'

/** Lot 1 : classiques familiaux, pâtes, gratins, mijotés. */
export const PLATS_1 = [
  recipe(
    'Spaghetti carbonara',
    '🍝 plat viande 20 facile 1 casserole,poele 2',
    'Spaghetti 200, Lardons fumés 120, Œuf 2, Parmesan 50, Poivre, Sel',
    `Porter une grande casserole d'eau à ébullition et la saler (10 g par litre).
     Chauffer une poêle à feu moyen, sans matière grasse, et y faire dorer les 120 g de lardons 6 à 8 minutes en remuant : ils doivent rendre leur gras et devenir croustillants. Couper le feu.
     Dans un bol, battre les 2 œufs avec les 50 g de parmesan râpé et beaucoup de poivre fraîchement moulu, jusqu'à obtenir une crème épaisse.
     Cuire les 200 g de spaghetti le temps indiqué sur le paquet. Avant d'égoutter, prélever une louche d'eau de cuisson.
     Verser les spaghetti égouttés dans la poêle des lardons, hors du feu, et mélanger pour les enrober du gras.
     Attendre 30 secondes que la poêle tiédisse un peu, puis verser le mélange œufs-parmesan et 3 à 4 c. à s. d'eau de cuisson en remuant vivement avec une pince : la sauce doit devenir crémeuse et brillante, sans grumeaux d'œuf cuit. Si elle épaissit trop, ajouter un peu d'eau de cuisson.
     Servir aussitôt, avec un tour de poivre.`,
  ),
  recipe(
    'Spaghetti bolognaise',
    '🍝 plat viande 45 facile 1 casserole 2',
    'Spaghetti 200, Steak haché 250, Oignon 1, Carotte 1, Ail 1, Tomates concassées 1, Concentré de tomate 15, Origan, Parmesan 30, Huile d\'olive, Sel, Poivre',
    `Éplucher l'oignon, la carotte et la gousse d'ail, puis les hacher en tout petits dés de 3 mm : ils doivent fondre dans la sauce.
     Chauffer 2 c. à s. d'huile d'olive dans une casserole à feu moyen et faire suer ce hachis 5 minutes en remuant : il doit devenir tendre et translucide, sans colorer.
     Ajouter les 250 g de viande hachée, monter à feu vif et l'émietter à la spatule en la faisant dorer 5 minutes.
     Ajouter la boîte de tomates concassées, 15 g de concentré de tomate, 1 c. à c. d'origan, du sel et du poivre.
     Couvrir et laisser mijoter 30 minutes à feu très doux, en remuant de temps en temps : la sauce doit épaissir et devenir plus foncée.
     Pendant les 10 dernières minutes, cuire les 200 g de spaghetti dans une grande casserole d'eau bouillante salée, puis les égoutter.
     Mélanger les spaghetti avec la sauce et servir avec les 30 g de parmesan râpé.`,
  ),
  recipe(
    'Lasagnes à la bolognaise',
    '🫕 plat viande 90 moyen 2 casserole,four 4',
    'Feuilles de lasagne 250, Steak haché 400, Oignon 1, Carotte 1, Tomates concassées 2, Beurre 40, Farine 40, Lait 500, Muscade, Gruyère râpé 100, Huile d\'olive, Sel, Poivre',
    `Éplucher l'oignon et la carotte et les hacher en petits dés de 3 mm.
     Dans une cocotte, chauffer 2 c. à s. d'huile d'olive à feu moyen et faire suer le hachis 5 minutes. Ajouter les 400 g de viande hachée et la faire dorer 5 minutes à feu vif en l'émiettant.
     Ajouter les 2 boîtes de tomates concassées, saler, poivrer et laisser mijoter 30 minutes à feu doux, à demi couvert : la sauce doit être épaisse.
     Béchamel : dans une casserole, faire fondre 40 g de beurre à feu moyen, ajouter 40 g de farine et fouetter 1 minute sans laisser colorer.
     Verser les 500 ml de lait froid petit à petit en fouettant sans arrêt pour éviter les grumeaux, puis cuire 5 minutes en fouettant jusqu'à ce que la sauce nappe la cuillère. Saler, poivrer et râper un peu de muscade.
     Préchauffer le four à 180 °C.
     Dans un plat à four, étaler une fine couche de béchamel, puis alterner feuilles de lasagne, bolognaise et béchamel, sur 3 ou 4 couches. Finir par une couche de béchamel et parsemer de 100 g de gruyère râpé.
     Cuire 40 minutes : le dessus doit être bien doré et la pointe d'un couteau traverser les pâtes sans résistance.
     Laisser reposer 10 minutes avant de couper : les parts se tiennent mieux.`,
  ),
  recipe(
    'Chili con carne',
    '🌶️ plat viande 60 facile 1 casserole 4',
    'Steak haché 400, Haricots rouges 2, Tomates concassées 2, Oignon 1, Poivron 1, Ail 2, Cumin, Paprika, Piment, Riz 300, Huile d\'olive, Sel',
    `Éplucher l'oignon et le hacher en petits dés. Épépiner le poivron et le couper en dés d'1 cm. Éplucher les 2 gousses d'ail et les hacher finement.
     Chauffer 2 c. à s. d'huile d'olive dans une cocotte à feu moyen et faire revenir l'oignon, le poivron et l'ail 5 minutes.
     Ajouter les 400 g de viande hachée, monter à feu vif et la faire dorer 5 minutes en l'émiettant.
     Ajouter 2 c. à c. de cumin, 2 c. à c. de paprika et une pincée de piment (plus si on aime relevé), et remuer 1 minute.
     Verser les 2 boîtes de tomates concassées et un demi-verre d'eau. Égoutter et rincer les 2 boîtes de haricots rouges et les ajouter. Saler.
     Laisser mijoter 40 minutes à feu doux, à demi couvert, en remuant de temps en temps : la sauce doit être épaisse et les saveurs bien fondues.
     Pendant les 15 dernières minutes, cuire 300 g de riz dans une grande casserole d'eau bouillante salée, puis l'égoutter.
     Servir le chili sur le riz.`,
  ),
  recipe(
    'Hachis parmentier',
    '🥔 plat viande 60 facile 1 casserole,poele,four 4',
    'Pomme de terre 1000, Steak haché 500, Oignon 2, Lait 200, Beurre 40, Gruyère râpé 80, Persil 1, Muscade, Sel, Poivre',
    `Éplucher le kilo de pommes de terre et les couper en morceaux de 4 cm.
     Les mettre dans une grande casserole d'eau froide salée, porter à ébullition et cuire 25 minutes : la pointe d'un couteau doit s'enfoncer sans résistance.
     Pendant ce temps, éplucher les 2 oignons et les émincer finement.
     Dans une poêle à feu moyen, avec un filet d'huile, faire revenir les oignons 5 minutes jusqu'à ce qu'ils soient tendres et légèrement dorés.
     Ajouter les 500 g de viande hachée, monter à feu vif et la cuire 5 minutes en l'émiettant. Saler, poivrer, puis ajouter le persil haché.
     Égoutter les pommes de terre et les écraser au presse-purée avec 40 g de beurre et 200 ml de lait chaud. Saler et râper un peu de muscade.
     Préchauffer le four à 200 °C.
     Étaler la viande dans un plat à gratin, couvrir de purée en lissant, puis tracer des stries à la fourchette et parsemer de 80 g de gruyère râpé.
     Gratiner 20 minutes : le dessus doit être doré et croustillant.`,
  ),
  recipe(
    'Gratin dauphinois',
    '🥔 plat vege 75 facile 1 casserole,four 4',
    'Pomme de terre 1000, Crème liquide 300, Lait 300, Ail 1, Muscade, Beurre 10, Sel, Poivre',
    `Préchauffer le four à 160 °C.
     Éplucher la gousse d'ail, la couper en deux et frotter tout l'intérieur du plat à gratin avec la face coupée. Beurrer ensuite le plat avec 10 g de beurre.
     Éplucher le kilo de pommes de terre et les trancher en rondelles très fines de 2 à 3 mm (à la mandoline si possible). Ne pas les laver : l'amidon qu'elles gardent épaissit la crème.
     Dans une grande casserole, mettre les rondelles avec 300 ml de crème liquide et 300 ml de lait, du sel, du poivre et un peu de muscade râpée.
     Porter à frémissement et cuire 10 minutes à feu doux en remuant délicatement avec une spatule pour ne pas casser les rondelles : le liquide doit épaissir.
     Verser dans le plat et lisser la surface.
     Cuire 1 heure : le dessus doit être doré et la lame d'un couteau doit entrer sans résistance.
     Laisser reposer 10 minutes avant de servir.`,
  ),
  recipe(
    'Tartiflette',
    '🧀 plat viande 60 facile 2 casserole,four 4',
    'Pomme de terre 1000, Reblochon 1, Lardons fumés 200, Oignon 2, Vin blanc 100, Crème fraîche 100, Salade verte 1, Poivre',
    `Laver le kilo de pommes de terre et les cuire entières 20 minutes dans une casserole d'eau froide salée portée à ébullition : elles doivent être tendres mais encore fermes.
     Les égoutter, les peler encore chaudes et les couper en rondelles d'1 cm.
     Pendant ce temps, éplucher les 2 oignons et les émincer en fines demi-lunes.
     Dans une poêle (ou la casserole vidée) à feu moyen, faire revenir les 200 g de lardons 5 minutes, puis ajouter les oignons et cuire encore 5 minutes jusqu'à ce qu'ils soient dorés.
     Verser 100 ml de vin blanc et laisser bouillonner 2 minutes en grattant le fond.
     Préchauffer le four à 200 °C.
     Dans un plat à gratin, mélanger les pommes de terre, les lardons aux oignons et 100 g de crème fraîche. Poivrer.
     Couper le reblochon en deux dans l'épaisseur, comme un sandwich, et poser les deux moitiés sur les pommes de terre, croûte vers le haut.
     Cuire 25 minutes : le fromage doit être fondu et doré. Servir avec la salade lavée et assaisonnée.`,
  ),
  recipe(
    'Poulet à la crème & champignons',
    '🍄 plat volaille 30 facile 1 poele,casserole 2',
    'Blanc de poulet 2, Champignon de Paris 250, Échalote 1, Crème fraîche 150, Vin blanc 50, Riz 150, Persil 1, Beurre 15, Sel, Poivre',
    `Cuire 150 g de riz dans une grande casserole d'eau bouillante salée, puis l'égoutter.
     Couper les 2 blancs de poulet en morceaux de 3 cm.
     Éplucher l'échalote et la ciseler finement. Nettoyer les 250 g de champignons avec un papier humide, couper le bout terreux du pied et les émincer en lamelles de 3 mm.
     Faire fondre 15 g de beurre dans une poêle à feu moyen-vif et dorer le poulet 5 minutes en le retournant. Saler, poivrer et le réserver.
     Dans la même poêle, faire suer l'échalote 2 minutes, puis ajouter les champignons et les cuire 6 minutes en remuant : ils rendent d'abord leur eau, puis dorent quand elle s'est évaporée.
     Verser 50 ml de vin blanc et laisser bouillonner 1 minute en grattant le fond.
     Ajouter 150 g de crème fraîche, remettre le poulet et laisser mijoter 5 minutes à feu doux : la sauce doit napper.
     Parsemer de persil haché et servir avec le riz.`,
  ),
  recipe(
    'Bœuf bourguignon',
    '🍷 plat viande 180 moyen 3 casserole,poele 4',
    'Bœuf à braiser 800, Lardons 150, Carotte 3, Oignon 2, Champignon de Paris 250, Vin rouge 750, Farine 20, Ail 2, Laurier, Thym, Huile de tournesol, Sel, Poivre',
    `Couper les 800 g de bœuf en cubes de 4 cm et les éponger avec de l'essuie-tout : une viande sèche colore mieux.
     Chauffer 2 c. à s. d'huile dans une cocotte à feu vif et faire dorer les cubes en 3 ou 4 fois, 4 minutes par fournée, sans les entasser : chaque face doit être bien brune. Les réserver.
     Éplucher les 2 oignons et les émincer. Éplucher les 3 carottes et les couper en rondelles d'1 cm. Éplucher les 2 gousses d'ail et les écraser du plat de la lame.
     Dans la cocotte, à feu moyen, faire revenir les 150 g de lardons, les oignons et les carottes 5 minutes.
     Saupoudrer de 20 g de farine et remuer 1 minute : elle épaissira la sauce.
     Remettre la viande et son jus, verser la bouteille de vin rouge en grattant le fond, puis ajouter l'ail, 1 branche de thym et 1 feuille de laurier. Saler et poivrer.
     Porter à ébullition, puis couvrir et laisser mijoter 2 h 30 à feu très doux, à petits frémissements : la viande doit se défaire à la fourchette.
     Un quart d'heure avant la fin, nettoyer les 250 g de champignons, les couper en quatre et les faire dorer 6 minutes dans une poêle avec un filet d'huile, puis les ajouter dans la cocotte.
     Retirer le thym et le laurier et servir bien chaud.`,
  ),
  recipe(
    'Poulet basquaise',
    '🫑 plat volaille 50 facile 1 casserole 4',
    'Cuisse de poulet 4, Poivron 3, Oignon 2, Ail 2, Tomates concassées 1, Piment, Riz 300, Huile d\'olive, Sel',
    `Saler les 4 cuisses de poulet.
     Chauffer 2 c. à s. d'huile d'olive dans une cocotte à feu moyen-vif et dorer les cuisses 5 minutes de chaque côté, peau d'abord : elle doit être bien colorée. Les réserver.
     Pendant ce temps, épépiner les 3 poivrons et les couper en lanières d'1 cm. Éplucher les 2 oignons et les émincer en demi-lunes. Éplucher les 2 gousses d'ail et les hacher.
     Dans la cocotte, à feu moyen, faire fondre les oignons et les poivrons 10 minutes en remuant, avec l'ail les 2 dernières minutes : ils doivent être tendres.
     Ajouter la boîte de tomates concassées et une pincée de piment, saler, puis remettre les cuisses en les enfonçant dans la sauce.
     Couvrir et laisser mijoter 35 minutes à feu doux : la viande doit se détacher de l'os facilement.
     Pendant les 15 dernières minutes, cuire 300 g de riz dans une grande casserole d'eau bouillante salée et l'égoutter.
     Servir le poulet et sa sauce aux poivrons avec le riz.`,
  ),
  recipe(
    'Ratatouille',
    '🍆 plat vege 60 facile 1 casserole 4',
    'Aubergine 1, Courgette 2, Poivron 2, Tomate 4, Oignon 1, Ail 2, Herbes de Provence, Huile d\'olive, Sel, Poivre',
    `Couper l'aubergine, les 2 courgettes et les 2 poivrons épépinés en dés de 2 cm, tous de la même taille pour qu'ils cuisent ensemble.
     Plonger les 4 tomates 30 secondes dans l'eau bouillante, les peler (la peau se retire toute seule), retirer le cœur et les couper en dés.
     Éplucher l'oignon et l'émincer. Éplucher les 2 gousses d'ail et les hacher.
     Chauffer 3 c. à s. d'huile d'olive dans une grande cocotte à feu moyen et faire revenir l'oignon et l'ail 3 minutes.
     Ajouter l'aubergine et la faire dorer 5 minutes en remuant : elle boit l'huile, c'est normal.
     Ajouter les poivrons 3 minutes, puis les courgettes 3 minutes.
     Ajouter les tomates et 1 c. à s. d'herbes de Provence, saler et poivrer.
     Couvrir et laisser mijoter 40 minutes à feu doux en remuant de temps en temps, puis découvrir 10 minutes pour faire réduire le jus : les légumes doivent être fondants et le jus sirupeux.`,
  ),
  recipe(
    'Hachis de courge & lentilles',
    '🎃 plat vege 50 facile 1 casserole,four 4',
    'Courge butternut 1, Lentilles 200, Oignon 1, Carotte 1, Bouillon cube 1, Beurre 30, Comté 60, Cumin, Sel, Poivre',
    `Éplucher l'oignon et la carotte et les hacher en petits dés.
     Rincer les 200 g de lentilles et les mettre dans une casserole avec l'oignon, la carotte, le cube de bouillon émietté et trois fois leur volume d'eau.
     Cuire 20 minutes à petits frémissements : les lentilles doivent être tendres. Égoutter en gardant un peu de bouillon.
     Pendant ce temps, éplucher la butternut à l'économe, la couper en deux, retirer les graines à la cuillère et couper la chair en cubes de 3 cm.
     Cuire les cubes 15 minutes dans une casserole d'eau salée : la pointe d'un couteau doit s'y enfoncer facilement. Égoutter.
     Écraser la courge à la fourchette avec 30 g de beurre, du sel et du poivre.
     Préchauffer le four à 200 °C.
     Mélanger les lentilles avec 1 c. à c. de cumin et 3 c. à s. de bouillon, et les étaler dans un plat à gratin. Couvrir de purée de courge et parsemer de 60 g de comté râpé.
     Gratiner 15 minutes : le fromage doit être doré.`,
  ),
  recipe(
    'Saumon au four, haricots verts & citron',
    '🐟 plat poisson 25 facile 2 four 2',
    'Pavé de saumon 2, Haricot vert 300, Citron 1, Ail 1, Aneth 1, Huile d\'olive, Sel, Poivre',
    `Préchauffer le four à 200 °C.
     Équeuter les 300 g de haricots verts en coupant les deux bouts.
     Éplucher la gousse d'ail et la hacher finement.
     Sur une plaque couverte de papier cuisson, mélanger les haricots avec 1 c. à s. d'huile d'olive, l'ail et du sel, puis les étaler en une couche.
     Enfourner 5 minutes seuls : ils cuisent plus longtemps que le saumon.
     Pendant ce temps, couper le citron en fines rondelles. Saler et poivrer les 2 pavés de saumon.
     Poser les pavés sur les haricots, peau en dessous, avec 2 rondelles de citron et quelques brins d'aneth sur chacun.
     Cuire 12 à 13 minutes : le saumon doit être rose pâle à cœur et se détacher en lamelles. Servir avec le reste du citron.`,
  ),
  recipe(
    'Saumon teriyaki & riz',
    '🍣 plat poisson 25 facile 2 poele,casserole 2',
    'Pavé de saumon 2, Sauce soja 40, Miel 20, Gingembre frais 10, Ail 1, Riz 150, Graines de sésame 10, Oignon nouveau 1, Brocoli 1',
    `Cuire 150 g de riz dans une grande casserole d'eau bouillante salée, puis l'égoutter.
     Détacher le brocoli en petits bouquets de 3 cm et le cuire 6 minutes à la vapeur ou à l'eau bouillante salée : il doit rester vert vif.
     Éplucher la gousse d'ail. Gratter la peau des 10 g de gingembre. Les râper finement tous les deux.
     Mélanger 40 g de sauce soja, 20 g de miel, l'ail, le gingembre et 2 c. à s. d'eau.
     Chauffer un filet d'huile dans une poêle à feu moyen-vif et poser les 2 pavés de saumon côté peau. Les cuire 3 minutes sans les toucher.
     Les retourner, verser la sauce et laisser bouillonner 3 minutes en arrosant le saumon à la cuillère : la sauce devient sirupeuse et le laque.
     Émincer l'oignon nouveau en fines rondelles.
     Servir le saumon sur le riz avec le brocoli, napper du reste de sauce et parsemer de 10 g de graines de sésame et d'oignon nouveau.`,
  ),
  recipe(
    'Cabillaud en papillote, légumes du soleil',
    '🐟 plat poisson 30 facile 2 four 2',
    'Cabillaud 300, Courgette 1, Tomate cerise 150, Olives noires 30, Citron 1, Thym, Huile d\'olive, Sel, Poivre',
    `Préchauffer le four à 200 °C.
     Couper les bouts de la courgette et la trancher en rondelles très fines de 3 mm. Couper les 150 g de tomates cerises en deux.
     Préparer deux grandes feuilles de papier cuisson (40 cm environ).
     Au centre de chacune, étaler les rondelles de courgette en les faisant se chevaucher, puis répartir les tomates.
     Couper les 300 g de cabillaud en deux portions et les poser sur les légumes. Ajouter 30 g d'olives noires, une pincée de thym, une rondelle de citron, un filet d'huile d'olive, du sel et du poivre.
     Rabattre les bords du papier et les replier plusieurs fois sur eux-mêmes pour fermer hermétiquement la papillote.
     Cuire 18 minutes : le poisson doit être blanc nacré et se détacher en lamelles.
     Ouvrir les papillotes à table (attention à la vapeur) et arroser du jus du reste du citron.`,
  ),
  recipe(
    'Moules marinières & frites',
    '🦪 plat poisson 30 facile 2 casserole,airfryer 2',
    'Moules 1500, Échalote 2, Vin blanc 150, Persil 1, Beurre 20, Crème fraîche 50, Frites surgelées 400',
    `Lancer la cuisson des 400 g de frites au four ou à l'airfryer, selon le temps indiqué sur le paquet.
     Gratter les 1,5 kg de moules au couteau pour retirer les petits filaments (la barbe), puis les rincer dans plusieurs eaux.
     Jeter celles qui sont cassées ou qui restent ouvertes quand on tapote dessus : elles ne sont plus vivantes.
     Éplucher les 2 échalotes et les ciseler finement. Hacher le persil.
     Dans une grande casserole, faire fondre 20 g de beurre à feu moyen et faire suer les échalotes 2 minutes.
     Verser 150 ml de vin blanc, monter à feu vif, ajouter les moules et couvrir.
     Cuire 6 minutes à feu vif en secouant la casserole 2 ou 3 fois : toutes les moules doivent s'ouvrir. Jeter celles qui restent fermées.
     Ajouter 50 g de crème fraîche et le persil, remuer, et servir aussitôt dans des bols avec le jus, et les frites à côté.`,
  ),
  recipe(
    'Fish & chips à l\'airfryer',
    '🐠 plat poisson 30 facile 2 airfryer 2',
    'Filet de colin 300, Farine 30, Œuf 1, Chapelure 60, Pomme de terre 500, Citron 1, Mayonnaise, Cornichons 20, Paprika, Huile de tournesol, Sel',
    `Éplucher les 500 g de pommes de terre et les couper en frites d'1 cm d'épaisseur. Les rincer à l'eau froide et les sécher soigneusement dans un torchon.
     Les enrober d'1 c. à s. d'huile et de sel, puis les cuire 20 minutes à 200 °C à l'airfryer en secouant le panier deux fois : elles doivent être dorées et croustillantes. Les garder au chaud.
     Pendant ce temps, couper les 300 g de colin en 4 morceaux. Les éponger et les saler.
     Préparer trois assiettes : 30 g de farine, l'œuf battu, et 60 g de chapelure mélangée à 1 c. à c. de paprika.
     Passer chaque morceau dans la farine (tapoter pour retirer l'excédent), puis dans l'œuf, puis dans la chapelure en appuyant.
     Cuire 10 minutes à 190 °C à l'airfryer, avec un trait d'huile sur la panure, en retournant à mi-cuisson.
     Sauce : hacher finement 20 g de cornichons et les mélanger à 3 c. à s. de mayonnaise.
     Servir le poisson et les frites avec la sauce et le citron coupé en quartiers.`,
  ),
  recipe(
    'Pilons de poulet croustillants à l\'airfryer',
    '🍗 plat volaille 35 facile 1 airfryer 2',
    'Pilon de poulet 6, Paprika, Ail 1, Miel 15, Sauce soja 20, Pomme de terre 400, Huile d\'olive, Sel',
    `Éplucher la gousse d'ail et la râper finement.
     Dans un saladier, mélanger 1 c. à c. de paprika, l'ail, 15 g de miel, 20 g de sauce soja et 1 c. à s. d'huile.
     Y enrober les 6 pilons et laisser mariner 10 minutes (ou plus, au frais).
     Laver les 400 g de pommes de terre et les couper en quartiers de 3 cm, sans les éplucher. Les mélanger avec 1 c. à s. d'huile d'olive et du sel.
     Cuire les pilons 25 minutes à 190 °C à l'airfryer, en les retournant à mi-cuisson : la peau doit être caramélisée et le jus clair quand on pique près de l'os.
     Cuire ensuite les pommes de terre 20 minutes à 200 °C en secouant à mi-cuisson (ou en même temps si le panier est assez grand), en remettant les pilons 2 minutes à la fin pour les réchauffer.
     Servir aussitôt.`,
  ),
  recipe(
    'Poulet paprika & frites de patate douce',
    '🍠 plat volaille 30 facile 1 airfryer,four 2',
    'Blanc de poulet 2, Patate douce 2, Paprika, Cumin, Yaourt grec 100, Citron 0.5, Ail 1, Huile d\'olive, Sel',
    `Éplucher les 2 patates douces et les couper en bâtonnets d'1 cm d'épaisseur.
     Les enrober d'1 c. à s. d'huile d'olive, 1 c. à c. de paprika et du sel.
     Les cuire 18 minutes à 200 °C à l'airfryer en secouant toutes les 6 minutes (ou 25 minutes au four à 220 °C en les retournant) : elles doivent être dorées sur les bords. Les garder au chaud.
     Pendant ce temps, frotter les 2 blancs de poulet avec 1 c. à c. de paprika, ½ c. à c. de cumin, un filet d'huile et du sel.
     Les cuire 12 minutes à 190 °C à l'airfryer en les retournant à mi-cuisson (ou 18 minutes au four) : le jus doit être clair quand on les pique.
     Sauce : éplucher la gousse d'ail, la râper très finement et la mélanger aux 100 g de yaourt grec avec le jus du demi-citron et une pincée de sel.
     Trancher les blancs de poulet et servir avec les frites et la sauce.`,
  ),
  recipe(
    'Falafels à l\'airfryer, pita & sauce yaourt',
    '🧆 plat vege 35 facile 1 airfryer 2',
    'Pois chiches 1, Oignon 0.5, Ail 1, Persil 1, Coriandre 1, Cumin, Farine 20, Pain pita 2, Tomate 1, Concombre 0.5, Yaourt grec 100, Citron 0.5, Huile d\'olive, Sel',
    `Égoutter et rincer les pois chiches, puis les sécher dans un torchon.
     Éplucher le demi-oignon et la gousse d'ail. Effeuiller le persil et la coriandre.
     Mixer les pois chiches avec l'oignon, l'ail, les herbes, 1 c. à c. de cumin et du sel par à-coups, jusqu'à une texture grumeleuse (pas une purée). Ajouter 20 g de farine et mélanger.
     Former des boules de 3 cm avec les mains humides, et les aplatir légèrement : environ 12 falafels.
     Les badigeonner d'huile d'olive et les cuire 14 minutes à 190 °C à l'airfryer en les retournant à mi-cuisson : ils doivent être dorés et fermes.
     Pendant ce temps, couper la tomate en dés et le demi-concombre en fines demi-rondelles.
     Mélanger 100 g de yaourt grec avec le jus du demi-citron et une pincée de sel.
     Réchauffer les 2 pitas 1 minute à l'airfryer, les ouvrir et les garnir de falafels, de tomate, de concombre et de sauce.`,
  ),
  recipe(
    'Nuggets de poulet maison',
    '🍗 plat volaille 30 facile 1 airfryer,four 2',
    'Blanc de poulet 2, Farine 30, Œuf 1, Chapelure 80, Paprika, Frites surgelées 300, Ketchup, Sel',
    `Lancer la cuisson des 300 g de frites selon le temps indiqué sur le paquet (four ou airfryer).
     Couper les 2 blancs de poulet en morceaux de 3 cm sur 2 cm. Les saler.
     Préparer trois assiettes creuses : 30 g de farine, l'œuf battu, et 80 g de chapelure mélangée à 1 c. à c. de paprika.
     Passer chaque morceau dans la farine en tapotant pour retirer l'excédent, puis dans l'œuf, puis dans la chapelure en appuyant bien pour qu'elle adhère.
     Déposer les nuggets dans le panier de l'airfryer sans qu'ils se touchent et les vaporiser d'un peu d'huile.
     Les cuire 12 minutes à 190 °C (ou 18 minutes au four à 210 °C sur une plaque), en les retournant à mi-cuisson : ils doivent être dorés et croustillants.
     Servir avec les frites et le ketchup.`,
  ),
  recipe(
    'Escalopes de dinde panées & purée',
    '🥩 plat volaille 35 facile 1 poele,casserole 2',
    'Escalope de dinde 2, Farine 30, Œuf 1, Chapelure 60, Pomme de terre 600, Lait 150, Beurre 40, Citron 0.5, Muscade, Huile de tournesol, Sel',
    `Éplucher les 600 g de pommes de terre et les couper en morceaux de 4 cm. Les cuire 20 minutes dans une casserole d'eau froide salée portée à ébullition.
     Les égoutter et les écraser au presse-purée avec 30 g de beurre et 150 ml de lait chaud. Saler et râper un peu de muscade. Garder au chaud à couvert.
     Pendant ce temps, si les 2 escalopes sont épaisses, les aplatir entre deux feuilles de papier cuisson avec le fond d'une casserole jusqu'à 1 cm. Les saler.
     Préparer trois assiettes : 30 g de farine, l'œuf battu, 60 g de chapelure.
     Passer chaque escalope dans la farine, puis l'œuf, puis la chapelure en appuyant des deux côtés.
     Chauffer 2 c. à s. d'huile et 10 g de beurre dans une poêle à feu moyen. Quand le beurre mousse, cuire les escalopes 3 minutes par face : la panure doit être dorée et la viande blanche à cœur.
     Les égoutter sur du papier absorbant et servir avec la purée et un quartier de citron.`,
  ),
  recipe(
    'Boulettes de bœuf sauce tomate & spaghetti',
    '🍝 plat viande 40 facile 1 poele,casserole 2',
    'Steak haché 300, Œuf 1, Chapelure 30, Parmesan 30, Ail 1, Persil 1, Coulis de tomate 400, Basilic 1, Spaghetti 200, Huile d\'olive, Sel, Poivre',
    `Éplucher la gousse d'ail et la hacher finement. Hacher les feuilles de persil.
     Dans un saladier, mélanger à la main les 300 g de viande hachée, l'œuf, 30 g de chapelure, 30 g de parmesan râpé, l'ail, le persil, du sel et du poivre.
     Former des boulettes de la taille d'une noix (3 cm) en les roulant entre les paumes mouillées.
     Chauffer 1 c. à s. d'huile d'olive dans une poêle à feu moyen-vif et dorer les boulettes 5 minutes en les faisant rouler, pour qu'elles soient colorées de tous côtés.
     Verser 400 g de coulis de tomate, saler légèrement, couvrir et laisser mijoter 15 minutes à feu doux.
     Pendant ce temps, cuire les 200 g de spaghetti dans une grande casserole d'eau bouillante salée, puis les égoutter.
     Servir les spaghetti nappés de sauce et de boulettes, avec des feuilles de basilic déchirées.`,
  ),
  recipe(
    'Keftas à l\'airfryer & semoule aux herbes',
    '🧆 plat viande 30 facile 2 airfryer 2',
    'Steak haché 300, Oignon 0.5, Cumin, Ras el hanout, Coriandre 1, Menthe 1, Semoule 150, Yaourt grec 100, Citron 0.5, Huile d\'olive, Sel',
    `Éplucher le demi-oignon, le râper finement et le presser dans la main pour retirer son jus.
     Effeuiller la coriandre et la menthe et hacher finement les feuilles.
     Mélanger à la main les 300 g de viande hachée avec l'oignon, 1 c. à c. de cumin, 1 c. à c. de ras el hanout, la moitié des herbes et du sel.
     Former 8 petits boudins de 8 cm de long, en serrant bien la viande.
     Les cuire 10 minutes à 200 °C à l'airfryer en les retournant à mi-cuisson : ils doivent être dorés.
     Pendant ce temps, verser les 150 g de semoule dans un saladier avec une pincée de sel, couvrir de 150 ml d'eau bouillante, couvrir d'une assiette et laisser gonfler 5 minutes.
     L'égrener à la fourchette avec un filet d'huile d'olive et le reste des herbes.
     Mélanger les 100 g de yaourt grec avec le jus du demi-citron et une pincée de sel, et servir avec les keftas et la semoule.`,
  ),
  recipe(
    'Pad thaï aux crevettes',
    '🍜 plat poisson 30 moyen 2 poele 2',
    'Nouilles de riz 150, Crevette 200, Œuf 2, Pousses de soja 100, Oignon nouveau 1, Cacahuètes 30, Citron vert 1, Sauce soja 30, Sucre roux 15, Ail 1, Huile de tournesol, Coriandre 1',
    `Mettre les 150 g de nouilles de riz dans un saladier, les couvrir d'eau très chaude et les laisser tremper 10 minutes : elles doivent être souples mais encore un peu fermes. Les égoutter.
     Sauce : mélanger 30 g de sauce soja, 15 g de sucre roux et le jus d'un demi-citron vert jusqu'à ce que le sucre fonde.
     Éplucher la gousse d'ail et la hacher finement. Émincer l'oignon nouveau en tronçons de 2 cm. Concasser grossièrement les 30 g de cacahuètes.
     Décortiquer les 200 g de crevettes si besoin.
     Chauffer 1 c. à s. d'huile dans une grande poêle à feu vif et faire sauter l'ail et les crevettes 2 minutes : elles deviennent roses.
     Pousser les crevettes sur le côté, casser les 2 œufs dans l'espace libre et les brouiller 1 minute à la spatule.
     Ajouter les nouilles et la sauce et mélanger 2 minutes avec deux spatules pour bien les enrober.
     Ajouter les 100 g de pousses de soja et l'oignon nouveau 30 secondes : ils doivent rester croquants.
     Servir parsemé de cacahuètes et de coriandre, avec le reste du citron vert en quartiers.`,
  ),
  recipe(
    'Nouilles sautées au poulet & légumes',
    '🍜 plat volaille 25 facile 1 poele,casserole 2',
    'Nouilles chinoises 150, Blanc de poulet 1, Carotte 1, Poivron 1, Chou vert 0.25, Sauce soja 30, Huile de sésame, Ail 1, Gingembre frais 10, Huile de tournesol',
    `Cuire les 150 g de nouilles dans une casserole d'eau bouillante le temps indiqué sur le paquet, puis les égoutter et les rincer à l'eau froide pour qu'elles ne collent pas.
     Couper le blanc de poulet en fines lanières de 5 mm.
     Éplucher la carotte et la tailler en julienne (fins bâtonnets de 2 mm). Épépiner le poivron et le couper en fines lanières. Émincer le quart de chou vert en lanières de 5 mm.
     Éplucher la gousse d'ail et la hacher. Gratter la peau des 10 g de gingembre et le râper.
     Chauffer 1 c. à s. d'huile de tournesol dans une grande poêle à feu vif et saisir le poulet 3 minutes : il doit être doré. Le réserver.
     Dans la même poêle, faire sauter l'ail, le gingembre et les légumes 4 minutes à feu vif : ils doivent rester croquants.
     Remettre le poulet et les nouilles, arroser de 30 g de sauce soja et d'un filet d'huile de sésame, et mélanger 1 minute avec deux spatules.`,
  ),
  recipe(
    'Riz cantonais',
    '🍚 plat viande 25 facile 1 poele,casserole 2',
    'Riz 150, Œuf 2, Jambon blanc 2, Petits pois surgelés 100, Oignon nouveau 1, Sauce soja 20, Huile de tournesol',
    `Cuire les 150 g de riz la veille ou au moins 1 heure avant dans une casserole d'eau bouillante salée, l'égoutter et le laisser refroidir au frais : un riz froid saute sans coller.
     Battre les 2 œufs avec une pincée de sel.
     Chauffer 1 c. à c. d'huile dans une grande poêle à feu moyen, verser les œufs et les brouiller 1 minute à la spatule : ils doivent être juste pris. Les réserver.
     Couper les 2 tranches de jambon en petits dés d'1 cm.
     Chauffer 1 c. à s. d'huile à feu vif et faire sauter le riz froid, les 100 g de petits pois et le jambon 5 minutes, en écrasant les mottes de riz à la spatule.
     Ajouter les œufs et 20 g de sauce soja, et mélanger 1 minute.
     Émincer l'oignon nouveau en fines rondelles et en parsemer le riz au moment de servir.`,
  ),
  recipe(
    'Bœuf sauté aux oignons & riz',
    '🥢 plat viande 25 facile 2 poele,casserole 2',
    'Bœuf émincé 300, Oignon 2, Sauce soja 30, Maïzena 5, Gingembre frais 10, Riz 150, Huile de tournesol, Graines de sésame 5',
    `Cuire 150 g de riz dans une grande casserole d'eau bouillante salée, puis l'égoutter.
     Mélanger les 300 g de bœuf émincé avec 1 c. à s. de sauce soja et 5 g de maïzena.
     Éplucher les 2 oignons, les couper en deux et les émincer en lamelles d'un demi-centimètre. Gratter la peau des 10 g de gingembre et le couper en fins bâtonnets.
     Chauffer 1 c. à s. d'huile dans une grande poêle à feu très vif et saisir le bœuf 2 minutes, en une seule couche : il doit être doré dehors et rosé dedans. Le réserver.
     Dans la même poêle, ajouter un filet d'huile et faire sauter les oignons et le gingembre 4 minutes : ils doivent être dorés mais encore un peu croquants.
     Remettre le bœuf avec le reste des 30 g de sauce soja et mélanger 30 secondes.
     Servir sur le riz, parsemé de 5 g de graines de sésame.`,
  ),
  recipe(
    'Porc au caramel & riz',
    '🍖 plat viande 40 facile 1 poele,casserole 2',
    'Échine de porc 350, Sucre 40, Sauce soja 30, Oignon 1, Ail 1, Riz 150, Oignon nouveau 1, Poivre',
    `Couper les 350 g d'échine de porc en cubes de 2,5 cm. Éplucher l'oignon et l'émincer en fines demi-lunes. Éplucher la gousse d'ail et la hacher.
     Dans une poêle à bords hauts, faire chauffer 40 g de sucre avec 2 c. à s. d'eau à feu moyen, sans remuer, en secouant juste la poêle : en 4 à 5 minutes, il devient un caramel blond (couleur miel). Ne pas le laisser brunir, il deviendrait amer.
     Ajouter aussitôt l'oignon et l'ail (attention aux éclaboussures) et remuer 1 minute.
     Ajouter le porc, 30 g de sauce soja et 10 cl d'eau. Mélanger : si le caramel a durci, il fond dans le liquide.
     Couvrir et cuire 25 minutes à feu doux en remuant de temps en temps.
     Pendant ce temps, cuire 150 g de riz dans une grande casserole d'eau bouillante salée et l'égoutter.
     Découvrir et laisser réduire 5 minutes à feu moyen en remuant : la sauce doit devenir sirupeuse et enrober la viande.
     Poivrer, parsemer d'oignon nouveau émincé et servir avec le riz.`,
  ),
  recipe(
    'Dahl de lentilles corail',
    '🍛 plat vege 30 facile 1 casserole 2',
    'Lentilles corail 150, Lait de coco 200, Tomates concassées 1, Oignon 1, Ail 1, Gingembre frais 10, Curry, Curcuma, Épinard frais 80, Riz 150, Coriandre 1, Huile de tournesol, Sel',
    `Éplucher l'oignon et le hacher en petits dés. Éplucher la gousse d'ail et gratter la peau des 10 g de gingembre, puis les râper finement.
     Chauffer 1 c. à s. d'huile dans une casserole à feu moyen et faire revenir l'oignon 4 minutes, puis l'ail et le gingembre 1 minute.
     Ajouter 1 c. à c. de curry et 1 c. à c. de curcuma et remuer 1 minute.
     Rincer les 150 g de lentilles corail jusqu'à ce que l'eau soit claire. Les ajouter avec la boîte de tomates concassées, 200 ml de lait de coco et 30 cl d'eau.
     Cuire 20 minutes à feu doux en remuant souvent : les lentilles se défont et le dahl devient crémeux. Ajouter un peu d'eau s'il épaissit trop. Saler.
     Pendant ce temps, cuire 150 g de riz dans une casserole d'eau bouillante salée et l'égoutter.
     Ajouter les 80 g d'épinards au dahl la dernière minute.
     Servir avec le riz et des feuilles de coriandre ciselées.`,
  ),
  recipe(
    'Curry de pois chiches & épinards',
    '🥘 plat vege 25 facile 1 casserole 2',
    'Pois chiches 1, Épinards surgelés 200, Lait de coco 200, Tomates concassées 1, Oignon 1, Ail 1, Garam masala, Riz 150, Huile de tournesol, Sel',
    `Cuire 150 g de riz dans une grande casserole d'eau bouillante salée, puis l'égoutter.
     Pendant ce temps, éplucher l'oignon et l'émincer en fines demi-lunes. Éplucher la gousse d'ail et la hacher finement.
     Chauffer 1 c. à s. d'huile dans une autre casserole à feu moyen et faire revenir l'oignon 4 minutes jusqu'à ce qu'il soit translucide, puis l'ail 1 minute.
     Ajouter 2 c. à c. de garam masala et remuer 30 secondes pour réveiller les épices.
     Verser la boîte de tomates concassées et 200 ml de lait de coco. Ajouter les pois chiches égouttés et rincés et les 200 g d'épinards surgelés.
     Laisser mijoter 15 minutes à feu doux en remuant de temps en temps : les épinards décongèlent et la sauce épaissit. Saler.
     Servir le curry avec le riz.`,
  ),
  recipe(
    'Velouté de potiron',
    '🎃 plat vege 35 facile 1 casserole 2',
    'Potiron 700, Pomme de terre 200, Oignon 1, Bouillon cube 1, Crème liquide 50, Muscade, Pain de campagne 2, Beurre 10, Sel, Poivre',
    `Éplucher l'oignon et l'émincer.
     Retirer la peau des 700 g de potiron au couteau, enlever les graines et couper la chair en cubes de 3 cm. Éplucher la pomme de terre (200 g) et la couper de la même taille.
     Faire fondre 10 g de beurre dans une grande casserole à feu moyen et faire suer l'oignon 3 minutes sans le colorer.
     Ajouter potiron et pomme de terre, couvrir juste à hauteur d'eau et ajouter le cube de bouillon émietté.
     Porter à ébullition puis cuire 25 minutes à frémissements : les légumes doivent s'écraser à la fourchette.
     Mixer longuement avec 50 ml de crème jusqu'à obtenir un velouté lisse. Ajuster le sel, le poivre et râper un peu de muscade. Ajouter un peu d'eau s'il est trop épais.
     Couper les 2 tranches de pain en cubes d'1,5 cm et les griller 3 minutes à sec dans une poêle : ils doivent être croustillants.
     Servir le velouté bien chaud, parsemé de croûtons.`,
  ),
  recipe(
    'Soupe poireaux pommes de terre',
    '🥣 plat vege 35 facile 1 casserole 2',
    'Poireau 2, Pomme de terre 300, Oignon 1, Bouillon cube 1, Beurre 15, Crème fraîche 30, Sel, Poivre',
    `Couper la racine et le haut vert foncé des 2 poireaux, les fendre en deux dans la longueur et les rincer sous l'eau en écartant les feuilles pour retirer la terre.
     Les émincer en demi-rondelles d'1 cm. Éplucher l'oignon et l'émincer.
     Faire fondre 15 g de beurre dans une grande casserole à feu moyen et faire fondre poireaux et oignon 5 minutes en remuant : ils doivent être tendres sans colorer.
     Éplucher les 300 g de pommes de terre et les couper en dés de 2 cm.
     Les ajouter, couvrir d'1 litre d'eau et émietter le cube de bouillon.
     Cuire 25 minutes à frémissements : les pommes de terre doivent s'écraser facilement.
     Mixer pour une soupe lisse, ou écraser grossièrement pour garder des morceaux.
     Ajouter 30 g de crème fraîche, saler, poivrer et servir chaud.`,
  ),
  recipe(
    'Soupe à l\'oignon gratinée',
    '🧅 plat vege 60 facile 1 casserole,four 2',
    'Oignon 4, Beurre 30, Farine 15, Vin blanc 100, Bouillon cube 2, Baguette 0.5, Gruyère râpé 80, Sel, Poivre',
    `Éplucher les 4 oignons, les couper en deux et les émincer en fines demi-lunes de 3 mm.
     Faire fondre 30 g de beurre dans une grande casserole à feu doux et y cuire les oignons 25 minutes en remuant régulièrement : ils doivent devenir fondants et caramélisés, couleur brun doré. Ne pas monter le feu, ils brûleraient.
     Saupoudrer de 15 g de farine et remuer 1 minute.
     Verser 100 ml de vin blanc en grattant le fond, puis 1 litre d'eau chaude avec les 2 cubes de bouillon émiettés.
     Cuire 20 minutes à frémissements. Saler et poivrer.
     Allumer le gril du four. Couper la demi-baguette en tranches d'1 cm et les griller légèrement.
     Répartir la soupe dans des bols allant au four, poser les tranches de pain à la surface et les couvrir de 80 g de gruyère râpé.
     Gratiner 5 minutes sous le gril : le fromage doit être doré et bouillonnant.`,
  ),
  recipe(
    'Shakshuka',
    '🍳 plat vege 25 facile 1 poele 2',
    'Œuf 4, Tomates concassées 1, Poivron 1, Oignon 1, Ail 1, Cumin, Paprika, Feta 60, Coriandre 1, Pain pita 2, Huile d\'olive, Sel',
    `Éplucher l'oignon et l'émincer en fines demi-lunes. Épépiner le poivron et le couper en lanières de 5 mm. Éplucher la gousse d'ail et la hacher finement.
     Chauffer 2 c. à s. d'huile d'olive dans une grande poêle à feu moyen et faire fondre l'oignon et le poivron 8 minutes en remuant, avec l'ail les 2 dernières minutes.
     Ajouter 1 c. à c. de cumin et 1 c. à c. de paprika et remuer 30 secondes.
     Verser la boîte de tomates concassées, saler et laisser réduire 10 minutes à feu doux : la sauce doit être épaisse.
     Creuser 4 puits dans la sauce avec le dos d'une cuillère et casser un œuf dans chacun.
     Couvrir et cuire 6 minutes à feu doux : les blancs doivent être pris et les jaunes encore coulants.
     Émietter les 60 g de feta par-dessus et parsemer de feuilles de coriandre.
     Réchauffer les pitas et servir directement dans la poêle.`,
  ),
  recipe(
    'Omelette aux champignons & salade',
    '🍳 plat vege 15 facile 1 poele 2',
    'Œuf 5, Champignon de Paris 200, Ciboulette 1, Beurre 20, Gruyère râpé 40, Salade verte 0.5, Vinaigre de vin, Huile d\'olive, Sel, Poivre',
    `Nettoyer les 200 g de champignons avec un papier humide, couper le bout du pied et les émincer en lamelles de 3 mm.
     Faire fondre 10 g de beurre dans une poêle à feu moyen-vif et faire sauter les champignons 6 minutes : ils rendent leur eau puis dorent. Saler et les réserver.
     Ciseler finement la ciboulette.
     Battre les 5 œufs à la fourchette avec du sel, du poivre et la ciboulette, juste assez pour mélanger blancs et jaunes.
     Faire fondre le reste du beurre (10 g) dans la poêle à feu moyen. Verser les œufs et remuer à la spatule 1 minute en ramenant les bords vers le centre.
     Quand le dessous est pris et le dessus encore baveux, répartir les champignons et 40 g de gruyère râpé sur une moitié.
     Replier l'omelette en deux et la faire glisser sur l'assiette.
     Assaisonner la demi-salade avec 1 c. à s. de vinaigre de vin, 2 c. à s. d'huile d'olive et du sel, et servir avec l'omelette.`,
  ),
  recipe(
    'Frittata courgette & feta',
    '🥚 plat vege 25 facile 1 poele,four 2',
    'Œuf 5, Courgette 1, Feta 80, Menthe 1, Oignon nouveau 1, Huile d\'olive, Sel, Poivre',
    `Allumer le gril du four.
     Couper les bouts de la courgette et la trancher en fines rondelles de 3 mm.
     Chauffer 1 c. à s. d'huile d'olive dans une poêle allant au four, à feu moyen, et faire dorer la courgette 5 minutes en la retournant.
     Ciseler les feuilles de menthe et émincer l'oignon nouveau en fines rondelles.
     Battre les 5 œufs avec la menthe, l'oignon nouveau, du sel et du poivre.
     Verser sur la courgette et émietter les 80 g de feta par-dessus.
     Cuire 5 minutes à feu doux sans remuer : les bords doivent être pris.
     Passer la poêle 8 minutes sous le gril : le dessus doit être pris et légèrement doré. (Sans poêle allant au four : couvrir et finir 8 minutes à feu doux.)`,
  ),
  recipe(
    'Pizza margherita maison',
    '🍕 plat vege 25 facile 1 four 2',
    'Pâte à pizza 1, Coulis de tomate 150, Mozzarella 1, Basilic 1, Origan, Huile d\'olive, Sel',
    `Préchauffer le four à sa température maximale (250 °C au moins) avec la plaque à l'intérieur : une plaque brûlante donne une pâte croustillante.
     Égoutter la mozzarella, la déchirer en morceaux de 2 cm et la laisser égoutter encore sur de l'essuie-tout : trop humide, elle détremperait la pizza.
     Mélanger 150 g de coulis de tomate avec 1 c. à c. d'origan et une pincée de sel.
     Dérouler la pâte sur une feuille de papier cuisson.
     L'étaler de coulis à la cuillère, en laissant 1 cm de bord nu.
     Répartir la mozzarella.
     Faire glisser la pizza avec son papier sur la plaque chaude et cuire 10 à 12 minutes : les bords doivent être dorés et le fromage bouillonnant.
     À la sortie du four, ajouter des feuilles de basilic et un filet d'huile d'olive.`,
  ),
  recipe(
    'Pizza chorizo, poivron & oignon rouge',
    '🍕 plat viande 25 facile 2 four 2',
    'Pâte à pizza 1, Coulis de tomate 150, Mozzarella 1, Chorizo 60, Poivron 1, Oignon rouge 0.5, Origan',
    `Préchauffer le four à sa température maximale avec la plaque à l'intérieur.
     Épépiner le poivron et le couper en fines lanières de 5 mm. Éplucher le demi-oignon rouge et l'émincer en fines demi-lunes.
     Retirer la peau des 60 g de chorizo et le couper en fines rondelles.
     Égoutter la mozzarella et la couper en dés d'1 cm.
     Dérouler la pâte sur une feuille de papier cuisson et l'étaler de 150 g de coulis de tomate, en laissant 1 cm de bord.
     Répartir la mozzarella, le chorizo, le poivron et l'oignon, puis parsemer d'origan.
     Faire glisser la pizza sur la plaque chaude et cuire 12 minutes : la pâte doit être dorée et le chorizo légèrement grillé.`,
  ),
  recipe(
    'Flammekueche',
    '🥓 plat viande 25 facile 1 four 2',
    'Pâte à pizza 1, Fromage blanc 100, Crème fraîche 80, Lardons fumés 120, Oignon 1, Muscade, Sel, Poivre',
    `Préchauffer le four à sa température maximale avec la plaque à l'intérieur.
     Mélanger 100 g de fromage blanc et 80 g de crème fraîche avec du sel, du poivre et un peu de muscade râpée.
     Éplucher l'oignon, le couper en deux et l'émincer en lamelles très fines, presque transparentes.
     Dérouler la pâte sur une feuille de papier cuisson et l'étaler encore au rouleau pour qu'elle soit très fine (2 mm).
     La couvrir du mélange de crème en laissant 1 cm de bord.
     Répartir l'oignon et les 120 g de lardons.
     Faire glisser sur la plaque chaude et cuire 10 à 12 minutes : les bords doivent être croustillants et les lardons dorés.`,
  ),
  recipe(
    'Wraps de poulet croustillant & crudités',
    '🌯 plat volaille 25 facile 1 airfryer,poele 2',
    'Blanc de poulet 2, Chapelure 50, Œuf 1, Paprika, Tortilla de blé 4, Salade verte 0.25, Tomate 1, Carotte 1, Cheddar 60, Mayonnaise, Sel',
    `Couper les 2 blancs de poulet en lanières d'1,5 cm.
     Battre l'œuf dans une assiette creuse. Dans une autre, mélanger 50 g de chapelure, 1 c. à c. de paprika et une pincée de sel.
     Passer chaque lanière dans l'œuf, puis dans la chapelure en appuyant pour qu'elle adhère.
     Cuire 10 minutes à 200 °C à l'airfryer en retournant à mi-cuisson (ou 3 minutes par face à la poêle dans 2 c. à s. d'huile à feu moyen) : la panure doit être dorée.
     Pendant ce temps, éplucher la carotte et la râper. Râper les 60 g de cheddar. Laver le quart de salade et le couper en lanières. Couper la tomate en fines demi-rondelles.
     Réchauffer les 4 tortillas 30 secondes par face dans une poêle chaude.
     Tartiner chaque tortilla d'une cuillère de mayonnaise, puis garnir le tiers bas de salade, tomate, carotte, cheddar et poulet.
     Replier les côtés vers le centre et rouler serré en partant du bas.`,
  ),
  recipe(
    'Salade César au poulet',
    '🥗 plat volaille 25 facile 2 poele,casserole 2',
    'Blanc de poulet 2, Salade verte 1, Pain de mie 2, Parmesan 40, Œuf 1, Mayonnaise, Citron 0.5, Ail 1, Sauce Worcestershire, Huile d\'olive, Sel',
    `Plonger l'œuf dans une casserole d'eau bouillante et le cuire 10 minutes. Le refroidir dans de l'eau froide, l'écaler et le couper en quartiers.
     Saler les 2 blancs de poulet et les cuire dans une poêle à feu moyen avec un filet d'huile, 6 minutes par face. Les laisser reposer 3 minutes puis les trancher en lamelles d'1 cm.
     Couper les 2 tranches de pain de mie en cubes d'1,5 cm et les faire dorer 3 minutes dans la même poêle avec 1 c. à s. d'huile, en remuant : ils doivent être croustillants.
     Sauce : éplucher la gousse d'ail et la râper très finement. La mélanger avec 3 c. à s. de mayonnaise, le jus du demi-citron, quelques gouttes de sauce Worcestershire et la moitié des 40 g de parmesan râpé.
     Laver et essorer la salade, puis la couper en larges lanières.
     Dans un saladier, mélanger la salade avec la sauce.
     Ajouter le poulet, les croûtons et l'œuf, et finir avec le reste du parmesan en copeaux (taillés à l'économe).`,
  ),
  recipe(
    'Salade niçoise',
    '🥗 plat poisson 25 facile 2 casserole 2',
    'Thon en boîte 1, Œuf 2, Pomme de terre 250, Haricot vert 150, Tomate 2, Olives noires 30, Salade verte 0.5, Oignon rouge 0.5, Vinaigre de vin, Huile d\'olive, Sel, Poivre',
    `Laver les 250 g de pommes de terre et les cuire entières 20 minutes dans une casserole d'eau froide salée portée à ébullition.
     Équeuter les 150 g de haricots verts et les ajouter dans la même casserole pour les 8 dernières minutes.
     Cuire les 2 œufs 10 minutes dans une autre casserole d'eau bouillante, puis les refroidir dans de l'eau froide et les écaler.
     Égoutter. Peler les pommes de terre tièdes et les couper en rondelles. Couper les œufs en quartiers et les 2 tomates en 6 quartiers.
     Éplucher le demi-oignon rouge et l'émincer en très fines rondelles.
     Vinaigrette : 1 c. à s. de vinaigre de vin, 3 c. à s. d'huile d'olive, sel et poivre.
     Dans un grand plat, disposer la salade lavée, puis les pommes de terre, les haricots, les tomates, le thon égoutté en gros morceaux, les œufs, 30 g d'olives noires et l'oignon.
     Arroser de vinaigrette au moment de servir.`,
  ),
  recipe(
    'Taboulé libanais',
    '🌿 plat vege 20 facile 1 sans-cuisson 2',
    'Boulgour 80, Persil 2, Menthe 1, Tomate 3, Oignon nouveau 1, Citron 2, Huile d\'olive, Sel',
    `Rincer les 80 g de boulgour dans une passoire fine, puis le mettre dans un saladier avec le jus des 2 citrons et 3 c. à s. d'eau froide. Le laisser gonfler 15 minutes.
     Pendant ce temps, laver et sécher soigneusement le persil et la menthe (des herbes mouillées se hachent en bouillie).
     Retirer les grosses tiges du persil et hacher les feuilles finement au couteau, sans les écraser. Faire de même avec les feuilles de menthe.
     Couper les 3 tomates en tout petits dés de 5 mm en gardant leur jus.
     Émincer l'oignon nouveau en très fines rondelles.
     Mélanger le boulgour avec les herbes, les tomates et l'oignon, 4 c. à s. d'huile d'olive et du sel.
     Servir frais : c'est une salade d'herbes, le persil doit dominer et le boulgour n'être qu'une touche.`,
  ),
  recipe(
    'Salade de lentilles, chèvre & noix',
    '🥗 plat vege 30 facile 1 casserole 2',
    'Lentilles 150, Chèvre frais 100, Noix 30, Échalote 1, Carotte 1, Persil 1, Moutarde, Vinaigre de vin, Huile d\'olive, Sel, Poivre',
    `Éplucher la carotte et la couper en petits dés de 5 mm.
     Rincer les 150 g de lentilles et les mettre dans une casserole avec la carotte et trois fois leur volume d'eau froide, sans saler (le sel les durcit).
     Porter à ébullition puis cuire 20 minutes à petits frémissements : elles doivent être tendres mais entières. Égoutter.
     Éplucher l'échalote et la ciseler très finement.
     Vinaigrette : dans un saladier, mélanger 1 c. à c. de moutarde, 1 c. à s. de vinaigre de vin, l'échalote, du sel et du poivre, puis 3 c. à s. d'huile d'olive.
     Ajouter les lentilles encore tièdes et mélanger : elles absorbent mieux la sauce.
     Hacher le persil et concasser grossièrement les 30 g de noix au couteau. Les ajouter.
     Émietter les 100 g de chèvre frais par-dessus au moment de servir.`,
  ),
  recipe(
    'Buddha bowl patate douce & pois chiches',
    '🥙 plat vege 35 facile 1 four,airfryer,casserole 2',
    'Patate douce 1, Pois chiches 1, Quinoa 120, Avocat 1, Chou rouge 0.25, Épinard frais 50, Paprika, Cumin, Yaourt grec 80, Citron 1, Huile d\'olive, Sel',
    `Rincer 120 g de quinoa dans une passoire fine sous l'eau froide : ça retire son amertume.
     Le mettre dans une casserole avec 240 ml d'eau et une pincée de sel. Porter à ébullition, puis cuire 12 minutes à feu doux, à couvert. Couper le feu et laisser gonfler 5 minutes sans ouvrir.
     Préchauffer le four à 200 °C (ou l'airfryer).
     Éplucher la patate douce et la couper en cubes de 2 cm. Égoutter et rincer les pois chiches, puis les sécher dans un torchon : sinon ils ne croustillent pas.
     Mélanger patate douce et pois chiches avec 1 c. à s. d'huile d'olive, ½ c. à c. de paprika, ½ c. à c. de cumin et du sel, puis étaler en une couche.
     Rôtir 25 minutes au four (18 minutes à l'airfryer), en remuant à mi-cuisson.
     Pendant ce temps, couper le quart de chou rouge en lanières très fines (2 mm) et l'assaisonner d'un filet de citron et de sel pour l'attendrir.
     Ouvrir l'avocat, retirer le noyau, détacher la chair à la cuillère et la trancher en fines lamelles. L'arroser de citron pour qu'il ne noircisse pas.
     Sauce : 80 g de yaourt grec, le jus du reste du citron et du sel, détendus d'une cuillère d'eau.
     Dans chaque bol, disposer en quartiers le quinoa, les pousses d'épinard, les légumes rôtis, le chou et l'avocat, puis napper de sauce.`,
  ),
  recipe(
    'Poke bowl au saumon',
    '🍣 plat poisson 25 facile 3 casserole 2',
    'Pavé de saumon 2, Riz rond 150, Avocat 1, Concombre 0.5, Radis 0.5, Mangue 0.5, Sauce soja 30, Vinaigre de cidre, Sucre, Graines de sésame 10, Oignon nouveau 1',
    `Rincer 150 g de riz rond jusqu'à ce que l'eau soit claire, puis le cuire dans une casserole avec 225 ml d'eau, 12 minutes à feu doux et à couvert. Le laisser reposer 10 minutes.
     Mélanger 1 c. à s. de vinaigre de cidre avec 1 c. à c. de sucre et une pincée de sel, en arroser le riz et le mélanger délicatement. Le laisser tiédir.
     Retirer la peau des 2 pavés de saumon (très frais, ou surgelés puis décongelés au frais) et couper la chair en dés d'1,5 cm avec un couteau bien aiguisé.
     Mariner le saumon 10 minutes au frais dans 30 g de sauce soja.
     Pendant ce temps, couper l'avocat en dés, le demi-concombre en demi-rondelles fines et les radis en fines rondelles.
     Éplucher la demi-mangue et couper la chair en dés d'1,5 cm.
     Répartir le riz dans deux bols et disposer par-dessus le saumon et chaque ingrédient dans son coin.
     Arroser du reste de marinade, parsemer de 10 g de graines de sésame et d'oignon nouveau émincé.`,
  ),
  recipe(
    'Gratin de courgettes',
    '🥒 plat vege 45 facile 1 poele,four 2',
    'Courgette 3, Œuf 2, Crème fraîche 100, Gruyère râpé 80, Ail 1, Muscade, Huile d\'olive, Sel, Poivre',
    `Préchauffer le four à 200 °C.
     Couper les bouts des 3 courgettes et les trancher en rondelles de 5 mm. Éplucher la gousse d'ail et la hacher finement.
     Chauffer 1 c. à s. d'huile d'olive dans une grande poêle à feu moyen-vif et faire revenir les courgettes 8 minutes avec l'ail : elles doivent rendre leur eau et dorer légèrement. Saler.
     Les égoutter dans une passoire 2 minutes : l'eau restante noierait le gratin.
     Les étaler dans un plat à gratin.
     Battre les 2 œufs avec 100 g de crème fraîche, un peu de muscade et du poivre, et verser sur les courgettes.
     Parsemer de 80 g de gruyère râpé et cuire 25 minutes : le dessus doit être doré et l'appareil pris.`,
  ),
  recipe(
    'Gratin de chou-fleur',
    '🥦 plat vege 45 facile 1 casserole,four 2',
    'Chou-fleur 1, Beurre 30, Farine 30, Lait 400, Muscade, Gruyère râpé 80, Sel, Poivre',
    `Détacher le chou-fleur en bouquets de 4 cm.
     Les cuire 10 minutes dans une grande casserole d'eau bouillante salée : la pointe d'un couteau doit s'y enfoncer facilement. Bien les égoutter dans une passoire 5 minutes.
     Béchamel : dans la casserole rincée, faire fondre 30 g de beurre à feu moyen, ajouter 30 g de farine et fouetter 1 minute sans colorer.
     Verser 400 ml de lait froid petit à petit en fouettant sans arrêt, puis cuire 5 minutes en fouettant jusqu'à ce que la sauce nappe la cuillère. Saler, poivrer et râper un peu de muscade.
     Préchauffer le four à 200 °C.
     Disposer le chou-fleur dans un plat à gratin, le napper de béchamel et parsemer de 80 g de gruyère râpé.
     Gratiner 20 minutes : le dessus doit être bien doré.`,
  ),
  recipe(
    'Endives au jambon',
    '🥬 plat viande 60 facile 1 casserole,four 2',
    'Endive 4, Jambon blanc 4, Beurre 30, Farine 30, Lait 400, Gruyère râpé 80, Muscade, Sel, Poivre',
    `Retirer les feuilles abîmées des 4 endives et creuser un petit cône à la base avec la pointe d'un couteau pour enlever la partie amère.
     Les cuire 20 minutes dans une casserole d'eau bouillante salée : elles doivent être tendres.
     Les égoutter, puis les presser doucement entre les mains (une fois tiédies) pour en retirer le maximum d'eau. Sinon le gratin sera liquide.
     Béchamel : faire fondre 30 g de beurre dans une casserole, ajouter 30 g de farine et fouetter 1 minute. Verser 400 ml de lait froid petit à petit en fouettant, puis cuire 5 minutes jusqu'à ce qu'elle nappe. Saler, poivrer, muscader.
     Préchauffer le four à 200 °C.
     Rouler chaque endive dans une tranche de jambon et les ranger côte à côte dans un plat à gratin.
     Napper de béchamel et parsemer de 80 g de gruyère râpé.
     Gratiner 25 minutes : le dessus doit être doré et la sauce bouillonner.`,
  ),
  recipe(
    'Quiche saumon & poireaux',
    '🥧 plat poisson 55 facile 2 poele,four 4',
    'Pâte brisée 1, Pavé de saumon 2, Poireau 2, Œuf 3, Crème fraîche 200, Lait 100, Gruyère râpé 60, Beurre 15, Sel, Poivre',
    `Préchauffer le four à 180 °C.
     Dérouler la pâte brisée dans un moule à tarte avec son papier, et la piquer à la fourchette.
     Couper la racine et le vert foncé des 2 poireaux, les fendre en deux et les rincer entre les feuilles. Les émincer en fines demi-rondelles de 5 mm.
     Faire fondre 15 g de beurre dans une poêle à feu moyen-doux et y faire fondre les poireaux 10 minutes en remuant : ils doivent être tendres sans colorer. Saler.
     Retirer la peau des 2 pavés de saumon et les couper en dés de 2 cm.
     Battre les 3 œufs avec 200 g de crème fraîche et 100 ml de lait. Saler et poivrer.
     Répartir les poireaux et le saumon sur la pâte, verser l'appareil et parsemer de 60 g de gruyère râpé.
     Cuire 35 minutes : la quiche doit être dorée et ne plus trembler au centre. Laisser tiédir 5 minutes avant de couper.`,
  ),
  recipe(
    'Tarte fine tomate & moutarde',
    '🍅 plat vege 40 facile 1 four 2',
    'Pâte brisée 1, Tomate 4, Moutarde 40, Comté 60, Herbes de Provence, Huile d\'olive, Sel, Poivre',
    `Préchauffer le four à 200 °C.
     Dérouler la pâte brisée dans un moule à tarte avec son papier et la piquer à la fourchette.
     Tartiner le fond de 40 g de moutarde en couche régulière.
     Râper les 60 g de comté et les répartir sur la moutarde : le fromage fait barrière et empêche la tomate de détremper la pâte.
     Couper les 4 tomates en rondelles de 5 mm et les égoutter 5 minutes sur de l'essuie-tout.
     Les disposer en rosace en les faisant se chevaucher.
     Parsemer d'herbes de Provence, saler, poivrer et arroser d'un filet d'huile d'olive.
     Cuire 30 minutes : la pâte doit être dorée et les tomates légèrement confites.`,
  ),
  recipe(
    'Cake jambon & olives',
    '🍞 plat viande 60 facile 1 four 4',
    'Farine 200, Levure chimique 1, Œuf 3, Lait 100, Huile d\'olive 100, Jambon blanc 3, Olives vertes 80, Gruyère râpé 100, Salade verte 1, Sel, Poivre',
    `Préchauffer le four à 180 °C. Beurrer un moule à cake ou le tapisser de papier cuisson.
     Dans un saladier, mélanger les 200 g de farine et le sachet de levure.
     Ajouter les 3 œufs un à un en fouettant, puis 100 ml de lait et 100 ml d'huile d'olive : la pâte doit être lisse et épaisse.
     Couper les 3 tranches de jambon en dés d'1 cm. Égoutter les 80 g d'olives vertes et les couper en deux si elles sont grosses.
     Incorporer le jambon, les olives et 100 g de gruyère râpé à la spatule. Saler légèrement (le jambon et les olives le sont déjà) et poivrer.
     Verser dans le moule et cuire 45 minutes : la lame d'un couteau plantée au centre doit ressortir sèche.
     Laisser tiédir 10 minutes avant de démouler.
     Servir tiède en tranches, avec la salade lavée et assaisonnée.`,
  ),
  recipe(
    'Gnocchis gratinés tomate & mozzarella',
    '🍅 plat vege 30 facile 1 four 2',
    'Gnocchis 500, Coulis de tomate 300, Mozzarella 1, Basilic 1, Ail 1, Parmesan 20, Huile d\'olive, Sel',
    `Préchauffer le four à 210 °C.
     Éplucher la gousse d'ail et la hacher finement.
     Dans un plat à gratin, mélanger les 500 g de gnocchis crus avec 300 g de coulis de tomate, l'ail, 1 c. à s. d'huile d'olive et du sel : ils cuiront directement dans la sauce.
     Égoutter la mozzarella et la couper en tranches fines.
     Couvrir les gnocchis de mozzarella et parsemer de 20 g de parmesan râpé.
     Cuire 20 minutes : le fromage doit être fondu et doré, et la sauce bouillonner.
     Parsemer de feuilles de basilic à la sortie du four.`,
  ),
  recipe(
    'Pâtes au pesto, tomates cerises & burrata',
    '🍝 plat vege 15 facile 2 casserole 2',
    'Penne 200, Pesto 70, Tomate cerise 200, Burrata 1, Basilic 1, Huile d\'olive, Sel, Poivre',
    `Porter une grande casserole d'eau à ébullition et la saler.
     Cuire les 200 g de penne le temps indiqué sur le paquet. Garder une demi-tasse d'eau de cuisson, puis égoutter.
     Pendant ce temps, couper les 200 g de tomates cerises en deux et les saler légèrement.
     Sortir la burrata du réfrigérateur pour qu'elle ne soit pas glacée.
     Remettre les pâtes dans la casserole hors du feu avec 70 g de pesto et 2 c. à s. d'eau de cuisson : la sauce doit enrober les pâtes sans être sèche.
     Ajouter les tomates et mélanger délicatement.
     Répartir dans les assiettes, poser la burrata ouverte au centre, et finir avec des feuilles de basilic, du poivre et un filet d'huile d'olive.`,
  ),
  recipe(
    'Penne all\'arrabbiata',
    '🌶️ plat vege 20 facile 1 casserole 2',
    'Penne 200, Tomates concassées 1, Ail 2, Piment, Persil 1, Parmesan 20, Huile d\'olive, Sel',
    `Éplucher les 2 gousses d'ail et les émincer en fines lamelles.
     Dans une casserole, chauffer 3 c. à s. d'huile d'olive à feu doux avec l'ail et une bonne pincée de piment, 2 minutes : l'ail doit parfumer l'huile sans colorer.
     Verser la boîte de tomates concassées, saler et laisser réduire 12 minutes à feu moyen-doux en remuant : la sauce doit épaissir.
     Pendant ce temps, cuire les 200 g de penne dans une grande casserole d'eau bouillante salée, puis les égoutter.
     Hacher finement le persil.
     Mélanger les pâtes à la sauce avec le persil, 1 minute sur le feu.
     Servir avec 20 g de parmesan râpé.`,
  ),
  recipe(
    'Tagliatelles au saumon',
    '🐟 plat poisson 20 facile 2 casserole,poele 2',
    'Tagliatelles 200, Pavé de saumon 2, Crème liquide 150, Citron 0.5, Aneth 1, Échalote 1, Beurre 10, Sel, Poivre',
    `Porter une grande casserole d'eau à ébullition et la saler.
     Retirer la peau des 2 pavés de saumon et les couper en dés de 2 cm. Éplucher l'échalote et la ciseler finement.
     Cuire les 200 g de tagliatelles le temps indiqué sur le paquet, puis les égoutter.
     Pendant ce temps, faire fondre 10 g de beurre dans une poêle à feu moyen et faire suer l'échalote 2 minutes.
     Ajouter le saumon et le cuire 3 minutes en le retournant délicatement : il doit devenir rose pâle.
     Râper le zeste du demi-citron et presser son jus. Verser 150 ml de crème liquide, le zeste et le jus, saler et laisser frémir 2 minutes.
     Mélanger délicatement avec les pâtes et l'aneth ciselé. Poivrer et servir.`,
  ),
  recipe(
    'One pot pasta tomate & basilic',
    '🍝 plat vege 20 facile 1 casserole 2',
    'Spaghetti 200, Tomate cerise 250, Oignon 1, Ail 2, Basilic 1, Parmesan 30, Huile d\'olive, Sel, Poivre',
    `Couper les 250 g de tomates cerises en deux. Éplucher l'oignon et l'émincer en fines demi-lunes. Éplucher les 2 gousses d'ail et les émincer en lamelles.
     Mettre dans une grande casserole (ou une sauteuse) les 200 g de spaghetti crus à plat, puis les tomates, l'oignon, l'ail, la moitié des feuilles de basilic et 2 c. à s. d'huile d'olive.
     Verser 60 cl d'eau froide et 1 c. à c. de sel.
     Porter à ébullition à feu vif.
     Cuire 10 à 12 minutes à gros bouillons en remuant souvent avec une pince pour que les pâtes ne collent pas : l'eau doit être presque entièrement absorbée et former une sauce.
     Servir avec 30 g de parmesan râpé, du poivre et le reste du basilic.`,
  ),
  recipe(
    'Mac & cheese gratiné',
    '🧀 plat vege 35 facile 1 casserole,four 2',
    'Coquillettes 200, Cheddar 120, Beurre 25, Farine 25, Lait 400, Moutarde, Chapelure 20, Sel, Poivre',
    `Cuire les 200 g de coquillettes dans une grande casserole d'eau bouillante salée, 2 minutes de moins qu'indiqué sur le paquet. Les égoutter.
     Râper les 120 g de cheddar.
     Dans la casserole, faire fondre 25 g de beurre à feu moyen, ajouter 25 g de farine et fouetter 1 minute.
     Verser 400 ml de lait froid petit à petit en fouettant sans arrêt, puis cuire 5 minutes jusqu'à ce que la sauce nappe la cuillère.
     Hors du feu, ajouter le cheddar et 1 c. à c. de moutarde et remuer jusqu'à ce qu'il fonde. Saler et poivrer.
     Préchauffer le four à 200 °C.
     Mélanger les pâtes à la sauce et verser dans un plat à gratin. Parsemer de 20 g de chapelure.
     Gratiner 15 minutes : le dessus doit être doré et croustillant.`,
  ),
  recipe(
    'Risotto aux champignons',
    '🍄 plat vege 35 moyen 2 casserole 2',
    'Riz arborio 160, Champignon de Paris 250, Échalote 1, Vin blanc 80, Bouillon cube 1, Parmesan 40, Beurre 30, Persil 1, Sel, Poivre',
    `Dissoudre le cube de bouillon dans 75 cl d'eau et le garder chaud à feu très doux.
     Nettoyer les 250 g de champignons et les émincer en lamelles de 3 mm. Éplucher l'échalote et la ciseler finement.
     Faire fondre 15 g de beurre dans une grande casserole à feu moyen-vif et dorer les champignons 6 minutes. Saler et les réserver.
     Dans la même casserole, à feu moyen, faire suer l'échalote 2 minutes.
     Ajouter les 160 g de riz arborio et remuer 2 minutes : les grains deviennent translucides sur les bords.
     Verser 80 ml de vin blanc et remuer jusqu'à ce qu'il soit absorbé.
     Ajouter une louche de bouillon chaud et remuer jusqu'à absorption, puis continuer louche par louche pendant 18 minutes : le riz doit être tendre avec un léger cœur ferme, et le risotto crémeux et coulant.
     Hors du feu, ajouter les champignons, le reste du beurre (15 g) et 40 g de parmesan râpé. Couvrir 2 minutes, puis servir parsemé de persil haché.`,
  ),
  recipe(
    'Paëlla express poulet, chorizo & crevettes',
    '🥘 plat volaille 45 moyen 2 poele 4',
    'Riz rond 300, Cuisse de poulet 4, Chorizo 100, Crevette 200, Poivron 1, Oignon 1, Tomates concassées 1, Petits pois surgelés 100, Curcuma, Paprika, Bouillon cube 1, Citron 1, Huile d\'olive, Sel',
    `Couper les 4 cuisses de poulet en deux au niveau de l'articulation (ou demander au boucher). Les saler.
     Retirer la peau des 100 g de chorizo et le couper en rondelles de 5 mm. Éplucher l'oignon et le hacher. Épépiner le poivron et le couper en lanières d'1 cm.
     Dissoudre le cube de bouillon dans 80 cl d'eau chaude.
     Dans une grande poêle à bords hauts, chauffer 2 c. à s. d'huile d'olive à feu moyen-vif et dorer le poulet 8 minutes en le retournant. Ajouter le chorizo 1 minute, puis réserver le tout.
     Dans la même poêle, faire revenir l'oignon et le poivron 5 minutes dans l'huile rouge du chorizo.
     Ajouter la boîte de tomates concassées, 1 c. à c. de curcuma et 1 c. à c. de paprika, puis les 300 g de riz rond, et remuer 1 minute.
     Verser le bouillon chaud, remettre le poulet et le chorizo, saler et cuire 18 minutes à feu moyen-doux sans remuer : le riz absorbe le bouillon.
     Décortiquer les 200 g de crevettes si besoin. Les enfoncer dans le riz avec les 100 g de petits pois pour les 6 dernières minutes.
     Couvrir hors du feu 5 minutes et servir avec le citron coupé en quartiers.`,
  ),
  recipe(
    'Couscous poulet & merguez',
    '🥘 plat volaille 70 moyen 2 casserole,poele 4',
    'Cuisse de poulet 4, Merguez 4, Carotte 3, Courgette 2, Navet 2, Oignon 1, Pois chiches 1, Concentré de tomate 30, Ras el hanout, Semoule 300, Beurre 20, Harissa, Huile d\'olive, Sel',
    `Éplucher l'oignon et l'émincer. Éplucher les 3 carottes et les 2 navets et les couper en tronçons de 4 cm.
     Chauffer 2 c. à s. d'huile d'olive dans un grand faitout à feu moyen-vif et dorer les 4 cuisses de poulet 8 minutes en les retournant, avec l'oignon les 3 dernières minutes.
     Ajouter 30 g de concentré de tomate et 2 c. à c. de ras el hanout, et remuer 1 minute.
     Verser 1,5 litre d'eau, saler, ajouter les carottes et les navets, et cuire 30 minutes à frémissements.
     Couper les 2 courgettes en tronçons de 4 cm, puis en deux dans la longueur. Les ajouter avec les pois chiches égouttés et cuire encore 15 minutes : tous les légumes doivent être fondants.
     Pendant ce temps, griller les 4 merguez dans une poêle à feu moyen 10 minutes en les retournant : elles doivent être dorées de tous côtés.
     Verser les 300 g de semoule dans un saladier avec 20 g de beurre en morceaux et une pincée de sel, couvrir de 300 ml de bouillon bouillant prélevé dans le faitout, couvrir d'une assiette 5 minutes, puis égrener à la fourchette.
     Servir la semoule avec le poulet, les merguez, les légumes et le bouillon, et la harissa à part (la diluer dans une louche de bouillon).`,
  ),
  recipe(
    'Tajine de poulet citron & olives',
    '🫒 plat volaille 60 moyen 2 casserole 4',
    'Cuisse de poulet 4, Oignon 2, Citron 2, Olives vertes 100, Ail 2, Gingembre en poudre, Curcuma, Coriandre 1, Semoule 300, Huile d\'olive, Sel',
    `Éplucher les 2 oignons et les émincer en fines demi-lunes. Éplucher les 2 gousses d'ail et les hacher.
     Chauffer 2 c. à s. d'huile d'olive dans une cocotte à feu moyen et dorer les 4 cuisses de poulet 4 minutes par face. Ajouter les oignons et l'ail et cuire 5 minutes.
     Ajouter 1 c. à c. de gingembre en poudre et 1 c. à c. de curcuma, remuer 1 minute, puis verser 30 cl d'eau et saler.
     Couvrir et cuire 35 minutes à feu doux : les oignons fondent en sauce.
     Laver les 2 citrons et les couper en 8 quartiers chacun. Rincer les 100 g d'olives vertes.
     Ajouter citrons et olives et poursuivre 15 minutes à découvert : la sauce doit réduire et devenir onctueuse.
     Pendant ce temps, verser les 300 g de semoule dans un saladier avec un filet d'huile et du sel, couvrir de 300 ml d'eau bouillante, couvrir 5 minutes et égrener.
     Servir le tajine parsemé de coriandre ciselée, avec la semoule.`,
  ),
  recipe(
    'Poulet rôti & pommes de terre fondantes',
    '🍗 plat volaille 90 facile 2 four 4',
    'Poulet entier 1, Pomme de terre 1000, Ail 4, Thym, Beurre 30, Citron 1, Huile d\'olive, Sel, Poivre',
    `Sortir le poulet du réfrigérateur 30 minutes avant. Préchauffer le four à 200 °C.
     Saler et poivrer l'intérieur du poulet, puis y glisser le citron piqué à la fourchette et quelques branches de thym.
     Le badigeonner de 30 g de beurre mou sur toute la surface, puis le saler et le poivrer.
     Éplucher le kilo de pommes de terre et les couper en morceaux de 4 cm.
     Poser le poulet sur le flanc dans un grand plat, et l'entourer des pommes de terre et des 4 gousses d'ail entières non épluchées. Arroser les pommes de terre d'un filet d'huile et saler.
     Cuire 1 h 15 en arrosant le poulet de son jus toutes les 20 minutes, et en le tournant sur l'autre flanc à mi-cuisson, puis sur le dos pour les 20 dernières minutes : la peau doit être dorée et croustillante.
     Il est cuit quand le jus qui coule en piquant la cuisse près de l'os est clair.
     Laisser reposer 10 minutes sous une feuille d'aluminium avant de découper : la chair reste juteuse.`,
  ),
  recipe(
    'Filet mignon à la moutarde',
    '🐖 plat viande 45 moyen 3 poele,four 2',
    'Filet mignon de porc 400, Moutarde 40, Crème fraîche 150, Pomme de terre 500, Échalote 1, Vin blanc 50, Thym, Huile d\'olive, Sel, Poivre',
    `Préchauffer le four à 200 °C.
     Laver les 500 g de pommes de terre et les couper en quartiers de 3 cm. Les étaler dans un plat avec 2 c. à s. d'huile d'olive, du thym et du sel, et les enfourner 35 minutes en remuant à mi-cuisson.
     Retirer la fine peau blanche du filet mignon à la pointe du couteau. Le saler et le poivrer.
     Chauffer 1 c. à s. d'huile dans une poêle à feu vif et dorer le filet mignon 5 minutes en le tournant sur toutes ses faces.
     Le poser sur les pommes de terre pour les 20 dernières minutes : il doit être juste rosé au centre. Le laisser reposer 5 minutes sous une feuille d'aluminium.
     Pendant ce temps, éplucher l'échalote et la ciseler finement. La faire suer 2 minutes dans la poêle de cuisson de la viande, à feu moyen.
     Verser 50 ml de vin blanc en grattant le fond, laisser réduire 1 minute, puis ajouter 150 g de crème fraîche et 40 g de moutarde. Laisser épaissir 2 minutes à feu doux sans bouillir. Saler et poivrer.
     Trancher le filet mignon en médaillons d'1,5 cm et les napper de sauce. Servir avec les pommes de terre.`,
  ),
  recipe(
    'Côtes de porc & purée maison',
    '🐖 plat viande 35 facile 1 poele,casserole 2',
    'Côte de porc 2, Pomme de terre 600, Lait 150, Beurre 40, Thym, Huile de tournesol, Sel, Poivre',
    `Éplucher les 600 g de pommes de terre et les couper en morceaux de 4 cm. Les cuire 20 minutes dans une casserole d'eau froide salée portée à ébullition.
     Les égoutter et les écraser au presse-purée avec 30 g de beurre et 150 ml de lait chaud. Saler et poivrer, et garder au chaud à couvert.
     Pendant ce temps, sortir les 2 côtes de porc 10 minutes à l'avance et entailler la bande de gras tous les 2 cm pour qu'elles ne se recroquevillent pas. Les saler.
     Chauffer 1 c. à s. d'huile dans une poêle à feu moyen-vif et saisir les côtes 4 minutes par face : elles doivent être bien dorées.
     Ajouter le reste du beurre (10 g) et une branche de thym. Quand le beurre mousse, incliner la poêle et arroser les côtes à la cuillère pendant 1 minute.
     Les laisser reposer 3 minutes sur une assiette : la chair doit être juste rosée près de l'os.
     Poivrer et servir avec la purée, arrosées du beurre de cuisson.`,
  ),
  recipe(
    'Saucisses & lentilles mijotées',
    '🌭 plat viande 45 facile 1 casserole 2',
    'Saucisse 4, Lentilles 200, Carotte 2, Oignon 1, Lardons 80, Bouillon cube 1, Laurier, Thym, Moutarde, Sel, Poivre',
    `Éplucher l'oignon et l'émincer. Éplucher les 2 carottes et les couper en rondelles d'1 cm.
     Piquer les 4 saucisses à la fourchette. Les dorer 5 minutes dans une cocotte à feu moyen avec les 80 g de lardons, en les retournant.
     Ajouter l'oignon et cuire 3 minutes.
     Rincer les 200 g de lentilles et les ajouter avec les carottes, 1 feuille de laurier, 1 branche de thym, le cube de bouillon émietté et 70 cl d'eau. Ne pas saler maintenant : le sel durcit les lentilles.
     Couvrir et cuire 30 minutes à feu doux : les lentilles doivent être tendres et avoir absorbé presque tout le liquide.
     Retirer le laurier et le thym, goûter puis saler et poivrer.
     Servir avec de la moutarde.`,
  ),
  recipe(
    'Steak, frites à l\'airfryer & salade',
    '🥩 plat viande 30 facile 2 poele,airfryer 2',
    'Steak de bœuf 2, Pomme de terre 500, Salade verte 0.5, Beurre 15, Échalote 1, Huile de tournesol, Vinaigre de vin, Sel, Poivre',
    `Éplucher les 500 g de pommes de terre et les couper en frites d'1 cm. Les rincer à l'eau froide pour retirer l'amidon, puis les sécher soigneusement dans un torchon.
     Les enrober d'1 c. à s. d'huile et les cuire 22 minutes à 200 °C à l'airfryer en secouant toutes les 5 minutes : elles doivent être dorées et croustillantes. Saler à la sortie.
     Pendant ce temps, sortir les 2 steaks du réfrigérateur. Éplucher l'échalote et la ciseler très finement.
     Vinaigrette : 1 c. à s. de vinaigre de vin, l'échalote, du sel et 3 c. à s. d'huile. Laver et essorer la demi-salade.
     Chauffer une poêle à feu très vif avec un filet d'huile. Saisir les steaks 2 à 3 minutes par face selon l'épaisseur et la cuisson voulue, sans les piquer.
     Ajouter 15 g de beurre la dernière minute et arroser les steaks du beurre mousseux. Saler et poivrer.
     Laisser reposer 2 minutes, puis servir avec les frites et la salade assaisonnée.`,
  ),
  recipe(
    'Chili sin carne',
    '🌶️ plat vege 40 facile 1 casserole 4',
    'Haricots rouges 2, Lentilles corail 100, Tomates concassées 2, Maïs en boîte 1, Oignon 1, Poivron 1, Ail 2, Cumin, Paprika, Piment, Riz 300, Huile d\'olive, Sel',
    `Éplucher l'oignon et le hacher en petits dés. Épépiner le poivron et le couper en dés d'1 cm. Éplucher les 2 gousses d'ail et les hacher.
     Chauffer 2 c. à s. d'huile d'olive dans une cocotte à feu moyen et faire revenir l'oignon, le poivron et l'ail 5 minutes.
     Ajouter 2 c. à c. de cumin, 2 c. à c. de paprika et une pincée de piment, et remuer 1 minute.
     Rincer les 100 g de lentilles corail. Les ajouter avec les 2 boîtes de tomates concassées et 30 cl d'eau.
     Égoutter et rincer les 2 boîtes de haricots rouges et la boîte de maïs, et les ajouter. Saler.
     Mijoter 25 minutes à feu doux en remuant souvent : les lentilles se défont et épaississent le chili. Ajouter de l'eau si ça attache.
     Pendant ce temps, cuire 300 g de riz dans une grande casserole d'eau bouillante salée et l'égoutter.
     Servir le chili sur le riz.`,
  ),
  recipe(
    'Fajitas de poulet',
    '🌮 plat volaille 25 facile 2 poele 2',
    'Blanc de poulet 2, Poivron 2, Oignon 1, Tortilla de blé 4, Cumin, Paprika, Citron vert 1, Crème fraîche 60, Cheddar 60, Huile de tournesol, Sel',
    `Couper les 2 blancs de poulet en lanières d'1 cm. Épépiner les 2 poivrons et les couper en lanières de 5 mm. Éplucher l'oignon et l'émincer en demi-lunes.
     Mélanger le poulet avec 1 c. à c. de cumin, 1 c. à c. de paprika et du sel.
     Chauffer 1 c. à s. d'huile dans une grande poêle à feu vif et saisir le poulet 3 minutes : il doit être doré.
     Ajouter les poivrons et l'oignon et poursuivre 5 minutes à feu vif : les légumes doivent rester un peu croquants.
     Arroser du jus du citron vert et rectifier le sel.
     Râper les 60 g de cheddar. Réchauffer les 4 tortillas 30 secondes par face dans une poêle chaude.
     Garnir chaque tortilla de poulet aux poivrons, d'une cuillère de crème fraîche (60 g au total) et de cheddar, puis rouler.`,
  ),
  recipe(
    'Galette saumon fumé & fromage frais',
    '🥞 plat poisson 15 facile 2 poele 2',
    'Galette de sarrasin 2, Saumon fumé 4, Fromage frais 80, Épinard frais 60, Citron 0.5, Aneth 1, Beurre 10, Poivre',
    `Ciseler finement l'aneth. Le mélanger aux 80 g de fromage frais avec le jus du demi-citron et du poivre.
     Rincer et égoutter les 60 g de pousses d'épinard.
     Faire fondre 5 g de beurre dans une grande poêle à feu moyen et y poser une galette de sarrasin, face la plus belle contre le fond.
     Quand elle est chaude (1 minute), tartiner le centre de la moitié du fromage frais.
     Ajouter la moitié des épinards et 2 tranches de saumon fumé.
     Replier les 4 bords de la galette vers le centre pour former un carré, et laisser 2 minutes : le dessous doit être croustillant.
     Faire glisser sur l'assiette, poivrer et servir. Recommencer avec la seconde galette.`,
  ),
  recipe(
    'Halloumi grillé & salade de quinoa',
    '🧀 plat vege 25 facile 2 poele 2',
    'Halloumi 200, Quinoa 120, Concombre 0.5, Tomate cerise 150, Menthe 1, Citron 1, Huile d\'olive, Sel',
    `Rincer 120 g de quinoa et le cuire dans 240 ml d'eau salée, 12 minutes à feu doux et à couvert. Le laisser gonfler 5 minutes, puis l'étaler dans un plat pour qu'il tiédisse.
     Couper le demi-concombre en dés d'1 cm et les 150 g de tomates cerises en deux. Ciseler les feuilles de menthe.
     Mélanger le quinoa avec le concombre, les tomates, la menthe, le jus du citron, 2 c. à s. d'huile d'olive et du sel.
     Couper les 200 g d'halloumi en tranches d'1 cm.
     Chauffer une poêle à sec à feu moyen-vif et griller l'halloumi 2 minutes par face : il doit être doré et marqué.
     Servir aussitôt sur la salade : l'halloumi durcit en refroidissant.`,
  ),
  recipe(
    'Tofu sauté au sésame & brocoli',
    '🥦 plat vege 25 facile 1 poele,casserole 2',
    'Tofu 300, Brocoli 1, Sauce soja 30, Miel 10, Ail 1, Gingembre frais 10, Maïzena 10, Graines de sésame 10, Riz 150, Huile de tournesol',
    `Cuire 150 g de riz dans une grande casserole d'eau bouillante salée, puis l'égoutter.
     Égoutter les 300 g de tofu, le presser entre deux feuilles d'essuie-tout et le couper en cubes de 2 cm. Les rouler dans 10 g de maïzena.
     Chauffer 2 c. à s. d'huile dans une poêle à feu moyen-vif et dorer le tofu 8 minutes en le retournant : toutes les faces doivent être croustillantes. Le réserver.
     Détacher le brocoli en petits bouquets de 2 cm. Éplucher la gousse d'ail et la hacher. Gratter la peau des 10 g de gingembre et le râper.
     Dans la poêle, faire sauter le brocoli 5 minutes avec 4 c. à s. d'eau, à couvert : il doit rester croquant. Ajouter l'ail et le gingembre 1 minute à découvert.
     Mélanger 30 g de sauce soja et 10 g de miel.
     Remettre le tofu, verser la sauce et remuer 1 minute : elle doit napper le tofu et le brocoli.
     Servir sur le riz, parsemé de 10 g de graines de sésame.`,
  ),
  recipe(
    'Tortellini crème & jambon',
    '🍝 plat viande 15 facile 1 casserole 2',
    'Tortellini 300, Jambon blanc 2, Crème liquide 150, Parmesan 30, Petits pois surgelés 100, Poivre',
    `Porter une grande casserole d'eau à ébullition et la saler.
     Couper les 2 tranches de jambon en lanières d'1 cm.
     Cuire les 300 g de tortellini et les 100 g de petits pois ensemble, le temps indiqué sur le paquet des tortellini. Égoutter.
     Remettre dans la casserole sur feu doux avec 150 ml de crème liquide et le jambon.
     Chauffer 2 minutes en remuant délicatement : la crème doit épaissir légèrement.
     Ajouter 30 g de parmesan râpé, poivrer et servir.`,
  ),
  recipe(
    'Butter chicken',
    '🍛 plat volaille 40 moyen 2 poele,casserole 2',
    'Blanc de poulet 2, Yaourt nature 1, Garam masala, Curcuma, Ail 2, Gingembre frais 10, Oignon 1, Coulis de tomate 200, Crème liquide 100, Beurre 30, Riz 150, Coriandre 1, Sel',
    `Couper les 2 blancs de poulet en cubes de 3 cm.
     Mélanger le yaourt nature avec 1 c. à c. de garam masala, ½ c. à c. de curcuma et du sel. Y enrober le poulet et laisser mariner 15 minutes.
     Pendant ce temps, cuire 150 g de riz dans une grande casserole d'eau bouillante salée, puis l'égoutter.
     Éplucher l'oignon et le hacher finement. Éplucher les 2 gousses d'ail et gratter la peau des 10 g de gingembre, puis les râper.
     Faire fondre 15 g de beurre dans une poêle à feu moyen-vif et dorer le poulet égoutté de sa marinade 5 minutes. Le réserver.
     Dans la même poêle, faire fondre le reste du beurre et cuire l'oignon 5 minutes à feu moyen jusqu'à ce qu'il soit doré, puis l'ail et le gingembre 1 minute.
     Ajouter 1 c. à c. de garam masala et ½ c. à c. de curcuma, puis 200 g de coulis de tomate. Cuire 10 minutes à feu doux : la sauce doit épaissir.
     Ajouter 100 ml de crème liquide et le poulet, et laisser mijoter 5 minutes. Saler.
     Servir sur le riz, parsemé de coriandre ciselée.`,
  ),
  recipe(
    'Bœuf Stroganoff',
    '🍲 plat viande 30 moyen 3 poele,casserole 2',
    'Bœuf émincé 350, Champignon de Paris 200, Oignon 1, Paprika, Crème fraîche 150, Moutarde, Tagliatelles 200, Beurre 20, Sel, Poivre',
    `Cuire les 200 g de tagliatelles dans une grande casserole d'eau bouillante salée, puis les égoutter.
     Pendant ce temps, éplucher l'oignon et l'émincer en fines demi-lunes. Nettoyer les 200 g de champignons et les émincer en lamelles de 3 mm.
     Chauffer 10 g de beurre dans une poêle à feu très vif et saisir les 350 g de bœuf émincé 2 minutes en une seule couche : il doit être doré et encore rosé. Saler et le réserver.
     Dans la même poêle, à feu moyen, faire fondre le reste du beurre et cuire l'oignon 3 minutes, puis les champignons 5 minutes jusqu'à ce qu'ils soient dorés.
     Ajouter 1 c. à c. de paprika et remuer 30 secondes.
     Ajouter 150 g de crème fraîche et 1 c. à c. de moutarde, et laisser épaissir 2 minutes.
     Remettre le bœuf et son jus 1 minute, juste pour le réchauffer sans le cuire davantage. Saler et poivrer.
     Servir sur les tagliatelles.`,
  ),
  recipe(
    'Croquettes de thon à l\'airfryer',
    '🐟 plat poisson 30 facile 1 airfryer 2',
    'Thon en boîte 2, Pomme de terre 300, Œuf 1, Persil 1, Chapelure 50, Citron 0.5, Salade verte 0.5, Mayonnaise, Sel, Poivre',
    `Éplucher les 300 g de pommes de terre, les couper en morceaux et les cuire 15 minutes dans une casserole d'eau salée. Les égoutter et les écraser finement à la fourchette. Laisser tiédir.
     Égoutter soigneusement les 2 boîtes de thon et l'émietter.
     Hacher finement le persil. Râper le zeste du demi-citron.
     Mélanger la purée avec le thon, l'œuf, le persil, le zeste, du sel et du poivre.
     Former 8 galettes de 6 cm de diamètre et 2 cm d'épaisseur avec les mains humides.
     Les rouler dans 50 g de chapelure en appuyant, puis les vaporiser d'un peu d'huile.
     Cuire 12 minutes à 200 °C à l'airfryer en les retournant délicatement à mi-cuisson : elles doivent être dorées.
     Servir avec la salade et une sauce de mayonnaise au jus du demi-citron.`,
  ),
  recipe(
    'Courgettes farcies à la viande',
    '🥒 plat viande 50 facile 1 poele,four 2',
    'Courgette 2, Steak haché 250, Oignon 1, Ail 1, Tomates concassées 1, Riz 60, Gruyère râpé 50, Herbes de Provence, Huile d\'olive, Sel, Poivre',
    `Préchauffer le four à 190 °C.
     Couper les 2 courgettes en deux dans la longueur et les évider à la petite cuillère en laissant 5 mm de chair sur les bords. Hacher la chair retirée.
     Éplucher l'oignon et la gousse d'ail et les hacher finement.
     Chauffer 1 c. à s. d'huile d'olive dans une poêle à feu moyen et faire revenir l'oignon et l'ail 3 minutes, puis la chair de courgette 3 minutes.
     Ajouter les 250 g de viande hachée et la cuire 5 minutes en l'émiettant. Assaisonner d'herbes de Provence, de sel et de poivre.
     Dans un plat à four, mélanger la boîte de tomates concassées, 60 g de riz cru, 15 cl d'eau et du sel.
     Garnir les courgettes de farce en tassant, les poser sur la sauce et parsemer de 50 g de gruyère râpé.
     Cuire 35 minutes : les courgettes doivent être tendres et le riz cuit dans la sauce.`,
  ),
  recipe(
    'Tomates farcies',
    '🍅 plat viande 60 facile 1 four 4',
    'Tomate 8, Échine de porc 400, Oignon 1, Ail 1, Persil 1, Œuf 1, Chapelure 30, Riz 120, Huile d\'olive, Sel, Poivre',
    `Préchauffer le four à 180 °C.
     Couper le chapeau des 8 tomates aux deux tiers de la hauteur et les évider à la petite cuillère. Garder la pulpe, la hacher grossièrement. Saler l'intérieur des tomates et les retourner sur une grille pour qu'elles s'égouttent.
     Couper les 400 g d'échine en morceaux et la hacher au mixeur (ou utiliser de la chair à saucisse).
     Éplucher l'oignon et l'ail et les hacher finement. Hacher le persil.
     Mélanger la viande avec l'oignon, l'ail, le persil, l'œuf, 30 g de chapelure, du sel et du poivre.
     Farcir les tomates en tassant légèrement, et remettre leur chapeau.
     Au fond d'un plat, mélanger les 120 g de riz cru, la pulpe hachée, 20 cl d'eau, un filet d'huile et du sel. Poser les tomates par-dessus.
     Cuire 45 minutes : la farce doit être cuite à cœur et le riz avoir absorbé le jus. Arroser une ou deux fois avec le jus du plat.`,
  ),
  recipe(
    'Poivrons farcis au riz & feta',
    '🫑 plat vege 50 facile 1 casserole,four 2',
    'Poivron 2, Riz 100, Feta 100, Tomate 1, Oignon 0.5, Origan, Olives noires 30, Huile d\'olive, Sel, Poivre',
    `Cuire 100 g de riz dans une casserole d'eau bouillante salée, puis l'égoutter.
     Préchauffer le four à 190 °C.
     Couper la tomate en petits dés de 5 mm. Éplucher le demi-oignon et le hacher finement. Couper les 30 g d'olives en rondelles.
     Mélanger le riz avec la tomate, l'oignon, les olives, 100 g de feta émiettée, 1 c. à c. d'origan, 1 c. à s. d'huile d'olive et du poivre.
     Couper les 2 poivrons en deux dans la longueur en gardant la queue, et retirer les graines et les membranes blanches.
     Garnir chaque moitié de farce en tassant et les poser dans un plat huilé.
     Verser un fond d'eau dans le plat et cuire 35 minutes : les poivrons doivent être tendres et légèrement grillés sur les bords.`,
  ),
  recipe(
    'Pâtes au thon & à la tomate',
    '🍝 plat poisson 20 facile 1 casserole 2',
    'Penne 200, Thon en boîte 1, Tomates concassées 1, Oignon 1, Câpres 15, Olives noires 30, Origan, Huile d\'olive, Sel',
    `Éplucher l'oignon et le hacher finement.
     Chauffer 2 c. à s. d'huile d'olive dans une casserole à feu moyen et faire revenir l'oignon 4 minutes jusqu'à ce qu'il soit translucide.
     Ajouter la boîte de tomates concassées et 1 c. à c. d'origan, saler légèrement et laisser réduire 10 minutes : la sauce doit épaissir.
     Pendant ce temps, cuire les 200 g de penne dans une grande casserole d'eau bouillante salée, puis les égoutter.
     Égoutter le thon et l'émietter en gros morceaux. L'ajouter à la sauce avec 15 g de câpres et 30 g d'olives noires, et réchauffer 2 minutes.
     Mélanger les pâtes à la sauce et servir.`,
  ),
  recipe(
    'Salade grecque',
    '🥗 plat vege 15 facile 1 sans-cuisson 2',
    'Tomate 3, Concombre 1, Poivron 1, Oignon rouge 0.5, Feta 150, Olives noires 50, Origan, Huile d\'olive, Vinaigre de vin, Pain pita 2',
    `Couper les 3 tomates en gros quartiers. Couper le concombre en deux dans la longueur, puis en demi-rondelles épaisses d'1 cm.
     Épépiner le poivron et le couper en lanières d'1 cm. Éplucher le demi-oignon rouge et l'émincer en fines rondelles.
     Mettre le tout dans un grand plat avec les 50 g d'olives noires.
     Arroser de 3 c. à s. d'huile d'olive et d'un trait de vinaigre de vin, saupoudrer d'origan, et mélanger. Ne pas saler : la feta et les olives le sont.
     Poser les 150 g de feta en une tranche épaisse sur le dessus, arroser d'un filet d'huile et d'une pincée d'origan.
     Réchauffer les 2 pitas et servir à côté.`,
  ),
  recipe(
    'Salade de chèvre chaud',
    '🧀 plat vege 20 facile 2 four,airfryer,poele 2',
    'Bûche de chèvre 150, Baguette 0.5, Miel 15, Salade verte 1, Noix 30, Lardons 80, Vinaigre balsamique, Huile d\'olive, Sel',
    `Préchauffer le four à 200 °C (ou l'airfryer à 180 °C).
     Couper la demi-baguette en 8 tranches d'1 cm, en biais.
     Couper les 150 g de chèvre en 8 rondelles d'1,5 cm avec un couteau trempé dans l'eau chaude.
     Poser une rondelle sur chaque tranche de pain et ajouter un filet de miel (15 g au total).
     Cuire 6 à 8 minutes : le fromage doit être fondant et doré sur le dessus.
     Pendant ce temps, faire dorer les 80 g de lardons 5 minutes dans une poêle à sec, à feu moyen.
     Vinaigrette : 1 c. à s. de vinaigre balsamique, 3 c. à s. d'huile d'olive et du sel. Concasser grossièrement les 30 g de noix.
     Assaisonner la salade, ajouter les lardons et les noix, et poser les toasts chauds par-dessus au dernier moment.`,
  ),
  recipe(
    'Club sandwich au poulet',
    '🥪 plat volaille 20 facile 2 poele,casserole 2',
    'Pain de mie 6, Blanc de poulet 1, Bacon 4, Tomate 1, Salade verte 0.25, Œuf 2, Mayonnaise, Sel',
    `Cuire les 2 œufs 10 minutes dans une casserole d'eau bouillante. Les refroidir dans de l'eau froide, les écaler et les couper en rondelles.
     Pendant ce temps, saler le blanc de poulet et le cuire à la poêle à feu moyen avec un filet d'huile, 6 minutes par face. Le laisser reposer 3 minutes, puis le trancher en fines lamelles.
     Dans la même poêle, griller les 4 tranches de bacon 2 minutes par face jusqu'à ce qu'elles soient croustillantes.
     Couper la tomate en fines rondelles. Laver et sécher le quart de salade.
     Toaster les 6 tranches de pain de mie (grille-pain ou poêle à sec) et les tartiner d'une fine couche de mayonnaise.
     Pour chaque club : une tranche de pain, salade et poulet, une deuxième tranche, tomate, œuf et bacon, puis la dernière tranche.
     Piquer chaque sandwich de 4 cure-dents et le couper en 4 triangles en diagonale.`,
  ),
  recipe(
    'Gaspacho',
    '🍅 plat vege 15 facile 1 sans-cuisson 2',
    'Tomate 5, Concombre 0.5, Poivron 0.5, Oignon rouge 0.25, Ail 1, Pain de mie 1, Vinaigre de vin, Huile d\'olive, Sel',
    `Couper les 5 tomates en quartiers en retirant le cœur dur.
     Éplucher le demi-concombre et le couper en morceaux. Épépiner le demi-poivron et le couper en morceaux. Éplucher le quart d'oignon rouge et la gousse d'ail.
     Retirer la croûte de la tranche de pain de mie.
     Mixer tous les légumes avec le pain, l'ail, 3 c. à s. d'huile d'olive, 1 c. à s. de vinaigre de vin et du sel, longuement, jusqu'à obtenir une soupe bien lisse.
     Goûter et ajuster le sel ou le vinaigre. Ajouter un peu d'eau froide si c'est trop épais.
     Réserver au frais au moins 1 heure : il se sert très froid, avec un filet d'huile d'olive.`,
  ),
  recipe(
    'Cabillaud sauce vierge & riz',
    '🐟 plat poisson 25 facile 2 poele,casserole 2',
    'Cabillaud 300, Tomate 2, Basilic 1, Citron 1, Olives noires 20, Riz 150, Huile d\'olive, Sel, Poivre',
    `Cuire 150 g de riz dans une grande casserole d'eau bouillante salée, puis l'égoutter.
     Sauce vierge : couper les 2 tomates en petits dés de 5 mm en retirant les graines. Ciseler finement le basilic. Couper les 20 g d'olives en rondelles.
     Mélanger tomates, basilic et olives avec le jus du citron, 4 c. à s. d'huile d'olive, du sel et du poivre. Laisser reposer à température ambiante.
     Couper les 300 g de cabillaud en deux portions, les éponger et les saler.
     Chauffer 1 c. à s. d'huile d'olive dans une poêle à feu moyen-vif et cuire le poisson 3 minutes par face sans le bouger : il doit se détacher en lamelles nacrées.
     Servir le cabillaud sur le riz et le napper de sauce vierge.`,
  ),
  recipe(
    'Crevettes à l\'ail & tagliatelles',
    '🦐 plat poisson 20 facile 2 poele,casserole 2',
    'Crevette 250, Tagliatelles 200, Ail 3, Persil 1, Citron 0.5, Piment, Beurre 20, Huile d\'olive, Sel',
    `Porter une grande casserole d'eau à ébullition et la saler (10 g par litre).
     Décortiquer les 250 g de crevettes si besoin, puis inciser le dos et retirer le petit filament noir.
     Éplucher les 3 gousses d'ail et les émincer en fines lamelles. Hacher finement les feuilles de persil.
     Cuire les 200 g de tagliatelles 1 minute de moins qu'indiqué. Garder une tasse d'eau de cuisson avant d'égoutter.
     Pendant ce temps, chauffer 1 c. à s. d'huile d'olive et 20 g de beurre dans une grande poêle à feu doux. Ajouter l'ail et une pincée de piment et laisser 2 minutes : l'ail doit à peine blondir, sinon il devient amer.
     Passer à feu vif et saisir les crevettes 1 min 30 par face : elles deviennent roses et opaques.
     Ajouter le jus du demi-citron et le persil.
     Ajouter les pâtes et 3 à 4 c. à s. d'eau de cuisson, puis mélanger 1 minute à feu moyen pour que la sauce les enrobe. Saler et servir aussitôt.`,
  ),
  recipe(
    'Saumon & brocolis rôtis à l\'airfryer',
    '🐟 plat poisson 20 facile 2 airfryer 2',
    'Pavé de saumon 2, Brocoli 1, Citron 1, Ail 1, Sauce soja 15, Huile d\'olive, Sel',
    `Détacher le brocoli en bouquets de 3 cm. Éplucher la gousse d'ail et la hacher finement.
     Dans un saladier, enrober le brocoli d'1 c. à s. d'huile d'olive, de l'ail et de sel.
     Mélanger 15 g de sauce soja avec le jus d'un demi-citron et en badigeonner les 2 pavés de saumon.
     Cuire le brocoli 5 minutes à 190 °C à l'airfryer.
     Poser le saumon dans le panier, peau en dessous, au milieu du brocoli, et poursuivre 10 minutes : le saumon doit être rose pâle à cœur et les pointes du brocoli légèrement grillées.
     Servir avec le reste du citron coupé en quartiers.`,
  ),
  recipe(
    'Patates douces rôties, feta & pois chiches',
    '🍠 plat vege 35 facile 1 four,airfryer 2',
    'Patate douce 2, Pois chiches 1, Feta 100, Oignon rouge 1, Paprika, Yaourt grec 80, Menthe 1, Huile d\'olive, Sel',
    `Préchauffer le four à 210 °C (ou l'airfryer à 200 °C).
     Laver les 2 patates douces et les couper en quartiers de 2 cm d'épaisseur, sans les éplucher.
     Éplucher l'oignon rouge, le couper en 8 quartiers et séparer les couches en pétales.
     Égoutter, rincer et sécher la boîte de pois chiches.
     Mélanger le tout avec 2 c. à s. d'huile d'olive, 1 c. à c. de paprika et du sel, et étaler en une couche.
     Rôtir 30 minutes au four (20 minutes à l'airfryer), en remuant à mi-cuisson : les patates douces doivent être tendres et caramélisées sur les bords.
     Servir avec les 100 g de feta émiettée, une cuillère de yaourt grec (80 g au total) et des feuilles de menthe ciselées.`,
  ),
  recipe(
    'Gnocchis croustillants à l\'airfryer, sauce tomate',
    '🥔 plat vege 25 facile 1 airfryer,casserole 2',
    'Gnocchis 500, Coulis de tomate 250, Ail 1, Basilic 1, Mozzarella 1, Huile d\'olive, Sel',
    `Séparer les 500 g de gnocchis s'ils collent entre eux, puis les enrober d'1 c. à s. d'huile d'olive.
     Les cuire 15 minutes à 200 °C à l'airfryer en secouant le panier toutes les 5 minutes : ils doivent être dorés et croustillants dehors, moelleux dedans.
     Pendant ce temps, éplucher la gousse d'ail et la hacher finement.
     Dans une petite casserole, chauffer un filet d'huile avec l'ail 1 minute à feu doux, puis ajouter 250 g de coulis de tomate et du sel. Laisser mijoter 5 minutes.
     Égoutter la mozzarella et la déchirer en morceaux.
     Verser la sauce dans les assiettes, poser les gnocchis croustillants par-dessus, puis la mozzarella et des feuilles de basilic.`,
  ),
]
