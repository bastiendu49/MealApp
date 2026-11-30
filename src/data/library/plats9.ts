import { recipe } from './dsl'

/** Lot 9 : terroirs de France et plats familiaux au four. */
export const PLATS_9 = [
  // ---------------------------------------------------------------- Alpes, Jura, Auvergne
  recipe(
    'Croûte au fromage savoyarde',
    '🧀 plat viande 20 facile 2 four,poele 2',
    'Pain de campagne 4, Vin blanc 60, Jambon cru 4, Comté 120, Œuf 2, Salade verte 0.5, Poivre',
    `Préchauffer le four à 220 °C.
     Poser les 4 tranches de pain dans un plat à gratin et les arroser des 60 ml de vin blanc : elles doivent s'imbiber sans se détremper.
     Couvrir chaque tranche d'une tranche de jambon cru.
     Râper ou trancher finement les 120 g de comté et en couvrir généreusement le pain.
     Gratiner 10 minutes : le fromage doit être fondu, doré et bouillonnant.
     Pendant ce temps, cuire les 2 œufs au plat dans une poêle à feu moyen-doux avec un filet d'huile, 3 minutes : le jaune doit rester coulant.
     Poser un œuf sur chaque assiette de croûtes, poivrer et servir avec la demi-salade assaisonnée.`,
  ),
  recipe(
    'Truffade au comté',
    '🥔 plat viande 35 facile 1 poele 2',
    'Pomme de terre 600, Lardons 100, Ail 1, Comté 150, Persil 1, Salade verte 0.5, Huile de tournesol, Sel',
    `Éplucher les 600 g de pommes de terre et les couper en lamelles fines de 3 mm. Les rincer et les sécher dans un torchon.
     Chauffer 2 c. à s. d'huile dans une grande poêle à feu moyen. Ajouter les pommes de terre et les 100 g de lardons, et cuire 20 minutes en retournant régulièrement : elles doivent être tendres et dorées par endroits. Saler peu.
     Éplucher la gousse d'ail et la hacher. Couper les 150 g de comté en fines lamelles.
     Ajouter l'ail, puis le comté, et remuer à la spatule 2 à 3 minutes à feu doux : le fromage doit fondre et filer en liant les pommes de terre.
     Parsemer de persil haché et servir aussitôt avec la demi-salade.`,
  ),
  recipe(
    'Gratin de coquillettes au reblochon & jambon cru',
    '🧀 plat viande 35 facile 2 casserole,four 2',
    'Coquillettes 200, Reblochon 0.5, Jambon cru 3, Crème fraîche 80, Oignon 1, Poivre',
    `Préchauffer le four à 210 °C.
     Cuire les 200 g de coquillettes dans une grande casserole d'eau bouillante salée, 2 minutes de moins qu'indiqué. Les égoutter.
     Éplucher l'oignon et l'émincer. Le faire fondre 5 minutes dans la casserole vidée avec un filet d'huile, à feu moyen.
     Ajouter les pâtes, 80 g de crème fraîche et les 3 tranches de jambon cru déchirées en lanières. Poivrer et mélanger.
     Verser dans un plat à gratin.
     Couper le demi-reblochon en tranches dans l'épaisseur et les poser dessus, croûte vers le haut.
     Gratiner 15 minutes : le fromage doit être fondu et doré.`,
  ),
  recipe(
    'Potée auvergnate',
    '🥬 plat viande 120 facile 1 casserole 6',
    'Chou vert 1, Échine de porc 600, Saucisse 4, Lardons fumés 200, Carotte 4, Navet 3, Pomme de terre 800, Oignon 1, Laurier, Poivre',
    `Mettre les 600 g d'échine et les 200 g de lardons dans une grande cocotte, couvrir d'eau froide et porter à ébullition. Retirer l'écume.
     Ajouter l'oignon épluché et coupé en deux et 2 feuilles de laurier. Cuire 45 minutes à frémissements, à couvert.
     Couper le chou en 6 quartiers en gardant un peu de trognon pour qu'ils tiennent. Éplucher les 4 carottes et les 3 navets et les couper en gros morceaux.
     Ajouter le chou, les carottes et les navets et cuire 30 minutes.
     Éplucher les 800 g de pommes de terre. Les ajouter avec les 4 saucisses piquées, et cuire encore 30 minutes : tout doit être tendre.
     Goûter avant de saler (le lard l'est), poivrer.
     Servir les viandes tranchées avec les légumes et un peu de bouillon.`,
  ),
  recipe(
    'Saucisses de Morteau & purée de pommes de terre',
    '🌭 plat viande 50 facile 1 casserole 4',
    'Saucisse de Morteau 2, Pomme de terre 1000, Lait 200, Beurre 50, Comté 60, Salade verte 1, Sel',
    `Mettre les 2 saucisses de Morteau dans une grande casserole d'eau froide, sans les percer (elles garderaient moins leur jus).
     Porter à frémissement et cuire 40 minutes sans jamais faire bouillir : elles éclateraient.
     Pendant ce temps, éplucher le kilo de pommes de terre, les couper en morceaux et les cuire 20 minutes dans une autre casserole d'eau salée.
     Les écraser au presse-purée avec 50 g de beurre et 200 ml de lait chaud.
     Ajouter les 60 g de comté râpé et remuer jusqu'à ce qu'il fonde. Saler.
     Égoutter les saucisses, les couper en tranches épaisses et servir avec la purée et la salade.`,
  ),

  // ---------------------------------------------------------------- Bretagne, Normandie, Nord
  recipe(
    'Galettes complètes aux poireaux & lardons',
    '🥞 plat viande 25 facile 1 poele 2',
    'Galette de sarrasin 2, Poireau 1, Lardons 80, Crème fraîche 40, Œuf 2, Gruyère râpé 40, Beurre 10',
    `Couper la racine et le vert foncé du poireau, le fendre, le rincer et l'émincer en fines demi-rondelles.
     Dans une poêle à feu moyen, faire dorer les 80 g de lardons 3 minutes, puis ajouter le poireau et le faire fondre 8 minutes à couvert.
     Ajouter 40 g de crème fraîche, mélanger et réserver dans un bol. Essuyer la poêle.
     Faire fondre un peu de beurre dans la poêle à feu moyen et y poser une galette.
     Quand elle est chaude, casser un œuf au centre et l'étaler légèrement, en gardant le jaune entier.
     Répartir la moitié des poireaux et 20 g de gruyère autour du jaune.
     Replier les 4 bords en carré, couvrir et cuire 2 minutes : le blanc doit être pris. Recommencer avec la seconde galette.`,
  ),
  recipe(
    'Cotriade, marmite de poisson bretonne',
    '🐟 plat poisson 45 moyen 2 casserole 4',
    'Cabillaud 400, Filet de colin 300, Moules 500, Pomme de terre 600, Oignon 2, Beurre 30, Thym, Laurier, Vinaigre de vin, Pain de campagne 4, Sel',
    `Éplucher les 2 oignons et les émincer. Éplucher les 600 g de pommes de terre et les couper en gros morceaux de 4 cm.
     Gratter et rincer les 500 g de moules. Jeter celles qui sont cassées ou ouvertes.
     Faire fondre 30 g de beurre dans une grande cocotte à feu moyen et faire fondre les oignons 5 minutes.
     Ajouter les pommes de terre, du thym, une feuille de laurier, 1,2 litre d'eau et du sel. Cuire 15 minutes à frémissements.
     Couper le cabillaud et le colin en gros morceaux de 5 cm. Les poser dans le bouillon et cuire 6 minutes à petits frémissements.
     Ajouter les moules, couvrir et cuire 4 minutes : elles doivent s'ouvrir.
     Servir d'abord le bouillon versé sur les tranches de pain grillées.
     Puis servir les poissons et les pommes de terre, avec une vinaigrette au vinaigre de vin.`,
  ),
  recipe(
    'Poulet vallée d\'Auge',
    '🍏 plat volaille 50 moyen 2 casserole,poele 4',
    'Cuisse de poulet 4, Champignon de Paris 250, Cidre 300, Crème fraîche 150, Pomme 2, Échalote 2, Beurre 30, Riz 300, Sel',
    `Éplucher les 2 échalotes et les émincer.
     Faire fondre 20 g de beurre dans une cocotte à feu moyen-vif et dorer les 4 cuisses 5 minutes par face, avec les échalotes les 2 dernières minutes.
     Verser les 300 ml de cidre en grattant le fond. Saler.
     Couvrir et cuire 30 minutes à feu doux.
     Nettoyer les 250 g de champignons et les couper en quatre. Les ajouter avec 150 g de crème fraîche, et cuire 10 minutes à découvert : la sauce doit épaissir.
     Pendant ce temps, cuire 300 g de riz dans une grande casserole d'eau bouillante salée.
     Couper les 2 pommes en 8 quartiers, retirer le cœur, et les dorer 6 minutes dans une poêle avec le reste du beurre (10 g) : elles doivent être dorées et encore fermes.
     Servir le poulet nappé de sauce, avec les pommes et le riz.`,
  ),
  recipe(
    'Moules à la normande',
    '🦪 plat poisson 30 facile 2 casserole 2',
    'Moules 1500, Cidre 200, Échalote 2, Crème fraîche 100, Lardons 60, Persil 1, Baguette 0.5',
    `Gratter les 1,5 kg de moules pour retirer les filaments et les rincer dans plusieurs eaux. Jeter celles qui sont cassées ou qui restent ouvertes quand on tapote dessus.
     Éplucher les 2 échalotes et les ciseler.
     Dans une grande casserole à feu moyen, faire revenir les 60 g de lardons 3 minutes, puis les échalotes 2 minutes.
     Verser les 200 ml de cidre, monter à feu vif, ajouter les moules et couvrir.
     Cuire 6 minutes en secouant la casserole 2 ou 3 fois : toutes les moules doivent s'ouvrir. Jeter celles qui restent fermées.
     Ajouter 100 g de crème fraîche et le persil haché, remuer et servir aussitôt avec la baguette.`,
  ),
  recipe(
    'Welsh au cheddar & à la bière',
    '🍺 plat viande 25 facile 2 casserole,poele,four 2',
    'Pain de campagne 2, Jambon blanc 2, Cheddar 200, Bière 100, Moutarde 15, Œuf 2, Frites surgelées 300',
    `Cuire les 300 g de frites au four ou à l'airfryer selon le temps indiqué sur le paquet.
     Préchauffer le four à 220 °C.
     Poser une tranche de pain au fond de deux plats individuels (ou un plat commun) et couvrir chacune d'une tranche de jambon.
     Râper les 200 g de cheddar.
     Dans une casserole à feu doux, chauffer les 100 ml de bière avec 15 g de moutarde, puis ajouter le cheddar petit à petit en remuant : il doit fondre en une sauce lisse et épaisse. Ne pas faire bouillir.
     Napper le pain et le jambon de sauce au cheddar.
     Gratiner 10 minutes : le dessus doit être doré et bouillonnant.
     Pendant ce temps, cuire les 2 œufs au plat dans une poêle, et en poser un sur chaque welsh. Servir avec les frites.`,
  ),
  recipe(
    'Waterzoï de poulet',
    '🍲 plat volaille 50 moyen 2 casserole 4',
    'Blanc de poulet 4, Poireau 2, Carotte 3, Céleri 2, Pomme de terre 500, Bouillon cube 1, Crème liquide 200, Œuf 1, Persil 1, Sel',
    `Éplucher les 3 carottes et les tailler en julienne (fins bâtonnets de 2 mm), ainsi que les 2 branches de céleri. Couper la racine et le vert foncé des 2 poireaux, les rincer et les tailler en fines lanières.
     Dans une cocotte, porter 1 litre d'eau à frémissement avec le cube de bouillon et les légumes.
     Ajouter les 4 blancs de poulet entiers et pocher 20 minutes à petits frémissements.
     Éplucher les 500 g de pommes de terre, les couper en dés de 2 cm et les ajouter. Cuire 15 minutes.
     Sortir le poulet et le couper en morceaux.
     Dans un bol, mélanger les 200 ml de crème liquide avec le jaune de l'œuf.
     Hors du feu, verser ce mélange dans le bouillon en remuant : il épaissit légèrement et devient velouté. Ne plus faire bouillir.
     Remettre le poulet, saler et servir dans des assiettes creuses, parsemé de persil.`,
  ),
  recipe(
    'Hochepot, pot-au-feu flamand',
    '🥩 plat viande 180 facile 2 casserole 6',
    'Bœuf à braiser 800, Échine de porc 400, Chou vert 0.5, Carotte 5, Poireau 2, Navet 3, Pomme de terre 800, Oignon 2, Laurier, Thym, Moutarde',
    `Mettre les 800 g de bœuf et les 400 g d'échine dans une grande marmite et couvrir largement d'eau froide.
     Porter à ébullition et retirer l'écume pendant 10 minutes.
     Éplucher les 2 oignons et les couper en deux. Les ajouter avec 2 feuilles de laurier, du thym et 1 c. à s. de gros sel. Cuire 2 heures à petits frémissements.
     Couper le demi-chou en quartiers. Éplucher les 5 carottes, les 3 navets et les 800 g de pommes de terre, et les couper en gros morceaux. Rincer les 2 poireaux et les couper en tronçons.
     Ajouter tous les légumes et cuire 45 minutes : ils doivent être fondants.
     Servir les viandes tranchées avec les légumes et la moutarde.`,
  ),

  // ---------------------------------------------------------------- Sud-Ouest & Provence
  recipe(
    'Poulet basquaise au jambon cru',
    '🫑 plat volaille 50 facile 1 casserole 4',
    'Cuisse de poulet 4, Poivron 3, Tomate 4, Oignon 2, Ail 2, Jambon cru 2, Paprika, Riz 300, Huile d\'olive, Sel',
    `Saler les 4 cuisses de poulet. Les dorer 5 minutes par face dans une cocotte à feu moyen-vif avec 2 c. à s. d'huile d'olive. Les réserver.
     Éplucher les 2 oignons et les 2 gousses d'ail et les émincer. Épépiner les 3 poivrons et les couper en lanières.
     Dans la cocotte, faire fondre oignons, poivrons et ail 10 minutes à feu moyen.
     Plonger les 4 tomates 30 secondes dans l'eau bouillante, les peler et les couper en dés. Couper les 2 tranches de jambon cru en lanières.
     Ajouter les tomates, le jambon et 1 c. à c. de paprika. Remettre le poulet.
     Couvrir et cuire 35 minutes à feu doux.
     Pendant ce temps, cuire 300 g de riz dans une grande casserole d'eau bouillante salée et servir avec le poulet.`,
  ),
  recipe(
    'Axoa de bœuf aux poivrons',
    '🌶️ plat viande 50 facile 1 casserole 4',
    'Steak haché 600, Poivron 3, Oignon 2, Ail 2, Paprika, Piment, Pomme de terre 800, Huile d\'olive, Sel',
    `Éplucher les 2 oignons et les 2 gousses d'ail et les hacher. Épépiner les 3 poivrons et les couper en petits dés d'1 cm.
     Chauffer 2 c. à s. d'huile d'olive dans une cocotte à feu moyen et faire revenir oignons, poivrons et ail 8 minutes.
     Ajouter les 600 g de viande hachée, 1 c. à s. de paprika, une pincée de piment et du sel. L'émietter en la faisant revenir 5 minutes.
     Couvrir et cuire 30 minutes à feu doux en remuant de temps en temps : la viande s'imprègne du jus des poivrons.
     Pendant ce temps, éplucher les 800 g de pommes de terre, les couper en deux et les cuire 20 minutes à la vapeur ou dans une casserole d'eau salée.
     Servir l'axoa avec les pommes de terre.`,
  ),
  recipe(
    'Pissaladière',
    '🧅 plat vege 60 facile 1 poele,four 4',
    'Pâte à pizza 1, Oignon 6, Olives noires 60, Thym, Huile d\'olive, Salade verte 1, Sel',
    `Éplucher les 6 oignons, les couper en deux et les émincer en fines demi-lunes.
     Chauffer 4 c. à s. d'huile d'olive dans une grande poêle à feu doux, ajouter les oignons, du thym et une pincée de sel.
     Les confire 40 minutes à couvert en remuant de temps en temps : ils doivent devenir fondants et à peine dorés, presque en compote. Ne pas monter le feu.
     Préchauffer le four à 220 °C.
     Dérouler la pâte sur une plaque couverte de papier cuisson.
     Étaler les oignons en couche épaisse en laissant 1 cm de bord, et répartir les 60 g d'olives noires.
     Cuire 20 minutes : la pâte doit être dorée.
     Servir tiède avec la salade.`,
  ),
  recipe(
    'Soupe de poissons & croûtons à l\'ail',
    '🐟 plat poisson 50 moyen 2 casserole 4',
    'Cabillaud 400, Filet de colin 300, Tomates concassées 1, Fenouil 1, Oignon 1, Ail 3, Curcuma, Orange 1, Baguette 0.5, Gruyère râpé 60, Huile d\'olive, Sel',
    `Éplucher l'oignon et 2 gousses d'ail et les hacher. Couper les tiges du fenouil et émincer le bulbe.
     Chauffer 3 c. à s. d'huile d'olive dans une grande cocotte à feu moyen et faire revenir l'oignon, le fenouil et l'ail 6 minutes.
     Ajouter la boîte de tomates concassées, 1 c. à c. de curcuma, le zeste de l'orange en ruban et 1,2 litre d'eau. Saler.
     Cuire 20 minutes à frémissements.
     Ajouter le cabillaud et le colin en morceaux et cuire 10 minutes.
     Retirer le zeste et mixer longuement jusqu'à une soupe veloutée.
     Croûtons : couper la demi-baguette en tranches fines, les griller, puis les frotter avec la dernière gousse d'ail coupée en deux.
     Servir la soupe bien chaude avec les croûtons et 60 g de gruyère râpé à parsemer.`,
  ),
  recipe(
    'Petits farcis niçois',
    '🍅 plat viande 70 moyen 1 four 4',
    'Tomate 4, Courgette 2, Oignon 2, Poivron 2, Échine de porc 400, Œuf 1, Parmesan 40, Chapelure 30, Ail 1, Persil 1, Huile d\'olive, Sel',
    `Préchauffer le four à 180 °C.
     Couper le chapeau des 4 tomates et des 2 poivrons, et les évider. Couper les 2 courgettes en deux dans la longueur et les évider. Éplucher les 2 oignons, les couper en deux et les creuser en gardant 2 couches.
     Hacher finement toute la chair retirée avec l'ail épluché et le persil.
     Hacher les 400 g d'échine au mixeur.
     Mélanger la viande avec le hachis de légumes, l'œuf, 40 g de parmesan râpé et du sel.
     Farcir tous les légumes en dôme, les ranger dans un plat huilé et parsemer de 30 g de chapelure.
     Arroser d'huile d'olive et cuire 50 minutes : les légumes doivent être fondants et la farce dorée.`,
  ),
  recipe(
    'Aïoli de cabillaud & légumes',
    '🧄 plat poisson 40 moyen 2 casserole 4',
    'Cabillaud 600, Pomme de terre 600, Carotte 4, Haricot vert 300, Œuf 6, Ail 4, Mayonnaise, Citron 1, Sel',
    `Laver les 600 g de pommes de terre et les cuire entières 20 minutes dans une casserole d'eau froide salée portée à ébullition.
     Éplucher les 4 carottes, les couper en tronçons et les cuire 15 minutes dans une autre casserole d'eau salée. Ajouter les 300 g de haricots verts équeutés pour les 8 dernières minutes.
     Cuire les 6 œufs 10 minutes dans une troisième casserole d'eau bouillante, les refroidir et les écaler.
     Dans une sauteuse, porter de l'eau salée à frémissement et y pocher les 600 g de cabillaud 8 minutes à feu doux : il doit être nacré.
     Aïoli : éplucher les 4 gousses d'ail, les écraser au presse-ail et les mélanger à 6 c. à s. de mayonnaise avec le jus du citron.
     Disposer tous les éléments tièdes sur un grand plat : poisson, pommes de terre, carottes, haricots, œufs coupés en deux.
     Servir l'aïoli à part : chacun se sert et nappe à son goût.`,
  ),
  recipe(
    'Daube de bœuf aux carottes & olives',
    '🍷 plat viande 180 moyen 2 casserole 4',
    'Bœuf à braiser 900, Vin rouge 500, Carotte 4, Oignon 2, Olives noires 80, Orange 1, Thym, Laurier, Tagliatelles 300, Huile d\'olive, Sel',
    `Couper les 900 g de bœuf en cubes de 5 cm et les éponger.
     Chauffer 2 c. à s. d'huile d'olive dans une cocotte à feu vif et dorer la viande en 3 fois. La réserver.
     Éplucher les 2 oignons et les 4 carottes, émincer les oignons et couper les carottes en rondelles épaisses. Les faire revenir 5 minutes dans la cocotte.
     Remettre la viande, verser les 500 ml de vin rouge, ajouter du thym, 2 feuilles de laurier et le zeste de l'orange en ruban. Saler.
     Couvrir et mijoter 2 h 30 à feu très doux : la viande doit se défaire à la fourchette.
     Ajouter les 80 g d'olives noires 15 minutes avant la fin.
     Pendant ce temps, cuire les 300 g de tagliatelles dans une grande casserole d'eau bouillante salée et servir avec la daube.`,
  ),
  recipe(
    'Garbure au poulet',
    '🥬 plat volaille 75 facile 1 casserole 4',
    'Cuisse de poulet 3, Chou vert 0.5, Haricots blancs 2, Pomme de terre 400, Carotte 2, Poireau 1, Oignon 1, Bouillon cube 1, Pain de campagne 4',
    `Éplucher l'oignon et l'émincer.
     Dans une grande cocotte à feu moyen-vif avec un filet d'huile, dorer les 3 cuisses 5 minutes par face avec l'oignon.
     Couper le demi-chou en lanières. Éplucher les 400 g de pommes de terre et les 2 carottes et les couper en morceaux de 2 cm. Rincer le poireau et l'émincer.
     Ajouter tous les légumes et 1,5 litre d'eau chaude avec le cube de bouillon.
     Cuire 50 minutes à frémissements, à couvert.
     Ajouter les 2 boîtes de haricots blancs égouttées et cuire 10 minutes.
     Sortir les cuisses, retirer la peau et les os, effilocher la viande et la remettre dans la soupe.
     Servir la garbure bien épaisse, versée sur les tranches de pain grillé.`,
  ),

  // ---------------------------------------------------------------- Est & Lyon
  recipe(
    'Gnocchis gratinés, sauce tomate-crème & champignons',
    '🧀 plat vege 30 facile 1 four 2',
    'Gnocchis 500, Coulis de tomate 250, Crème liquide 100, Champignon de Paris 150, Gruyère râpé 60, Sel',
    `Préchauffer le four à 210 °C.
     Nettoyer les 150 g de champignons et les émincer finement.
     Mélanger les 250 g de coulis de tomate avec 100 ml de crème liquide, les champignons et du sel.
     Mettre les 500 g de gnocchis crus dans un plat à gratin en une couche et les napper de sauce : ils cuisent dedans.
     Couvrir de 60 g de gruyère râpé.
     Cuire 20 minutes : le fromage doit être doré et la sauce bouillonner.`,
  ),
  recipe(
    'Salade lyonnaise',
    '🥗 plat viande 20 facile 1 poele,casserole 2',
    'Salade verte 1, Lardons 120, Œuf 2, Pain de mie 2, Moutarde, Vinaigre de vin, Huile de tournesol, Échalote 1, Sel',
    `Porter une casserole d'eau à petits frémissements avec 2 c. à s. de vinaigre (sans sel).
     Dans une poêle à feu moyen, dorer les 120 g de lardons 5 minutes. Les réserver en laissant leur graisse dans la poêle.
     Couper les 2 tranches de pain de mie en cubes et les faire dorer 3 minutes dans cette graisse : ils doivent être croustillants.
     Casser un œuf dans une tasse, créer un tourbillon dans l'eau et y glisser l'œuf. Pocher 3 minutes, puis le sortir à l'écumoire. Recommencer avec le second.
     Vinaigrette : éplucher l'échalote et la ciseler. Mélanger avec 1 c. à c. de moutarde, 1 c. à s. de vinaigre de vin, 3 c. à s. d'huile et du sel.
     Laver et essorer la salade, puis l'assaisonner.
     Ajouter les lardons et les croûtons, et poser un œuf poché sur chaque assiette : on le crève à table, le jaune sert de sauce.`,
  ),
  recipe(
    'Baeckeoffe simplifié',
    '🥔 plat viande 180 moyen 2 four 6',
    'Échine de porc 500, Épaule d\'agneau 500, Bœuf à braiser 400, Pomme de terre 1200, Oignon 3, Carotte 3, Vin blanc 400, Thym, Laurier, Sel, Poivre',
    `La veille : couper l'échine, l'agneau et le bœuf en cubes de 4 cm. Éplucher les 3 oignons et les émincer.
     Mettre les viandes dans un saladier avec les oignons, les 400 ml de vin blanc, du thym, 2 feuilles de laurier, du sel et du poivre. Couvrir et laisser mariner une nuit au frais.
     Le jour même, préchauffer le four à 170 °C.
     Éplucher les 1,2 kg de pommes de terre et les couper en rondelles de 5 mm. Éplucher les 3 carottes et les couper en rondelles.
     Dans une grande cocotte allant au four, alterner une couche de pommes de terre, une couche de viandes et carottes, puis une couche de pommes de terre. Saler légèrement chaque couche de pommes de terre.
     Verser la marinade : elle doit arriver aux trois quarts de la hauteur.
     Fermer hermétiquement le couvercle (autrefois scellé avec une bande de pâte) et cuire 3 heures : la viande doit être fondante.`,
  ),
  recipe(
    'Fleischschnacka, roulés de pâte à la viande',
    '🥩 plat viande 60 difficile 1 poele 4',
    'Farine 300, Œuf 3, Steak haché 400, Oignon 1, Persil 1, Bouillon cube 1, Salade verte 1, Sel',
    `Pâte : mélanger les 300 g de farine avec 2 œufs, une pincée de sel et 4 à 5 c. à s. d'eau. Pétrir 5 minutes jusqu'à une pâte ferme et lisse. Couvrir et laisser reposer 20 minutes.
     Farce : éplucher l'oignon et le hacher finement. Hacher le persil. Mélanger avec les 400 g de viande hachée, le dernier œuf et du sel.
     Étaler la pâte au rouleau en un rectangle très fin de 2 mm sur le plan fariné.
     Y étaler la farce en couche régulière en laissant 2 cm de bord en haut.
     Rouler serré comme un gâteau roulé, en partant du bas, et souder le bord avec un peu d'eau.
     Couper le rouleau en tranches de 3 cm : elles forment des escargots.
     Les dorer 2 minutes par face dans une poêle huilée, à plat, puis verser 20 cl d'eau chaude avec le cube de bouillon. Couvrir et cuire 20 minutes à feu doux.
     Servir avec la salade assaisonnée.`,
  ),
  recipe(
    'Tarte flambée aux champignons',
    '🍄 plat vege 25 facile 1 four 2',
    'Pâte à pizza 1, Fromage blanc 100, Crème fraîche 60, Champignon de Paris 150, Oignon 1, Comté 40, Sel',
    `Préchauffer le four à sa température maximale avec la plaque à l'intérieur.
     Nettoyer les 150 g de champignons et les émincer très finement. Éplucher l'oignon et l'émincer en lamelles très fines.
     Mélanger les 100 g de fromage blanc avec 60 g de crème fraîche et du sel.
     Dérouler la pâte sur une feuille de papier cuisson et l'étaler encore au rouleau pour qu'elle soit très fine.
     La couvrir du mélange de crème, puis répartir les champignons, l'oignon et les 40 g de comté râpé.
     Faire glisser sur la plaque chaude et cuire 12 minutes : les bords doivent être croustillants et dorés.`,
  ),

  // ---------------------------------------------------------------- familial au four
  recipe(
    'Poulet au four aux tomates & mozzarella',
    '🍅 plat volaille 35 facile 1 four,casserole 2',
    'Blanc de poulet 2, Coulis de tomate 200, Mozzarella 1, Basilic 1, Riz 150, Origan, Sel',
    `Préchauffer le four à 200 °C.
     Verser les 200 g de coulis de tomate dans un petit plat, saler et mélanger avec 1 c. à c. d'origan.
     Saler les 2 blancs de poulet et les poser sur le coulis.
     Égoutter la mozzarella, la couper en tranches et en couvrir le poulet. Saupoudrer d'origan.
     Cuire 25 minutes : le fromage doit être fondu et doré, et le jus du poulet clair.
     Pendant ce temps, cuire 150 g de riz dans une casserole d'eau bouillante salée et l'égoutter.
     Parsemer de feuilles de basilic et servir avec le riz.`,
  ),
  recipe(
    'Plat de pâtes au four façon pizza',
    '🍕 plat viande 35 facile 1 casserole,four 4',
    'Penne 300, Coulis de tomate 400, Jambon blanc 3, Champignon de Paris 150, Mozzarella 2, Olives noires 30, Origan',
    `Préchauffer le four à 200 °C.
     Cuire les 300 g de penne dans une grande casserole d'eau bouillante salée, 2 minutes de moins qu'indiqué. Les égoutter.
     Nettoyer les 150 g de champignons et les émincer. Couper les 3 tranches de jambon en carrés. Couper les 30 g d'olives en rondelles.
     Mélanger les pâtes avec les 400 g de coulis, le jambon, les champignons et les olives, et verser dans un plat à gratin.
     Égoutter les 2 mozzarellas, les couper en tranches et en couvrir le plat. Saupoudrer d'origan.
     Gratiner 20 minutes : la mozzarella doit être fondue et dorée par endroits.`,
  ),
  recipe(
    'Gratin de légumes & boulettes de viande',
    '🧆 plat viande 50 facile 1 four 4',
    'Steak haché 400, Œuf 1, Chapelure 30, Courgette 2, Pomme de terre 400, Coulis de tomate 400, Gruyère râpé 80, Sel',
    `Préchauffer le four à 190 °C.
     Mélanger les 400 g de viande hachée avec l'œuf, 30 g de chapelure et du sel. Former des boulettes de 3 cm entre les paumes mouillées.
     Éplucher les 400 g de pommes de terre et les couper en rondelles très fines de 3 mm. Couper les 2 courgettes en rondelles de 5 mm.
     Disposer les pommes de terre au fond d'un plat à gratin, puis les courgettes, en salant chaque couche.
     Poser les boulettes par-dessus et napper des 400 g de coulis de tomate.
     Couvrir de 80 g de gruyère râpé.
     Cuire 40 minutes : la pointe d'un couteau doit traverser les pommes de terre sans résistance.`,
  ),
  recipe(
    'Cuisses de poulet rôties au citron & thym',
    '🍋 plat volaille 50 facile 1 four 2',
    'Cuisse de poulet 2, Citron 1, Thym, Ail 2, Pomme de terre 500, Huile d\'olive, Sel',
    `Préchauffer le four à 200 °C.
     Laver les 500 g de pommes de terre et les couper en quartiers. Laver le citron et le couper en tranches de 5 mm.
     Disposer dans un plat les pommes de terre, les tranches de citron et les 2 gousses d'ail entières non épluchées.
     Poser les 2 cuisses par-dessus, peau vers le haut.
     Arroser le tout de 2 c. à s. d'huile d'olive, parsemer de thym et saler.
     Cuire 45 minutes : la peau doit être dorée et croustillante, et les pommes de terre tendres.
     Presser l'ail confit sur le poulet au moment de servir.`,
  ),
  recipe(
    'Gratin de riz au poulet & champignons',
    '🍚 plat volaille 40 facile 1 casserole,poele,four 4',
    'Riz 250, Blanc de poulet 2, Champignon de Paris 200, Crème liquide 200, Gruyère râpé 80, Oignon 1, Thym, Sel',
    `Cuire les 250 g de riz dans une casserole d'eau bouillante salée, 2 minutes de moins qu'indiqué. L'égoutter.
     Couper les 2 blancs de poulet en dés d'1,5 cm. Éplucher l'oignon et l'émincer. Nettoyer les 200 g de champignons et les émincer.
     Dans une poêle à feu moyen-vif avec un filet d'huile, dorer le poulet 4 minutes, puis l'oignon et les champignons 5 minutes. Saler.
     Préchauffer le four à 200 °C.
     Mélanger le riz, le poulet aux champignons, les 200 ml de crème liquide et du thym. Verser dans un plat à gratin.
     Couvrir de 80 g de gruyère râpé.
     Gratiner 20 minutes : le dessus doit être doré.`,
  ),
  recipe(
    'Hachis de pommes de terre au thon',
    '🐟 plat poisson 35 facile 1 casserole,four 4',
    'Pomme de terre 900, Thon en boîte 2, Lait 200, Beurre 30, Oignon 1, Tomates concassées 1, Gruyère râpé 60, Sel',
    `Éplucher les 900 g de pommes de terre, les couper en morceaux et les cuire 20 minutes dans une casserole d'eau salée.
     Les écraser avec 30 g de beurre et 200 ml de lait chaud. Saler.
     Éplucher l'oignon et le hacher. Le faire revenir 4 minutes dans une poêle (ou la casserole vidée) avec un filet d'huile.
     Ajouter la boîte de tomates concassées et cuire 8 minutes : la sauce doit épaissir.
     Ajouter les 2 boîtes de thon égouttées et émiettées, et mélanger.
     Préchauffer le four à 200 °C.
     Étaler le thon à la tomate dans un plat, couvrir de purée et parsemer de 60 g de gruyère râpé.
     Gratiner 20 minutes : le dessus doit être doré.`,
  ),
  recipe(
    'Feuilleté au saumon & poireaux',
    '🥧 plat poisson 45 moyen 2 poele,four 4',
    'Pâte feuilletée 2, Pavé de saumon 3, Poireau 2, Crème fraîche 100, Œuf 1, Citron 0.5, Sel',
    `Couper la racine et le vert foncé des 2 poireaux, les fendre, les rincer et les émincer finement.
     Les faire fondre 10 minutes à couvert dans une poêle à feu doux avec un filet d'huile. Ajouter 100 g de crème fraîche, saler et laisser épaissir 2 minutes. Laisser tiédir.
     Préchauffer le four à 200 °C.
     Retirer la peau des 3 pavés de saumon et les couper en dés de 2 cm.
     Dérouler une pâte feuilletée sur une plaque couverte de papier cuisson. Étaler les poireaux au centre en laissant 3 cm de bord, puis le saumon. Arroser du jus du demi-citron et saler.
     Couvrir de la seconde pâte et souder les bords en les pressant à la fourchette.
     Badigeonner d'œuf battu et faire 2 petites entailles sur le dessus.
     Cuire 30 minutes : la pâte doit être gonflée et bien dorée.`,
  ),
]
