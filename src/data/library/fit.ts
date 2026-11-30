import { recipe } from './dsl'

/**
 * Assiettes healthy pour sportif : protéine maigre en bonne quantité, féculent complet ou
 * légumineuse, légumes, bonnes graisses. Portions d'adulte actif (≈ 150 à 200 g de protéine
 * animale ou équivalent et 80 g de féculent cru par personne). Le marqueur « fit » est
 * contrôlé par test : ≥ 35 g de protéines estimées par portion, un féculent et des légumes.
 */
export const FIT = [
  // ---------------------------------------------------------------- bowls & meal prep
  recipe(
    'Bowl poulet, riz complet & brocoli',
    '💪 plat volaille 30 facile 1 poele,casserole 2 fit',
    'Blanc de poulet 2, Riz 160, Brocoli 1, Avocat 1, Sauce soja 20, Citron 1, Graines de sésame 10, Huile d\'olive, Paprika, Sel',
    `Cuire 160 g de riz dans une grande casserole d'eau bouillante salée le temps indiqué sur le paquet, puis l'égoutter.
     Pendant ce temps, détacher le brocoli en petits bouquets de 3 cm et peler la tige avant de la couper en rondelles.
     Cuire le brocoli 6 minutes à la vapeur ou dans une casserole d'eau bouillante salée : il doit rester vert vif et légèrement croquant. L'égoutter.
     Saupoudrer les 2 blancs de poulet de paprika et de sel sur les deux faces.
     Chauffer 1 c. à s. d'huile d'olive dans une poêle à feu moyen et cuire les blancs de poulet 6 minutes par face : le jus qui sort en piquant doit être clair. Les laisser reposer 3 minutes puis les trancher en lamelles d'1 cm.
     Ouvrir l'avocat, retirer le noyau, prélever la chair à la cuillère et la couper en fines lamelles.
     Mélanger 20 g de sauce soja et le jus du citron.
     Répartir dans deux bols le riz, le brocoli, le poulet et l'avocat. Arroser de sauce soja-citron et parsemer de 10 g de graines de sésame.`,
  ),
  recipe(
    'Meal prep poulet, patate douce & haricots verts',
    '🍱 plat volaille 40 facile 1 four,airfryer,casserole 2 fit',
    'Blanc de poulet 2, Patate douce 2, Haricot vert 300, Paprika, Ail 1, Huile d\'olive, Sel, Poivre',
    `Préchauffer le four à 210 °C (ou l'airfryer à 200 °C).
     Éplucher les 2 patates douces à l'économe et les couper en cubes de 2 cm environ : des morceaux réguliers cuisent tous en même temps.
     Dans un saladier, les mélanger avec 1 c. à s. d'huile d'olive, 1 c. à c. de paprika et une pincée de sel, puis les étaler en une seule couche sur une plaque couverte de papier cuisson.
     Enfourner 25 minutes (18 minutes à l'airfryer, en secouant le panier à mi-cuisson) : les cubes doivent être dorés sur les bords et tendres à cœur.
     Pendant ce temps, éplucher la gousse d'ail et la râper finement. Frotter les 2 blancs de poulet avec l'ail, 1 c. à c. d'huile, du paprika, du sel et du poivre.
     Ajouter les blancs de poulet sur la plaque pour les 18 dernières minutes (14 minutes à l'airfryer). Ils sont cuits quand le jus qui sort en les piquant est clair, sans trace rosée.
     Équeuter les 300 g de haricots verts (couper les deux bouts) et les cuire 8 minutes dans une grande casserole d'eau bouillante salée : ils doivent rester légèrement croquants. Les égoutter, puis les passer sous l'eau froide pour garder leur couleur.
     Laisser reposer les blancs de poulet 5 minutes, puis les trancher en lamelles d'1 cm.
     Répartir dans deux boîtes hermétiques. Elles se gardent 3 jours au frais ; réchauffer 2 minutes au micro-ondes, couvercle entrouvert.`,
  ),
  recipe(
    'Bowl bœuf haché, quinoa & légumes grillés',
    '🥗 plat viande 30 facile 1 poele,casserole 2 fit',
    'Steak haché 300, Quinoa 160, Courgette 1, Poivron 1, Oignon rouge 1, Cumin, Paprika, Yaourt grec 100, Citron 0.5, Huile d\'olive, Sel',
    `Rincer 160 g de quinoa dans une passoire fine, puis le cuire 12 minutes à feu doux dans une casserole avec 320 ml d'eau salée, à couvert. Laisser gonfler 5 minutes hors du feu sans ouvrir.
     Pendant ce temps, couper les bouts de la courgette et la tailler en demi-rondelles d'1 cm. Épépiner le poivron et le couper en lanières d'1 cm. Éplucher l'oignon rouge et le couper en 8 quartiers.
     Chauffer 1 c. à s. d'huile d'olive dans une grande poêle à feu vif et faire griller les légumes 8 minutes en remuant peu, pour qu'ils marquent : ils doivent être dorés par endroits et encore un peu fermes. Saler et réserver.
     Dans la même poêle, à feu vif, émietter les 300 g de viande hachée avec 1 c. à c. de cumin, 1 c. à c. de paprika et du sel. Cuire 5 minutes en remuant jusqu'à ce qu'elle soit bien dorée.
     Mélanger 100 g de yaourt grec avec le jus du demi-citron et une pincée de sel.
     Répartir dans deux bols le quinoa, les légumes grillés et la viande, puis ajouter une grosse cuillère de yaourt citronné.`,
  ),
  recipe(
    'Bowl saumon, quinoa & petits pois',
    '🐟 plat poisson 25 facile 2 poele,casserole 2 fit',
    'Pavé de saumon 2, Quinoa 160, Petits pois surgelés 150, Concombre 0.5, Avocat 1, Yaourt grec 100, Sauce soja 20, Citron vert 1, Graines de sésame 10, Sel',
    `Rincer 160 g de quinoa, puis le cuire dans une casserole avec 320 ml d'eau salée, 12 minutes à feu doux et à couvert.
     Ajouter 150 g de petits pois surgelés 3 minutes avant la fin, couvrir de nouveau, puis laisser reposer 5 minutes hors du feu.
     Pendant ce temps, saler les 2 pavés de saumon. Les cuire côté peau dans une poêle à feu moyen, sans matière grasse, 6 minutes : la chair devient rose pâle et opaque presque jusqu'en haut. Les retourner 2 minutes de l'autre côté.
     Préparer la sauce : mélanger 100 g de yaourt grec, le jus du citron vert et 20 g de sauce soja.
     Couper le demi-concombre en deux dans la longueur, retirer les graines à la cuillère et le tailler en demi-rondelles de 5 mm. Couper l'avocat en deux, retirer le noyau et couper la chair en dés d'1,5 cm.
     Retirer la peau du saumon et l'effeuiller à la fourchette en gros morceaux.
     Répartir dans deux bols le quinoa aux petits pois, le concombre, l'avocat et le saumon. Napper de sauce et parsemer de 10 g de graines de sésame.`,
  ),
  recipe(
    'Bowl thon, riz, avocat & mangue',
    '🥑 plat poisson 15 facile 2 casserole 2 fit',
    'Thon en boîte 2, Riz 160, Avocat 1, Mangue 0.5, Concombre 0.5, Oignon nouveau 1, Sauce soja 20, Citron vert 1, Graines de sésame 10',
    `Cuire 160 g de riz dans une grande casserole d'eau bouillante salée le temps indiqué sur le paquet. L'égoutter et l'étaler dans une assiette pour qu'il tiédisse plus vite.
     Pendant ce temps, égoutter les 2 boîtes de thon et émietter le thon en gros morceaux.
     Ouvrir l'avocat, retirer le noyau et couper la chair en dés d'1,5 cm.
     Éplucher la demi-mangue au couteau, puis couper la chair en dés d'1,5 cm en la détachant du noyau.
     Couper le demi-concombre en dés d'1 cm.
     Émincer l'oignon nouveau en fines rondelles, le blanc comme le vert.
     Mélanger 20 g de sauce soja et le jus du citron vert.
     Répartir le riz tiède dans deux bols, disposer par-dessus le thon, l'avocat, la mangue et le concombre. Arroser de sauce, parsemer d'oignon nouveau et de 10 g de graines de sésame.`,
  ),
  recipe(
    'Bowl crevettes, nouilles de riz & légumes croquants',
    '🦐 plat poisson 20 facile 2 poele 2 fit',
    'Crevette 300, Nouilles de riz 140, Carotte 1, Chou rouge 0.25, Concombre 0.5, Petits pois surgelés 100, Cacahuètes 20, Sauce soja 30, Citron vert 1, Gingembre frais 10, Huile de sésame',
    `Mettre 140 g de nouilles de riz dans un saladier, les couvrir d'eau bouillante et les laisser gonfler le temps indiqué sur le paquet. Les égoutter et les rincer à l'eau froide pour qu'elles ne collent pas.
     Éplucher la carotte et la tailler en julienne (fins bâtonnets de 2 mm), ou la râper. Couper le quart de chou rouge en lanières très fines. Couper le demi-concombre en fins bâtonnets.
     Décortiquer les 300 g de crevettes si besoin et retirer le filament noir du dos. Gratter la peau des 10 g de gingembre et le râper finement.
     Chauffer 1 c. à c. d'huile de sésame dans une poêle à feu vif et saisir les crevettes avec le gingembre 3 minutes : elles deviennent roses et opaques. Les réserver.
     Dans la même poêle, faire sauter 100 g de petits pois surgelés 3 minutes avec un fond d'eau.
     Préparer la sauce : 30 g de sauce soja, le jus du citron vert et 1 c. à c. d'huile de sésame.
     Concasser grossièrement les 20 g de cacahuètes au couteau.
     Mélanger les nouilles avec les crudités, les petits pois et la sauce, répartir dans deux bols, ajouter les crevettes et parsemer de cacahuètes.`,
  ),
  recipe(
    'Bowl tofu croustillant, riz & légumes sautés',
    '🌱 plat vege 30 facile 1 airfryer,poele,casserole 2 fit',
    'Tofu 400, Maïzena 15, Riz 160, Brocoli 1, Poivron 1, Petits pois surgelés 100, Sauce soja 30, Graines de sésame 15, Huile de sésame, Ail 1',
    `Cuire 160 g de riz dans une grande casserole d'eau bouillante salée le temps indiqué sur le paquet, puis l'égoutter.
     Égoutter les 400 g de tofu et le presser 5 minutes entre deux feuilles d'essuie-tout sous une assiette : moins il a d'eau, plus il sera croustillant.
     Le couper en cubes de 2 cm, les rouler dans 15 g de maïzena, puis les arroser d'1 c. à s. d'huile et mélanger.
     Cuire 15 minutes à 200 °C à l'airfryer en secouant le panier toutes les 5 minutes : les cubes doivent être dorés et croustillants.
     Pendant ce temps, détacher le brocoli en petits bouquets de 2 cm. Épépiner le poivron et le couper en lanières de 5 mm. Éplucher la gousse d'ail et la hacher finement.
     Chauffer 1 c. à s. d'huile dans une poêle à feu vif et faire sauter le brocoli, le poivron et 100 g de petits pois 5 minutes, avec 2 c. à s. d'eau pour que le brocoli cuise à la vapeur. Ajouter l'ail la dernière minute.
     Répartir le riz et les légumes dans deux bols, ajouter le tofu, arroser de 30 g de sauce soja et d'un filet d'huile de sésame, et parsemer de 15 g de graines de sésame.`,
  ),
  recipe(
    'Bowl lentilles, œufs mollets & légumes rôtis',
    '🥚 plat vege 35 facile 1 four,casserole 2 fit',
    'Lentilles 200, Œuf 4, Carotte 2, Courgette 1, Oignon rouge 1, Épinard frais 60, Moutarde, Vinaigre de cidre, Huile d\'olive, Sel',
    `Préchauffer le four à 210 °C.
     Rincer 200 g de lentilles, les mettre dans une casserole d'eau froide non salée (3 fois leur volume) et les cuire 20 minutes à petits frémissements après ébullition. Saler en fin de cuisson et égoutter : elles doivent être tendres mais tenir leur forme.
     Pendant ce temps, éplucher les 2 carottes et les couper en bâtonnets de 5 cm sur 1 cm. Couper la courgette en demi-rondelles d'1 cm. Éplucher l'oignon rouge et le couper en 8 quartiers.
     Étaler les légumes sur une plaque, les arroser d'1 c. à s. d'huile d'olive, saler et rôtir 25 minutes en remuant à mi-cuisson : ils doivent être tendres et dorés sur les bords.
     Porter une casserole d'eau à ébullition, y déposer délicatement les 4 œufs à la cuillère et les cuire exactement 6 minutes. Les plonger dans un bol d'eau très froide 2 minutes, puis les écaler en tapotant la coquille.
     Vinaigrette : mélanger 1 c. à c. de moutarde, 1 c. à s. de vinaigre de cidre, 3 c. à s. d'huile d'olive et une pincée de sel.
     Mélanger les lentilles tièdes avec la moitié de la vinaigrette.
     Répartir dans deux bols les pousses d'épinard, les lentilles et les légumes rôtis. Couper les œufs mollets en deux par-dessus, et arroser du reste de vinaigrette.`,
  ),
  recipe(
    'Bowl dinde, boulgour & taboulé de légumes',
    '🦃 plat volaille 30 facile 1 poele,casserole 2 fit',
    'Escalope de dinde 2, Boulgour 160, Tomate 2, Concombre 0.5, Persil 1, Menthe 1, Citron 1, Yaourt grec 100, Paprika, Huile d\'olive, Sel',
    `Cuire 160 g de boulgour dans une casserole avec 320 ml d'eau salée, 10 minutes à feu doux et à couvert, puis le laisser gonfler 5 minutes hors du feu. L'égrener à la fourchette et le laisser tiédir.
     Pendant ce temps, couper les 2 tomates en dés d'1 cm en retirant le cœur. Couper le demi-concombre en dés d'1 cm.
     Effeuiller le persil et la menthe et hacher finement les feuilles.
     Mélanger le boulgour avec les tomates, le concombre, les herbes, le jus du citron, 2 c. à s. d'huile d'olive et du sel.
     Saupoudrer les 2 escalopes de dinde de paprika et de sel.
     Chauffer 1 c. à c. d'huile dans une poêle à feu moyen-vif et cuire les escalopes 4 minutes par face : elles doivent être dorées et blanches à cœur.
     Les trancher en lamelles d'1 cm.
     Servir le taboulé avec la dinde et 100 g de yaourt grec salé.`,
  ),
  recipe(
    'Poke bowl poulet teriyaki',
    '🍗 plat volaille 25 facile 1 poele,casserole 2 fit',
    'Blanc de poulet 2, Riz 160, Sauce soja 30, Miel 15, Gingembre frais 10, Petits pois surgelés 100, Carotte 1, Concombre 0.5, Chou rouge 0.25, Graines de sésame 10',
    `Cuire 160 g de riz dans une grande casserole d'eau bouillante salée. Ajouter 100 g de petits pois surgelés 3 minutes avant la fin, puis égoutter le tout.
     Pendant ce temps, couper les 2 blancs de poulet en dés de 2 cm. Gratter la peau des 10 g de gingembre et le râper finement.
     Mélanger 30 g de sauce soja, 15 g de miel, le gingembre et 2 c. à s. d'eau.
     Chauffer une poêle à feu vif avec un filet d'huile et saisir le poulet 5 minutes en remuant, jusqu'à ce qu'il soit doré.
     Verser la sauce et laisser bouillonner 2 minutes en remuant : elle réduit et enrobe le poulet d'une couche brillante.
     Éplucher la carotte et la râper. Couper le quart de chou rouge en fines lanières de 2 mm. Couper le demi-concombre en fines demi-rondelles.
     Répartir le riz dans deux bols, disposer par-dessus le poulet laqué et les légumes, et parsemer de 10 g de graines de sésame.`,
  ),
  recipe(
    'Buddha bowl pois chiches, quinoa & feta',
    '🥙 plat vege 30 facile 1 four,airfryer 2 fit',
    'Pois chiches 2, Quinoa 140, Feta 100, Patate douce 1, Épinard frais 60, Tomate cerise 150, Cumin, Paprika, Citron 1, Huile d\'olive, Sel',
    `Préchauffer le four à 200 °C (ou l'airfryer).
     Rincer 140 g de quinoa et le cuire dans une casserole avec 280 ml d'eau salée, 12 minutes à feu doux et à couvert. Laisser gonfler 5 minutes hors du feu.
     Éplucher la patate douce et la couper en cubes de 2 cm. Égoutter et rincer les 2 boîtes de pois chiches, puis les sécher dans un torchon pour qu'ils croustillent.
     Mélanger patate douce et pois chiches avec 1 c. à s. d'huile d'olive, 1 c. à c. de cumin, 1 c. à c. de paprika et du sel, et les étaler en une couche.
     Rôtir 25 minutes au four (18 minutes à l'airfryer) en remuant à mi-cuisson : la patate douce doit être tendre et les pois chiches croustillants.
     Couper les 150 g de tomates cerises en deux. Émietter les 100 g de feta du bout des doigts.
     Mélanger le jus du citron avec 2 c. à s. d'huile d'olive et une pincée de sel.
     Répartir dans deux bols les pousses d'épinard, le quinoa, les légumes rôtis, les tomates et la feta, puis arroser de sauce au citron.`,
  ),

  // ---------------------------------------------------------------- poulet & dinde
  recipe(
    'Poulet citron-herbes, riz basmati & courgettes',
    '🍋 plat volaille 30 facile 1 poele,casserole 2 fit',
    'Blanc de poulet 2, Riz 160, Courgette 2, Citron 1, Ail 1, Herbes de Provence, Huile d\'olive, Sel, Poivre',
    `Rincer 160 g de basmati jusqu'à ce que l'eau soit claire. Le cuire dans 240 ml d'eau salée, à couvert, 12 minutes à feu doux, puis le laisser reposer 5 minutes sans ouvrir.
     Pendant ce temps, couper les 2 blancs de poulet en dés de 2 cm.
     Râper finement le zeste du citron, puis presser son jus. Éplucher la gousse d'ail et la hacher finement.
     Mélanger le poulet avec le zeste, la moitié du jus, l'ail, 1 c. à c. d'herbes de Provence, 1 c. à s. d'huile d'olive, du sel et du poivre. Laisser mariner 10 minutes.
     Couper les bouts des 2 courgettes, les fendre en deux dans la longueur, puis les couper en demi-rondelles de 5 mm.
     Saisir le poulet dans une poêle bien chaude 6 à 8 minutes en remuant : il doit être doré dehors et juste cuit à cœur. Le réserver.
     Dans la même poêle, ajouter un filet d'huile et faire sauter les courgettes 6 minutes à feu vif : elles dorent mais restent un peu fermes. Saler.
     Remettre le poulet, ajouter le reste du jus de citron, mélanger 1 minute et servir sur le riz.`,
  ),
  recipe(
    'Poulet tikka léger, riz & épinards',
    '🍛 plat volaille 35 facile 1 poele,casserole 2 fit',
    'Blanc de poulet 2, Yaourt grec 150, Garam masala, Curcuma, Ail 1, Gingembre frais 10, Tomates concassées 1, Épinard frais 100, Riz 160, Coriandre 1, Sel',
    `Couper les 2 blancs de poulet en cubes de 2,5 cm.
     Éplucher la gousse d'ail et gratter la peau des 10 g de gingembre, puis les râper finement tous les deux.
     Dans un saladier, mélanger la moitié des 150 g de yaourt grec avec 2 c. à c. de garam masala, 1 c. à c. de curcuma, l'ail, le gingembre et du sel. Y enrober le poulet et laisser mariner au moins 15 minutes (ou jusqu'à la veille, au frais).
     Pendant ce temps, cuire 160 g de riz dans une grande casserole d'eau bouillante salée, puis l'égoutter.
     Chauffer une poêle antiadhésive à feu moyen-vif avec un filet d'huile et saisir le poulet avec sa marinade 5 minutes, en le retournant, jusqu'à ce qu'il soit coloré.
     Ajouter la boîte de tomates concassées, mélanger et laisser mijoter 12 minutes à feu doux : la sauce épaissit.
     Hors du feu, incorporer le reste du yaourt (hors du feu, sinon il tranche) et les 100 g d'épinards, qui tombent en 1 minute dans la chaleur de la sauce.
     Servir sur le riz, parsemé de feuilles de coriandre ciselées.`,
  ),
  recipe(
    'Fajitas de poulet complètes & haricots rouges',
    '🌮 plat volaille 25 facile 2 poele 2 fit',
    'Blanc de poulet 2, Poivron 2, Oignon rouge 1, Haricots rouges 1, Tortilla de blé 4, Yaourt grec 100, Cumin, Paprika, Citron vert 1, Huile d\'olive, Sel',
    `Couper les 2 blancs de poulet en lanières d'1 cm. Épépiner les 2 poivrons et les couper en lanières de 5 mm. Éplucher l'oignon rouge et l'émincer en fines demi-lunes.
     Mélanger le poulet avec 1 c. à c. de cumin, 1 c. à c. de paprika, 1 c. à s. d'huile d'olive et du sel.
     Chauffer une grande poêle à feu vif et saisir le poulet 3 minutes jusqu'à ce qu'il soit doré.
     Ajouter les poivrons et l'oignon et poursuivre 5 minutes à feu vif : les légumes doivent être tendres mais encore un peu croquants. Verser dans un plat.
     Égoutter et rincer la boîte de haricots rouges. Les réchauffer 3 minutes dans la même poêle avec une pincée de cumin et 2 c. à s. d'eau, en les écrasant légèrement.
     Réchauffer les 4 tortillas 30 secondes par face dans la poêle essuyée.
     Garnir chaque tortilla de haricots, de poulet aux poivrons et d'une cuillère de yaourt grec (100 g au total). Arroser de jus de citron vert et rouler.`,
  ),
  recipe(
    'Wrap poulet, houmous & crudités',
    '🌯 plat volaille 20 facile 1 poele 2 fit',
    'Blanc de poulet 2, Tortilla de blé 4, Pois chiches 1, Citron 1, Ail 1, Carotte 1, Salade verte 0.5, Tomate 1, Cumin, Huile d\'olive, Sel',
    `Houmous express : égoutter et rincer la boîte de pois chiches. Éplucher la gousse d'ail. Mixer les pois chiches avec l'ail, le jus du citron, 1 c. à c. de cumin, 3 c. à s. d'huile d'olive, du sel et 3 à 4 c. à s. d'eau, jusqu'à une texture lisse et onctueuse.
     Saler les 2 blancs de poulet. Les cuire dans une poêle à feu moyen avec un filet d'huile, 6 minutes par face : le jus qui sort en piquant doit être clair.
     Les laisser reposer 3 minutes, puis les émincer en fines lanières de 5 mm.
     Éplucher la carotte et la râper. Couper la tomate en fines demi-rondelles. Laver et essorer la demi-salade, puis la couper en lanières.
     Réchauffer les 4 tortillas 30 secondes par face dans la poêle chaude.
     Tartiner chaque tortilla d'une bonne couche de houmous en laissant 2 cm de bord.
     Répartir le poulet, la carotte, la tomate et la salade sur le tiers bas de la tortilla.
     Replier les côtés vers le centre, puis rouler serré en partant du bas. Couper en deux en biais.`,
  ),
  recipe(
    'Poulet rôti, quinoa & ratatouille express',
    '🍗 plat volaille 40 facile 1 four,casserole 2 fit',
    'Blanc de poulet 2, Quinoa 160, Courgette 1, Aubergine 1, Poivron 1, Tomates concassées 1, Herbes de Provence, Ail 1, Huile d\'olive, Sel',
    `Couper l'aubergine, la courgette et le poivron épépiné en dés d'1,5 cm. Éplucher la gousse d'ail et la hacher finement.
     Chauffer 2 c. à s. d'huile d'olive dans une casserole à feu moyen-vif et faire revenir l'aubergine 5 minutes : elle doit dorer et absorber l'huile.
     Ajouter la courgette, le poivron et l'ail et cuire 3 minutes en remuant.
     Verser la boîte de tomates concassées, ajouter 1 c. à c. d'herbes de Provence et du sel, couvrir et mijoter 20 minutes à feu doux : les légumes doivent être fondants.
     Pendant ce temps, préchauffer le four à 200 °C. Frotter les 2 blancs de poulet avec un filet d'huile, du sel et des herbes de Provence, et les rôtir 18 minutes dans un petit plat : le jus doit être clair quand on les pique.
     Rincer 160 g de quinoa et le cuire dans 320 ml d'eau salée, 12 minutes à feu doux et à couvert, puis le laisser gonfler 5 minutes.
     Laisser reposer les blancs de poulet 3 minutes, puis les trancher en lamelles d'1 cm.
     Servir le poulet sur le quinoa, avec la ratatouille à côté.`,
  ),
  recipe(
    'Salade de poulet, lentilles & légumes croquants',
    '🥗 plat volaille 30 facile 1 poele,casserole 2 fit',
    'Blanc de poulet 2, Lentilles 120, Concombre 0.5, Radis 0.5, Tomate cerise 150, Épinard frais 60, Moutarde, Vinaigre de cidre, Huile d\'olive, Sel',
    `Rincer 120 g de lentilles et les cuire 20 minutes à petits frémissements dans une casserole d'eau froide non salée portée à ébullition. Saler en fin de cuisson, égoutter et laisser tiédir.
     Pendant ce temps, saler les 2 blancs de poulet et les cuire dans une poêle à feu moyen avec un filet d'huile, 6 minutes par face. Les laisser reposer 3 minutes puis les trancher en lamelles.
     Couper le demi-concombre en dés d'1 cm. Couper les radis en fines rondelles. Couper les 150 g de tomates cerises en deux.
     Vinaigrette : dans un saladier, mélanger 1 c. à c. de moutarde, 1 c. à s. de vinaigre de cidre, 3 c. à s. d'huile d'olive et une pincée de sel.
     Ajouter les lentilles tièdes et les légumes et mélanger : les lentilles encore tièdes absorbent mieux la vinaigrette.
     Répartir les pousses d'épinard dans deux assiettes, ajouter la salade de lentilles et le poulet par-dessus.`,
  ),
  recipe(
    'Dinde au curry coco léger, riz & brocoli',
    '🥥 plat volaille 30 facile 1 poele,casserole 2 fit',
    'Escalope de dinde 2, Lait de coco 150, Curry, Oignon 1, Brocoli 1, Riz 160, Coriandre 1, Huile de tournesol, Sel',
    `Cuire 160 g de riz dans une grande casserole d'eau bouillante salée. Ajouter le brocoli détaché en petits bouquets de 3 cm 6 minutes avant la fin, puis égoutter le tout.
     Pendant ce temps, éplucher l'oignon et l'émincer en fines demi-lunes. Couper les 2 escalopes de dinde en lanières d'1 cm.
     Chauffer 1 c. à s. d'huile dans une poêle à feu moyen et faire revenir l'oignon 3 minutes jusqu'à ce qu'il soit translucide.
     Ajouter 2 c. à c. de curry et remuer 30 secondes pour le faire chauffer.
     Ajouter la dinde et la saisir 3 minutes à feu moyen-vif en remuant.
     Verser 150 ml de lait de coco et 5 cl d'eau, saler et cuire 8 minutes à feu doux : la sauce doit napper la viande.
     Servir avec le riz et le brocoli, parsemé de feuilles de coriandre ciselées.`,
  ),
  recipe(
    'Burger healthy de poulet & patates douces',
    '🍔 plat volaille 35 facile 2 airfryer 2 fit',
    'Blanc de poulet 2, Pain à burger 2, Patate douce 2, Yaourt grec 80, Moutarde, Salade verte 0.25, Tomate 1, Oignon rouge 0.5, Paprika, Huile d\'olive, Sel',
    `Laver les 2 patates douces (épluchées ou non) et les couper en bâtonnets d'1 cm d'épaisseur, comme des frites.
     Les enrober dans un saladier d'1 c. à s. d'huile d'olive, 1 c. à c. de paprika et une pincée de sel.
     Les cuire 18 minutes à 200 °C à l'airfryer, en secouant toutes les 6 minutes, jusqu'à ce qu'elles soient dorées et un peu croustillantes. Les garder au chaud sous du papier aluminium.
     Poser les 2 blancs de poulet entre deux feuilles de papier cuisson et les aplatir avec le fond d'une casserole jusqu'à 1,5 cm d'épaisseur régulière : ils cuiront vite et uniformément.
     Les badigeonner d'un peu d'huile, saler, poivrer, saupoudrer de paprika, puis les cuire 10 minutes à 200 °C en les retournant à mi-cuisson.
     Sauce : mélanger les 80 g de yaourt grec avec 1 c. à c. de moutarde et une pincée de sel.
     Laver et essorer la salade. Couper la tomate en rondelles de 5 mm, éplucher le demi-oignon rouge et l'émincer en fines rondelles.
     Toaster les pains coupés en deux 2 minutes à l'airfryer, face coupée vers le haut.
     Monter le burger : sauce sur les deux faces du pain, salade, poulet, tomate, oignon. Servir avec les frites.`,
  ),
  recipe(
    'Brochettes de poulet, semoule complète & légumes',
    '🍢 plat volaille 30 facile 1 airfryer,four 2 fit',
    'Blanc de poulet 2, Semoule 160, Courgette 1, Poivron 1, Oignon rouge 1, Yaourt grec 100, Citron 1, Ras el hanout, Menthe 1, Huile d\'olive, Sel',
    `Couper les 2 blancs de poulet en cubes de 3 cm.
     Les mélanger avec 2 c. à c. de ras el hanout, le jus d'un demi-citron, 1 c. à s. d'huile d'olive et du sel. Laisser mariner au moins 10 minutes.
     Pendant ce temps, couper la courgette en rondelles épaisses d'1,5 cm. Épépiner le poivron et le couper en carrés de 3 cm. Éplucher l'oignon rouge et le couper en quartiers, puis séparer les couches.
     Enfiler sur les piques, en alternant, le poulet, la courgette, le poivron et l'oignon.
     Cuire 14 minutes à 200 °C à l'airfryer (ou 20 minutes au four à 220 °C), en retournant à mi-cuisson : le poulet doit être doré et les légumes légèrement grillés.
     Pendant ce temps, verser 160 g de semoule dans un saladier avec une pincée de sel et un filet d'huile, couvrir de 160 ml d'eau bouillante, couvrir d'une assiette et laisser gonfler 5 minutes. L'égrener à la fourchette.
     Ciseler finement les feuilles de menthe et les mélanger aux 100 g de yaourt grec avec le jus du demi-citron restant et une pincée de sel.
     Servir les brochettes sur la semoule, avec la sauce au yaourt à la menthe.`,
  ),
  recipe(
    'Poulet sauté aux légumes & nouilles de riz',
    '🥢 plat volaille 25 facile 1 poele 2 fit',
    'Blanc de poulet 2, Nouilles de riz 140, Brocoli 1, Carotte 1, Poivron 1, Sauce soja 30, Ail 1, Gingembre frais 10, Huile de sésame',
    `Mettre 140 g de nouilles de riz dans un saladier, les couvrir d'eau bouillante et les laisser gonfler le temps indiqué sur le paquet. Les égoutter et les rincer à l'eau froide.
     Couper les 2 blancs de poulet en fines lanières de 5 mm.
     Détacher le brocoli en petits bouquets de 2 cm. Éplucher la carotte et la couper en fins bâtonnets de 3 mm. Épépiner le poivron et le couper en lanières de 5 mm.
     Éplucher la gousse d'ail et la hacher finement. Gratter la peau des 10 g de gingembre et le râper.
     Chauffer 1 c. à s. d'huile dans une grande poêle (ou un wok) à feu vif et saisir le poulet 4 minutes : il doit être doré. Le réserver.
     Dans la même poêle, faire sauter le brocoli, la carotte et le poivron 4 minutes à feu vif, avec 2 c. à s. d'eau. Ajouter l'ail et le gingembre et remuer 1 minute.
     Ajouter les nouilles, le poulet et 30 g de sauce soja, et mélanger 2 minutes avec deux spatules pour bien répartir.
     Finir avec un filet d'huile de sésame et servir aussitôt.`,
  ),
  recipe(
    'Escalopes de dinde, purée de patate douce & haricots verts',
    '🦃 plat volaille 30 facile 1 poele,casserole 2 fit',
    'Escalope de dinde 2, Patate douce 2, Haricot vert 300, Lait 50, Paprika, Huile d\'olive, Sel, Poivre',
    `Éplucher les 2 patates douces et les couper en morceaux de 3 cm.
     Les mettre dans une casserole d'eau froide salée, porter à ébullition et cuire 15 minutes : la pointe d'un couteau doit s'enfoncer sans résistance.
     Pendant ce temps, équeuter les 300 g de haricots verts et les cuire 8 minutes dans une autre casserole d'eau bouillante salée. Les égoutter.
     Égoutter les patates douces et les écraser au presse-purée avec 50 ml de lait chaud, du sel et du poivre, jusqu'à une purée lisse.
     Saupoudrer les 2 escalopes de dinde de paprika, de sel et de poivre.
     Chauffer 1 c. à s. d'huile d'olive dans une poêle à feu moyen-vif et cuire les escalopes 4 minutes par face : elles doivent être dorées et blanches à cœur.
     Réchauffer les haricots 1 minute dans la poêle des escalopes pour qu'ils prennent le jus de cuisson.
     Servir les escalopes avec la purée et les haricots verts.`,
  ),
  recipe(
    'Chili de poulet aux haricots & riz',
    '🌶️ plat volaille 40 facile 1 casserole 4 fit',
    'Blanc de poulet 4, Haricots rouges 2, Tomates concassées 2, Poivron 1, Oignon 1, Maïs en boîte 1, Cumin, Paprika, Riz 300, Huile d\'olive, Sel',
    `Éplucher l'oignon et le hacher en petits dés de 5 mm. Épépiner le poivron et le couper en dés d'1 cm.
     Couper les 4 blancs de poulet en petits dés d'1,5 cm.
     Chauffer 2 c. à s. d'huile d'olive dans une cocotte à feu moyen et faire revenir l'oignon et le poivron 5 minutes jusqu'à ce qu'ils soient tendres.
     Ajouter le poulet, 2 c. à c. de cumin et 2 c. à c. de paprika, et cuire 4 minutes en remuant jusqu'à ce que le poulet soit blanc.
     Verser les 2 boîtes de tomates concassées. Égoutter et rincer les 2 boîtes de haricots rouges et la boîte de maïs, et les ajouter. Saler.
     Porter à ébullition puis couvrir et laisser mijoter 25 minutes à feu doux en remuant de temps en temps : la sauce doit être épaisse.
     Pendant ce temps, cuire 300 g de riz dans une grande casserole d'eau bouillante salée, puis l'égoutter.
     Rectifier l'assaisonnement et servir le chili sur le riz.`,
  ),

  // ---------------------------------------------------------------- bœuf & porc maigres
  recipe(
    'Bœuf sauté, brocoli & riz',
    '🥩 plat viande 25 facile 2 poele,casserole 2 fit',
    'Bœuf émincé 350, Brocoli 1, Riz 160, Sauce soja 30, Ail 1, Gingembre frais 10, Maïzena 5, Huile de tournesol',
    `Cuire 160 g de riz dans une grande casserole d'eau bouillante salée, puis l'égoutter.
     Pendant ce temps, mélanger les 350 g de bœuf émincé avec 5 g de maïzena et 1 c. à s. de sauce soja : la maïzena le garde tendre et aide la sauce à napper.
     Détacher le brocoli en petits bouquets de 2 cm et peler la tige avant de la couper en fines rondelles.
     Éplucher la gousse d'ail et la hacher finement. Gratter la peau des 10 g de gingembre et le râper.
     Chauffer 1 c. à s. d'huile dans une grande poêle à feu très vif. Saisir le bœuf en une seule couche 2 minutes sans remuer, puis 1 minute en remuant : il doit être doré dehors et encore rosé. Le réserver.
     Dans la même poêle, ajouter le brocoli avec 4 c. à s. d'eau, couvrir et cuire 3 minutes à feu vif.
     Ajouter l'ail et le gingembre et faire sauter 1 minute à découvert.
     Remettre le bœuf avec le reste des 30 g de sauce soja, mélanger 30 secondes et servir sur le riz.`,
  ),
  recipe(
    'Pâtes bolognaise protéinée aux lentilles',
    '🍝 plat viande 40 facile 1 casserole 4 fit',
    'Steak haché 400, Lentilles corail 100, Penne 320, Tomates concassées 2, Carotte 2, Oignon 1, Ail 1, Origan, Parmesan 40, Huile d\'olive, Sel',
    `Éplucher l'oignon, les 2 carottes et la gousse d'ail, et les hacher en tout petits dés de 3 mm : ils fondront dans la sauce.
     Chauffer 2 c. à s. d'huile d'olive dans une cocotte à feu moyen et faire revenir ce hachis 5 minutes en remuant, sans coloration.
     Ajouter les 400 g de viande hachée et l'émietter à la spatule en la faisant dorer 5 minutes à feu vif.
     Rincer 100 g de lentilles corail. Les ajouter avec les 2 boîtes de tomates concassées, 1 c. à c. d'origan, 20 cl d'eau et du sel.
     Mijoter 20 minutes à feu doux, à demi couvert, en remuant de temps en temps : les lentilles se défont et épaississent la sauce. Ajouter un peu d'eau si elle attache.
     Pendant ce temps, cuire les 320 g de penne dans une grande casserole d'eau bouillante salée le temps indiqué sur le paquet, puis les égoutter.
     Mélanger les pâtes à la sauce et servir avec 40 g de parmesan râpé.`,
  ),
  recipe(
    'Steak, pommes de terre rôties & salade complète',
    '🥩 plat viande 35 facile 2 poele,airfryer,casserole 2 fit',
    'Steak de bœuf 2, Pomme de terre 500, Salade verte 0.5, Tomate 2, Concombre 0.5, Œuf 2, Huile d\'olive, Vinaigre de vin, Sel, Poivre',
    `Laver les 500 g de pommes de terre et les couper en quartiers de 3 cm, sans les éplucher.
     Les enrober d'1 c. à s. d'huile d'olive, de sel et de poivre, puis les cuire 22 minutes à 200 °C à l'airfryer (ou 35 minutes au four à 210 °C), en secouant à mi-cuisson : elles doivent être dorées et tendres à cœur.
     Pendant ce temps, plonger les 2 œufs dans une casserole d'eau bouillante et les cuire 10 minutes. Les refroidir dans de l'eau froide, les écaler et les couper en quartiers.
     Laver et essorer la demi-salade. Couper les 2 tomates en quartiers et le demi-concombre en demi-rondelles de 5 mm.
     Vinaigrette : 1 c. à s. de vinaigre de vin, 3 c. à s. d'huile d'olive, sel et poivre.
     Sortir les 2 steaks du réfrigérateur 10 minutes avant. Chauffer une poêle à feu vif avec un filet d'huile et saisir les steaks 2 à 3 minutes par face selon l'épaisseur, sans les piquer. Saler et poivrer à la fin.
     Les laisser reposer 2 minutes sur une assiette pour que le jus se répartisse.
     Assaisonner la salade, les tomates, le concombre et les œufs, et servir avec les steaks et les pommes de terre.`,
  ),
  recipe(
    'Chili con carne healthy',
    '🌶️ plat viande 45 facile 1 casserole 4 fit',
    'Steak haché 500, Haricots rouges 2, Tomates concassées 2, Poivron 2, Oignon 1, Ail 2, Cumin, Paprika, Riz 300, Yaourt grec 150, Huile d\'olive, Sel',
    `Éplucher l'oignon et les 2 gousses d'ail et les hacher finement. Épépiner les 2 poivrons et les couper en dés d'1 cm.
     Chauffer 2 c. à s. d'huile d'olive dans une cocotte à feu moyen et faire revenir l'oignon, les poivrons et l'ail 5 minutes jusqu'à ce qu'ils soient tendres.
     Ajouter les 500 g de viande hachée, 2 c. à c. de cumin et 2 c. à c. de paprika. Émietter la viande à la spatule et la faire dorer 5 minutes à feu vif.
     Verser les 2 boîtes de tomates concassées et un demi-verre d'eau. Égoutter et rincer les 2 boîtes de haricots rouges et les ajouter. Saler.
     Porter à ébullition, couvrir à demi et laisser mijoter 30 minutes à feu doux en remuant de temps en temps : la sauce doit être épaisse.
     Pendant ce temps, cuire 300 g de riz dans une grande casserole d'eau bouillante salée, puis l'égoutter.
     Servir le chili sur le riz, avec une cuillère de yaourt grec (150 g au total) à la place de la crème.`,
  ),
  recipe(
    'Boulettes de bœuf, sauce tomate & quinoa',
    '🧆 plat viande 35 facile 1 poele,casserole 2 fit',
    'Steak haché 300, Œuf 1, Flocons d\'avoine 30, Coulis de tomate 300, Basilic 1, Quinoa 140, Épinard frais 80, Ail 1, Huile d\'olive, Sel',
    `Éplucher la gousse d'ail et la hacher très finement.
     Dans un saladier, mélanger à la main les 300 g de viande hachée, l'œuf, 30 g de flocons d'avoine, l'ail et une pincée de sel, jusqu'à ce que la farce se tienne.
     Former des boulettes de la taille d'une noix (3 cm) en les roulant entre les paumes mouillées : environ 14 boulettes.
     Chauffer 1 c. à s. d'huile d'olive dans une poêle à feu moyen-vif et faire dorer les boulettes 5 minutes en les faisant rouler, pour qu'elles soient colorées de tous côtés.
     Verser 300 g de coulis de tomate, saler, couvrir et laisser mijoter 15 minutes à feu doux : les boulettes finissent de cuire dans la sauce.
     Pendant ce temps, rincer 140 g de quinoa et le cuire dans 280 ml d'eau salée, 12 minutes à feu doux et à couvert.
     Hors du feu, ajouter les 80 g d'épinards au quinoa chaud, couvrir 2 minutes et mélanger : ils tombent dans la chaleur.
     Servir les boulettes et leur sauce sur le quinoa, parsemées de feuilles de basilic déchirées.`,
  ),
  recipe(
    'Filet mignon, purée de céleri & brocoli',
    '🐖 plat viande 40 moyen 2 poele,four,casserole 2 fit',
    'Filet mignon de porc 400, Céleri-rave 0.5, Pomme de terre 300, Brocoli 1, Lait 100, Moutarde, Thym, Huile d\'olive, Sel',
    `Préchauffer le four à 200 °C.
     Éplucher le demi-céleri-rave au couteau (sa peau est épaisse) et les 300 g de pommes de terre, puis les couper en cubes de 3 cm.
     Les mettre dans une casserole d'eau froide salée, porter à ébullition et cuire 20 minutes : ils doivent s'écraser sans résistance.
     Pendant ce temps, retirer la fine peau blanche du filet mignon avec la pointe d'un couteau. Le saler.
     Chauffer 1 c. à s. d'huile d'olive dans une poêle à feu vif et dorer le filet mignon 5 minutes en le tournant sur toutes ses faces.
     Le poser dans un plat, le badigeonner d'1 c. à s. de moutarde, parsemer de thym et le cuire 20 minutes au four : la viande doit être juste rosée au centre. La laisser reposer 5 minutes sous une feuille d'aluminium.
     Détacher le brocoli en bouquets de 3 cm et le cuire 6 minutes à la vapeur ou à l'eau bouillante salée.
     Égoutter céleri et pommes de terre et les mixer (ou les écraser) avec 100 ml de lait chaud et du sel, jusqu'à une purée lisse.
     Trancher le filet mignon en médaillons d'1,5 cm et servir avec la purée et le brocoli.`,
  ),
  recipe(
    'Wok de porc maigre, légumes & riz',
    '🥢 plat viande 25 facile 1 poele,casserole 2 fit',
    'Filet mignon de porc 350, Riz 160, Poivron 1, Pak choï 2, Carotte 1, Sauce soja 30, Miel 10, Ail 1, Gingembre frais 10, Huile de tournesol',
    `Cuire 160 g de riz dans une grande casserole d'eau bouillante salée, puis l'égoutter.
     Couper les 350 g de filet mignon en fines lanières de 5 mm (10 minutes au congélateur avant aident à le trancher finement).
     Épépiner le poivron et le couper en lanières de 5 mm. Éplucher la carotte et la couper en fines rondelles en biais de 3 mm. Couper la base des 2 pak choï, séparer les feuilles et les rincer ; couper les tiges en tronçons de 2 cm et garder les feuilles entières.
     Éplucher la gousse d'ail et la hacher finement. Gratter la peau des 10 g de gingembre et le râper.
     Mélanger 30 g de sauce soja et 10 g de miel.
     Chauffer 1 c. à s. d'huile dans une grande poêle à feu très vif et saisir le porc 3 minutes : il doit être doré et blanc à cœur. Le réserver.
     Ajouter un filet d'huile et faire sauter la carotte, le poivron et les tiges de pak choï 3 minutes, puis l'ail, le gingembre et les feuilles de pak choï 1 minute.
     Remettre le porc, verser la sauce soja-miel et mélanger 1 minute pour tout laquer. Servir sur le riz.`,
  ),
  recipe(
    'Burrito bowl protéiné',
    '🌯 plat viande 30 facile 2 poele,casserole 2 fit',
    'Steak haché 300, Riz 160, Haricots rouges 1, Maïs en boîte 0.5, Tomate 1, Avocat 1, Salade verte 0.25, Yaourt grec 100, Cumin, Citron vert 1, Sel',
    `Cuire 160 g de riz dans une grande casserole d'eau bouillante salée. L'égoutter et l'assaisonner avec le jus d'un demi-citron vert et une pincée de sel.
     Chauffer une poêle à feu vif et faire dorer les 300 g de viande hachée 5 minutes avec 1 c. à c. de cumin et du sel, en l'émiettant à la spatule.
     Égoutter et rincer la boîte de haricots rouges, les ajouter à la viande et réchauffer 2 minutes.
     Égoutter la demi-boîte de maïs. Couper la tomate en dés d'1 cm.
     Ouvrir l'avocat, retirer le noyau et couper la chair en lamelles. Les arroser du reste de jus de citron vert.
     Laver et essorer le quart de salade, puis la couper en fines lanières.
     Répartir dans deux bols le riz, puis la viande aux haricots, le maïs, la tomate, l'avocat et la salade, chacun dans son coin.
     Napper d'une grosse cuillère de yaourt grec salé (100 g au total).`,
  ),
  recipe(
    'Kefta, boulgour & salade de crudités',
    '🧆 plat viande 30 facile 2 airfryer,poele,casserole 2 fit',
    'Steak haché 300, Cumin, Coriandre 1, Oignon 0.5, Boulgour 160, Tomate 2, Concombre 0.5, Yaourt grec 100, Citron 1, Menthe 1, Huile d\'olive, Sel',
    `Éplucher le demi-oignon et le râper finement, puis le presser dans la main pour retirer son jus.
     Effeuiller la coriandre et hacher finement les feuilles.
     Mélanger à la main les 300 g de viande hachée avec l'oignon, la coriandre, 1 c. à c. de cumin et du sel.
     Former 8 petits boudins de 8 cm de long, en serrant bien la viande autour du doigt pour qu'ils se tiennent.
     Les cuire 10 minutes à 200 °C à l'airfryer en les retournant à mi-cuisson (ou 8 minutes à la poêle à feu moyen-vif avec un filet d'huile, en les tournant sur toutes les faces).
     Pendant ce temps, cuire 160 g de boulgour dans 320 ml d'eau salée, 10 minutes à feu doux et à couvert, puis laisser gonfler 5 minutes.
     Couper les 2 tomates et le demi-concombre en dés d'1 cm et les assaisonner d'un filet d'huile d'olive, de la moitié du jus de citron et de sel.
     Ciseler finement la menthe et la mélanger aux 100 g de yaourt grec avec le reste du citron et une pincée de sel.
     Servir les kefta sur le boulgour, avec les crudités et la sauce au yaourt.`,
  ),

  // ---------------------------------------------------------------- poissons
  recipe(
    'Saumon, riz & légumes vapeur au citron',
    '🐟 plat poisson 25 facile 2 casserole,poele 2 fit',
    'Pavé de saumon 2, Riz 160, Brocoli 1, Carotte 2, Citron 1, Yaourt grec 100, Aneth 1, Sel, Poivre',
    `Cuire 160 g de riz dans une grande casserole d'eau bouillante salée, puis l'égoutter.
     Éplucher les 2 carottes et les couper en rondelles de 5 mm. Détacher le brocoli en bouquets de 3 cm.
     Cuire carottes et brocoli 8 minutes à la vapeur ou dans de l'eau bouillante salée : ils doivent être tendres mais encore un peu fermes.
     Saler les 2 pavés de saumon. Les poser côté peau dans une poêle froide, puis chauffer à feu moyen et cuire 7 minutes sans les toucher : la chair devient rose pâle presque jusqu'en haut.
     Les retourner 30 secondes pour colorer le dessus.
     Ciseler finement l'aneth. Le mélanger aux 100 g de yaourt grec avec le jus d'un demi-citron, du sel et du poivre.
     Servir le saumon avec le riz et les légumes, la sauce à l'aneth, et le reste du citron coupé en quartiers.`,
  ),
  recipe(
    'Cabillaud, quinoa & poêlée de légumes',
    '🐟 plat poisson 25 facile 2 poele,casserole 2 fit',
    'Cabillaud 400, Quinoa 160, Courgette 1, Poivron 1, Tomate cerise 150, Citron 1, Ail 1, Huile d\'olive, Sel',
    `Rincer 160 g de quinoa et le cuire dans 320 ml d'eau salée, 12 minutes à feu doux et à couvert, puis le laisser gonfler 5 minutes.
     Couper la courgette en demi-rondelles de 5 mm. Épépiner le poivron et le couper en lanières de 5 mm. Éplucher la gousse d'ail et l'émincer finement. Couper les 150 g de tomates cerises en deux.
     Chauffer 1 c. à s. d'huile d'olive dans une poêle à feu vif et faire sauter la courgette et le poivron 6 minutes, puis ajouter l'ail et les tomates 2 minutes. Saler et réserver.
     Éponger les 400 g de cabillaud avec de l'essuie-tout et les saler : un poisson sec dore mieux.
     Dans la poêle essuyée, chauffer 1 c. à s. d'huile à feu moyen-vif et cuire le cabillaud 3 minutes par face, sans le bouger : il doit se détacher en lamelles nacrées.
     Servir le cabillaud sur le quinoa, avec les légumes et le citron coupé en quartiers.`,
  ),
  recipe(
    'Crevettes, riz sauté & légumes',
    '🦐 plat poisson 20 facile 2 poele,casserole 2 fit',
    'Crevette 350, Riz 160, Œuf 2, Petits pois surgelés 100, Carotte 1, Oignon nouveau 1, Sauce soja 30, Huile de tournesol',
    `Idéalement, cuire 160 g de riz la veille (ou au moins 1 heure avant) dans une casserole d'eau bouillante salée, l'égoutter et le laisser refroidir au frais : un riz froid ne colle pas au sautage.
     Battre les 2 œufs avec une pincée de sel.
     Chauffer 1 c. à c. d'huile dans une grande poêle à feu moyen, verser les œufs et les brouiller 1 minute à la spatule : ils doivent être juste pris. Les réserver.
     Éplucher la carotte et la couper en petits dés de 5 mm. Décortiquer les 350 g de crevettes si besoin.
     Chauffer 1 c. à s. d'huile à feu vif et faire sauter les crevettes, 100 g de petits pois et la carotte 4 minutes : les crevettes doivent être roses.
     Ajouter le riz froid et le faire sauter 3 minutes en l'écrasant à la spatule pour séparer les grains.
     Verser 30 g de sauce soja, remettre les œufs et mélanger 1 minute.
     Émincer l'oignon nouveau en fines rondelles et en parsemer le riz au moment de servir.`,
  ),
  recipe(
    'Pâtes complètes au thon, tomates & olives',
    '🍝 plat poisson 20 facile 1 casserole,poele 2 fit',
    'Spaghetti 180, Thon en boîte 2, Tomate cerise 200, Olives noires 30, Câpres 15, Épinard frais 80, Ail 1, Huile d\'olive, Sel',
    `Cuire 180 g de spaghetti dans une grande casserole d'eau bouillante salée le temps indiqué sur le paquet. Garder une demi-tasse d'eau de cuisson, puis égoutter.
     Pendant ce temps, éplucher la gousse d'ail et l'émincer en fines lamelles. Couper les 200 g de tomates cerises en deux.
     Chauffer 2 c. à s. d'huile d'olive dans une poêle à feu doux et faire revenir l'ail 1 minute, sans le laisser colorer.
     Ajouter les tomates et cuire 3 minutes à feu moyen : elles doivent commencer à éclater.
     Égoutter les 2 boîtes de thon et l'émietter en gros morceaux. L'ajouter avec 30 g d'olives noires et 15 g de câpres égouttées.
     Ajouter les 80 g d'épinards et remuer 1 minute jusqu'à ce qu'ils tombent.
     Ajouter les pâtes et 3 c. à s. d'eau de cuisson, mélanger 1 minute, rectifier le sel et finir d'un filet d'huile d'olive.`,
  ),
  recipe(
    'Saumon teriyaki, nouilles & pak choï',
    '🍣 plat poisson 25 facile 2 poele,casserole 2 fit',
    'Pavé de saumon 2, Nouilles chinoises 160, Pak choï 2, Sauce soja 30, Miel 15, Gingembre frais 10, Graines de sésame 10',
    `Cuire les 160 g de nouilles chinoises dans une casserole d'eau bouillante le temps indiqué sur le paquet, puis les égoutter et les rincer rapidement.
     Gratter la peau des 10 g de gingembre et le râper finement. Le mélanger avec 30 g de sauce soja, 15 g de miel et 2 c. à s. d'eau.
     Couper les 2 pak choï en deux (en quatre s'ils sont gros) dans la longueur et les rincer entre les feuilles.
     Poser les 2 pavés de saumon côté peau dans une poêle chaude avec un filet d'huile et les cuire 5 minutes à feu moyen. Les retourner 1 minute.
     Verser la sauce dans la poêle et laisser bouillonner 2 minutes en arrosant le saumon à la cuillère : la sauce devient sirupeuse et le laque.
     Pendant ce temps, faire sauter le pak choï 3 minutes dans une autre poêle (ou dans la casserole des nouilles) avec un filet d'huile et 2 c. à s. d'eau : les tiges doivent rester croquantes.
     Servir le saumon laqué sur les nouilles, avec le pak choï, arroser du reste de sauce et parsemer de 10 g de graines de sésame.`,
  ),
  recipe(
    'Colin en papillote, pommes de terre & haricots verts',
    '🐟 plat poisson 30 facile 1 four,casserole 2 fit',
    'Filet de colin 400, Pomme de terre 500, Haricot vert 250, Citron 1, Aneth 1, Huile d\'olive, Sel, Poivre',
    `Préchauffer le four à 200 °C.
     Éplucher les 500 g de pommes de terre et les couper en morceaux de 3 cm. Les mettre dans une casserole d'eau froide salée, porter à ébullition et cuire 15 minutes.
     Équeuter les 250 g de haricots verts et les ajouter dans la même casserole pour les 8 dernières minutes. Égoutter le tout.
     Pendant ce temps, couper le citron en fines rondelles de 3 mm et effeuiller l'aneth.
     Poser chaque filet de colin (400 g au total) sur une grande feuille de papier cuisson. Saler, poivrer, arroser d'un filet d'huile d'olive et couvrir de rondelles de citron et d'aneth.
     Refermer chaque papillote en repliant les bords plusieurs fois sur eux-mêmes pour qu'elle soit bien étanche.
     Cuire 15 minutes : le poisson doit être blanc nacré et se détacher en lamelles.
     Ouvrir les papillotes à table et servir avec les pommes de terre et les haricots, arrosés du jus de cuisson.`,
  ),
  recipe(
    'Salade complète thon, œufs & pommes de terre',
    '🥗 plat poisson 25 facile 1 casserole 2 fit',
    'Thon en boîte 1, Œuf 4, Pomme de terre 400, Haricot vert 200, Tomate 2, Salade verte 0.5, Olives noires 30, Vinaigre de vin, Huile d\'olive, Sel',
    `Laver les 400 g de pommes de terre et les cuire entières 20 minutes dans une casserole d'eau froide salée portée à ébullition.
     Équeuter les 200 g de haricots verts et les ajouter dans la casserole pour les 8 dernières minutes.
     En même temps, cuire les 4 œufs 10 minutes dans une autre casserole d'eau bouillante, puis les refroidir dans de l'eau froide et les écaler.
     Égoutter pommes de terre et haricots. Laisser tiédir les pommes de terre, les peler et les couper en rondelles d'1 cm. Couper les haricots en deux.
     Couper les 2 tomates en quartiers et les œufs en quatre. Laver et essorer la demi-salade.
     Vinaigrette : 1 c. à s. de vinaigre de vin, 3 c. à s. d'huile d'olive et une pincée de sel.
     Disposer la salade dans un grand plat, puis les pommes de terre, les haricots, les tomates, le thon égoutté émietté, les œufs et 30 g d'olives noires. Arroser de vinaigrette au moment de servir.`,
  ),
  recipe(
    'Curry de crevettes léger & riz',
    '🍛 plat poisson 25 facile 2 poele,casserole 2 fit',
    'Crevette 350, Lait de coco 150, Tomates concassées 1, Épinard frais 100, Oignon 1, Curry, Riz 160, Coriandre 1, Huile de tournesol, Sel',
    `Cuire 160 g de riz dans une grande casserole d'eau bouillante salée, puis l'égoutter.
     Éplucher l'oignon et l'émincer en fines demi-lunes. Décortiquer les 350 g de crevettes si besoin et retirer le filament noir du dos.
     Chauffer 1 c. à s. d'huile dans une poêle à feu moyen et faire revenir l'oignon 3 minutes jusqu'à ce qu'il soit translucide.
     Ajouter 2 c. à c. de curry et remuer 30 secondes.
     Verser la boîte de tomates concassées et 150 ml de lait de coco, saler et laisser mijoter 8 minutes : la sauce épaissit.
     Ajouter les crevettes et les 100 g d'épinards et cuire 4 minutes : les crevettes deviennent roses et les épinards tombent.
     Servir sur le riz, parsemé de feuilles de coriandre ciselées.`,
  ),
  recipe(
    'Sardines, œufs durs, pommes de terre & tomates',
    '🐟 plat poisson 25 facile 1 casserole 2 fit',
    'Sardines en boîte 2, Œuf 4, Pomme de terre 500, Tomate 3, Oignon rouge 0.5, Persil 1, Citron 1, Huile d\'olive, Sel',
    `Laver les 500 g de pommes de terre et les mettre entières dans une grande casserole d'eau froide salée. Porter à ébullition et cuire 20 minutes.
     Ajouter délicatement les 4 œufs dans la même casserole pour les 10 dernières minutes de cuisson.
     Pendant ce temps, couper les 3 tomates en quartiers. Éplucher le demi-oignon rouge et l'émincer en très fines demi-lunes.
     Hacher finement les feuilles de persil. Mélanger les tomates, l'oignon et le persil avec le jus du citron, 2 c. à s. d'huile d'olive et du sel.
     Égoutter. Refroidir les œufs dans de l'eau froide, les écaler et les couper en quartiers. Couper les pommes de terre tièdes en deux.
     Égoutter les 2 boîtes de sardines.
     Servir les pommes de terre tièdes avec la salade de tomates, les œufs et les sardines posées par-dessus.`,
  ),
  recipe(
    'Wrap saumon fumé, fromage frais & crudités',
    '🌯 plat poisson 15 facile 2 sans-cuisson 2 fit',
    'Tortilla de blé 4, Saumon fumé 8, Fromage blanc 150, Concombre 0.5, Roquette 60, Citron 0.5, Aneth 1, Poivre',
    `Ciseler finement l'aneth.
     Mélanger les 150 g de fromage blanc avec l'aneth, le jus du demi-citron et du poivre.
     Couper le demi-concombre en fins bâtonnets de 5 mm, en retirant les graines à la cuillère.
     Rincer et égoutter les 60 g de roquette.
     Étaler une bonne couche de fromage blanc sur chacune des 4 tortillas, en laissant 2 cm de bord.
     Disposer sur le tiers bas de chaque tortilla 2 tranches de saumon fumé, quelques bâtonnets de concombre et de la roquette.
     Replier les côtés vers le centre, puis rouler serré en partant du bas.
     Couper chaque wrap en deux en biais et servir aussitôt (ou les envelopper dans du film pour les emporter).`,
  ),

  // ---------------------------------------------------------------- végé protéiné
  recipe(
    'Dahl de lentilles corail, œufs & riz',
    '🍛 plat vege 30 facile 1 casserole 2 fit',
    'Lentilles corail 160, Œuf 4, Lait de coco 150, Tomates concassées 1, Épinard frais 100, Oignon 1, Curry, Curcuma, Riz 100, Huile de tournesol, Sel',
    `Éplucher l'oignon et le hacher en petits dés de 5 mm.
     Chauffer 1 c. à s. d'huile dans une casserole à feu moyen et faire revenir l'oignon 4 minutes jusqu'à ce qu'il soit translucide.
     Ajouter 1 c. à c. de curry et 1 c. à c. de curcuma et remuer 30 secondes.
     Rincer les 160 g de lentilles corail, puis les ajouter avec la boîte de tomates concassées, 150 ml de lait de coco et 40 cl d'eau. Saler.
     Cuire 20 minutes à feu doux en remuant souvent : les lentilles se défont et le dahl devient crémeux. Ajouter un peu d'eau s'il épaissit trop.
     Pendant ce temps, cuire 100 g de riz dans une casserole d'eau bouillante salée et l'égoutter.
     Cuire les 4 œufs 7 minutes dans une casserole d'eau bouillante, les refroidir dans de l'eau froide et les écaler : le jaune reste fondant.
     Ajouter les 100 g d'épinards au dahl la dernière minute.
     Servir le dahl avec le riz et les œufs coupés en deux posés par-dessus.`,
  ),
  recipe(
    'Omelette protéinée, pommes de terre & salade',
    '🍳 plat vege 25 facile 1 poele 2 fit',
    'Œuf 8, Fromage blanc 150, Pomme de terre 400, Épinard frais 80, Champignon de Paris 150, Salade verte 0.5, Huile d\'olive, Sel, Poivre',
    `Éplucher les 400 g de pommes de terre et les couper en petits dés d'1 cm.
     Chauffer 2 c. à s. d'huile d'olive dans une grande poêle antiadhésive à feu moyen et faire sauter les pommes de terre 15 minutes à couvert, en remuant de temps en temps : elles doivent être dorées et tendres. Saler.
     Pendant ce temps, nettoyer les 150 g de champignons avec un papier humide, couper le bout du pied et les émincer en lamelles de 3 mm.
     Ajouter les champignons aux pommes de terre et cuire 4 minutes, puis les 80 g d'épinards 1 minute jusqu'à ce qu'ils tombent.
     Battre les 8 œufs à la fourchette avec les 150 g de fromage blanc, du sel et du poivre.
     Verser sur la garniture, baisser à feu doux et couvrir. Cuire 8 à 10 minutes : l'omelette doit être prise sur les bords et à peine tremblante au centre.
     Pendant ce temps, laver et essorer la demi-salade et l'assaisonner d'un filet d'huile et de sel.
     Couper l'omelette en parts et servir avec la salade.`,
  ),
  recipe(
    'Chili sin carne protéiné',
    '🌶️ plat vege 40 facile 1 casserole 4 fit',
    'Haricots rouges 2, Lentilles 150, Tofu 300, Tomates concassées 2, Poivron 1, Oignon 1, Cumin, Paprika, Riz 240, Yaourt grec 150, Huile d\'olive, Sel',
    `Éplucher l'oignon et le hacher finement en dés de 3 mm. Épépiner le poivron et le couper en dés d'1 cm.
     Presser les 300 g de tofu entre deux feuilles d'essuie-tout, puis l'émietter à la main en morceaux de la taille d'une viande hachée.
     Rincer 150 g de lentilles sous l'eau froide.
     Chauffer 2 c. à s. d'huile d'olive dans une cocotte à feu moyen-vif. Faire dorer le tofu 6 à 8 minutes en remuant, jusqu'à ce qu'il soit légèrement croustillant.
     Ajouter l'oignon et le poivron, et cuire 5 minutes. Ajouter 1 c. à c. de cumin et 1 c. à c. de paprika, et remuer 1 minute pour libérer les arômes.
     Verser les 2 boîtes de tomates concassées, les lentilles et 50 cl d'eau, puis saler. Porter à ébullition, puis couvrir et mijoter 25 minutes à feu doux en remuant de temps en temps. Ajouter un peu d'eau si ça attache.
     Pendant ce temps, cuire 240 g de riz dans une grande casserole d'eau bouillante salée.
     Rincer les 2 boîtes de haricots rouges et les ajouter 5 minutes avant la fin. Les lentilles doivent être tendres et la sauce épaisse.
     Rectifier le sel et servir sur le riz avec une cuillère de yaourt grec (150 g au total).`,
  ),
  recipe(
    'Tofu sauté, quinoa & légumes verts',
    '🌱 plat vege 25 facile 1 poele,casserole 2 fit',
    'Tofu 400, Quinoa 160, Brocoli 1, Haricot vert 150, Sauce soja 30, Ail 1, Gingembre frais 10, Graines de sésame 15, Huile de tournesol',
    `Rincer 160 g de quinoa et le cuire dans 320 ml d'eau salée, 12 minutes à feu doux et à couvert, puis le laisser gonfler 5 minutes.
     Égoutter les 400 g de tofu, le presser entre deux feuilles d'essuie-tout, puis le couper en cubes de 2 cm.
     Chauffer 1 c. à s. d'huile dans une grande poêle à feu moyen-vif et dorer le tofu 8 minutes en le retournant : toutes les faces doivent être dorées. Le réserver.
     Détacher le brocoli en petits bouquets de 2 cm. Équeuter les 150 g de haricots verts et les couper en deux.
     Éplucher la gousse d'ail et la hacher finement. Gratter la peau des 10 g de gingembre et le râper.
     Dans la poêle, mettre brocoli et haricots avec 5 c. à s. d'eau, couvrir et cuire 5 minutes à feu vif : ils doivent rester croquants.
     Découvrir, ajouter l'ail et le gingembre 1 minute, puis remettre le tofu et verser 30 g de sauce soja. Mélanger 1 minute.
     Servir sur le quinoa, parsemé de 15 g de graines de sésame.`,
  ),
  recipe(
    'Salade de pois chiches, œufs & feta',
    '🥗 plat vege 20 facile 1 casserole 2 fit',
    'Pois chiches 2, Œuf 4, Feta 80, Tomate 2, Concombre 1, Oignon rouge 0.5, Persil 1, Citron 1, Huile d\'olive, Sel',
    `Plonger les 4 œufs dans une casserole d'eau bouillante et les cuire 10 minutes. Les refroidir dans de l'eau froide, les écaler et les couper en quartiers.
     Pendant ce temps, égoutter et rincer les 2 boîtes de pois chiches.
     Couper les 2 tomates en dés d'1 cm. Couper le concombre en deux dans la longueur, retirer les graines à la cuillère et le tailler en dés d'1 cm.
     Éplucher le demi-oignon rouge et l'émincer très finement.
     Hacher finement les feuilles de persil.
     Dans un saladier, mélanger les pois chiches, les tomates, le concombre, l'oignon et le persil avec le jus du citron, 3 c. à s. d'huile d'olive et du sel.
     Émietter les 80 g de feta par-dessus et ajouter les œufs en quartiers au moment de servir.`,
  ),
  recipe(
    'Shakshuka protéinée & pain complet',
    '🍳 plat vege 25 facile 1 poele 2 fit',
    'Œuf 6, Tomates concassées 1, Poivron 1, Oignon 1, Pois chiches 1, Feta 60, Cumin, Pain de campagne 2, Huile d\'olive, Sel',
    `Éplucher l'oignon et l'émincer en fines demi-lunes. Épépiner le poivron et le couper en lanières de 5 mm.
     Chauffer 2 c. à s. d'huile d'olive dans une grande poêle à feu moyen et faire fondre l'oignon et le poivron 8 minutes en remuant : ils doivent être tendres.
     Ajouter 1 c. à c. de cumin et remuer 30 secondes.
     Verser la boîte de tomates concassées. Égoutter et rincer la boîte de pois chiches et l'ajouter. Saler et laisser mijoter 10 minutes à feu doux : la sauce doit épaissir.
     Creuser 6 petits puits dans la sauce avec le dos d'une cuillère et casser un œuf dans chacun.
     Couvrir et cuire 6 minutes à feu doux : les blancs doivent être pris et les jaunes encore coulants.
     Pendant ce temps, griller les 2 tranches de pain.
     Émietter les 60 g de feta sur la poêle et servir directement dans la poêle, avec le pain.`,
  ),
  recipe(
    'Halloumi, quinoa & légumes rôtis',
    '🧀 plat vege 30 facile 2 four,poele,casserole 2 fit',
    'Halloumi 200, Quinoa 160, Courgette 1, Poivron 1, Oignon rouge 1, Pois chiches 1, Citron 1, Huile d\'olive, Sel',
    `Préchauffer le four à 210 °C.
     Couper la courgette en demi-rondelles d'1 cm. Épépiner le poivron et le couper en lanières d'1,5 cm. Éplucher l'oignon rouge et le couper en 8 quartiers.
     Égoutter, rincer et sécher la boîte de pois chiches dans un torchon.
     Étaler légumes et pois chiches sur une plaque, arroser de 2 c. à s. d'huile d'olive, saler et rôtir 25 minutes en remuant à mi-cuisson : les légumes doivent être tendres et dorés.
     Pendant ce temps, rincer 160 g de quinoa et le cuire dans 320 ml d'eau salée, 12 minutes à feu doux et à couvert.
     Couper les 200 g d'halloumi en tranches d'1 cm.
     Les griller 2 minutes par face dans une poêle chaude sans matière grasse, à feu moyen-vif : elles doivent être dorées et marquées.
     Mélanger le quinoa et les légumes rôtis avec le jus du citron, répartir dans les assiettes et poser l'halloumi par-dessus. Servir aussitôt, il durcit en refroidissant.`,
  ),
  recipe(
    'Pâtes aux lentilles, épinards & ricotta',
    '🍝 plat vege 25 facile 1 casserole 2 fit',
    'Penne 160, Lentilles corail 120, Épinard frais 120, Ricotta 200, Parmesan 30, Ail 1, Citron 0.5, Huile d\'olive, Sel',
    `Porter une grande casserole d'eau à ébullition et la saler.
     Rincer les 120 g de lentilles corail. Plonger les 160 g de penne et les lentilles ensemble dans l'eau bouillante et cuire le temps indiqué pour les pâtes (les lentilles corail cuisent en 10 minutes environ).
     Pendant ce temps, éplucher la gousse d'ail et la râper très finement. Râper le zeste du demi-citron et presser son jus.
     Garder une tasse d'eau de cuisson, puis égoutter pâtes et lentilles.
     Remettre dans la casserole sur feu doux avec les 120 g d'épinards et remuer 1 minute jusqu'à ce qu'ils tombent.
     Ajouter les 200 g de ricotta, l'ail, le zeste et le jus de citron, et 3 à 4 c. à s. d'eau de cuisson. Mélanger jusqu'à obtenir une sauce crémeuse qui enrobe les pâtes.
     Saler, ajouter un filet d'huile d'olive et servir avec 30 g de parmesan râpé.`,
  ),
]
