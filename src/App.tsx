import { useState, useMemo } from "react";
import { Search, Utensils, BookOpen, Info, X, Plus, Minus, ChevronRight, Coffee, Sandwich, Cookie, Moon, ArrowUpDown, AlertCircle, Trash2 } from "lucide-react";

// === GROUPES CIQUAL ===
const G = {
  Cer: "Pains & céréales", Leg: "Légumes", Fru: "Fruits & graines",
  PrL: "Produits laitiers", VPO: "Viandes, poissons, œufs", MaG: "Matières grasses",
  Suc: "Produits sucrés", Boi: "Boissons", Pla: "Plats composés", Inf: "Aliments infantiles",
};

// === DONNÉES ALIMENTAIRES (inspirées table Ciqual / ANSES) ===
// [code, nom, grp, sous-grp, kcal, glucides, sucres, fibres, prot, lipides, sel, portion_g, portion_libellé]
const F = [
  // PAINS & CÉRÉALES
  ["25036","Baguette","Cer","Pain",274,54,2.1,3.5,9,1.3,1.3,30,"tranche"],
  ["25500","Pain complet","Cer","Pain",244,42,2.5,7,9,1.4,1.2,30,"tranche"],
  ["25060","Pain de mie","Cer","Pain",277,51,4.5,3,8.5,3.5,1.2,25,"tranche"],
  ["25055","Pain de mie complet","Cer","Pain",260,44,3.5,6.5,9,4,1.2,25,"tranche"],
  ["25008","Pain au levain","Cer","Pain",265,52,1.5,3.8,8.5,1.1,1.3,30,"tranche"],
  ["25058","Pain aux céréales","Cer","Pain",265,45,3,5,9.5,4,1.1,30,"tranche"],
  ["25502","Pain de campagne","Cer","Pain",265,52,1.8,3.5,8.5,1.3,1.3,30,"tranche"],
  ["25022","Pain pita","Cer","Pain",292,55,1.4,2.3,9.4,1.6,1.3,60,"unité"],
  ["25068","Bagel nature","Cer","Pain",275,53,3,2.4,10,1.7,1.2,90,"unité"],
  ["25021","Brioche","Cer","Viennoiserie",372,48,9,1.9,7,16,0.7,40,"tranche"],
  ["25040","Croissant","Cer","Viennoiserie",406,45,7,1.9,8,21,0.9,60,"unité"],
  ["25042","Pain au chocolat","Cer","Viennoiserie",412,46,12,1.8,7,22,0.7,80,"unité"],
  ["25041","Chausson aux pommes","Cer","Viennoiserie",345,40,17,2,5,18,0.6,75,"unité"],
  ["25164","Madeleine","Cer","Pâtisserie",413,50,28,1.5,6,21,0.6,25,"unité"],
  ["25168","Gaufre","Cer","Pâtisserie",380,45,16,1.5,7,19,0.7,60,"unité"],
  ["25167","Crêpe nature","Cer","Pâtisserie",188,32,5,1.3,6,4,0.6,60,"unité"],
  ["25072","Biscotte","Cer","Pain grillé",398,75,5.5,4,11,5.5,1.7,10,"biscotte"],
  ["24014","Petit-beurre","Cer","Biscuit",444,73,21,2.5,7,13,0.6,8,"biscuit"],
  ["24010","Sablé","Cer","Biscuit",480,67,25,2,6,21,0.5,10,"biscuit"],
  ["24025","Spéculoos","Cer","Biscuit",478,72,38,1.5,6,18,0.7,6,"biscuit"],
  ["24021","Cookie chocolat","Cer","Biscuit",492,60,32,2.5,6,25,0.6,15,"biscuit"],
  ["25401","Corn flakes","Cer","Céréales pdj",376,84,8,3,7,0.9,1.3,30,"bol"],
  ["25420","Muesli","Cer","Céréales pdj",362,60,18,7,10,7,0.4,40,"portion"],
  ["25419","Granola","Cer","Céréales pdj",442,65,20,6,9,16,0.4,40,"portion"],
  ["25408","Céréales chocolatées","Cer","Céréales pdj",385,75,30,5,7,4,0.6,30,"bol"],
  ["25409","Riz soufflé sucré","Cer","Céréales pdj",385,87,9,2.3,6,1.4,1.2,30,"bol"],
  ["9410","Flocons d'avoine","Cer","Céréales pdj",380,60,1,9,13,7,0.02,40,"portion"],
  ["9810","Riz blanc cuit","Cer","Riz",128,28,0.1,1.1,2.6,0.3,0.01,150,"assiette"],
  ["9811","Riz complet cuit","Cer","Riz",114,23,0.5,2.5,2.6,0.9,0.01,150,"assiette"],
  ["9809","Riz basmati cuit","Cer","Riz",130,28,0.1,1,3,0.4,0.01,150,"assiette"],
  ["9853","Pâtes cuites","Cer","Pâtes",136,28,1,1.8,5,0.9,0.01,200,"assiette"],
  ["9855","Pâtes complètes cuites","Cer","Pâtes",129,25,0.9,3.3,5,1.1,0.01,200,"assiette"],
  ["9803","Spaghetti cuit","Cer","Pâtes",130,27,1,1.8,5,0.9,0.01,200,"assiette"],
  ["9870","Quinoa cuit","Cer","Céréales",120,21,0.9,2.8,4.4,1.9,0.01,150,"portion"],
  ["9871","Boulgour cuit","Cer","Céréales",112,23,0.4,4,3.1,0.2,0.01,150,"portion"],
  ["9879","Semoule cuite","Cer","Céréales",112,25,0.3,1.7,3.7,0.3,0.01,150,"portion"],
  ["9880","Couscous cuit","Cer","Céréales",112,24,0.3,1.4,3.8,0.6,0.01,150,"portion"],
  ["9881","Polenta cuite","Cer","Céréales",75,18,0.1,1.3,1.5,0.3,0.01,150,"portion"],
  ["20034","Pomme de terre vapeur","Cer","Tubercule",78,17,0.7,1.5,2,0.1,0.01,100,"moyenne"],
  ["20036","Pomme de terre au four","Cer","Tubercule",94,21,1,2,2.5,0.1,0.01,150,"unité"],
  ["20532","Purée nature","Cer","Tubercule",70,15,1,1.6,1.8,0.2,0.4,150,"portion"],
  ["20534","Frites","Cer","Tubercule",303,35,0.5,4,4,16,0.5,100,"portion"],
  ["9851","Gnocchi cuit","Cer","Pâtes",147,25,0.5,1.5,4,3.5,0.4,200,"portion"],
  // LÉGUMES
  ["20009","Tomate","Leg","Frais",17,2.7,2.6,1.2,0.9,0.3,0.01,100,"moyenne"],
  ["20064","Concombre","Leg","Frais",10,1.7,1.5,0.7,0.7,0.2,0.01,100,"portion"],
  ["20040","Salade verte","Leg","Frais",17,1.5,1.2,1.3,1.2,0.3,0.02,40,"bol"],
  ["20054","Carotte crue","Leg","Frais",36,6.8,4.7,3,0.8,0.2,0.04,80,"moyenne"],
  ["20057","Carotte cuite","Leg","Cuit",26,5.6,3.7,2.6,0.6,0.2,0.06,100,"portion"],
  ["20020","Courgette cuite","Leg","Cuit",16,2.6,1.7,1.1,1.1,0.4,0.01,150,"portion"],
  ["20012","Aubergine cuite","Leg","Cuit",24,3.5,2,2,0.9,0.3,0.01,150,"portion"],
  ["20055","Poivron rouge","Leg","Frais",31,4.3,3.9,1.8,1.1,0.4,0.01,100,"portion"],
  ["20013","Brocoli cuit","Leg","Cuit",30,3.5,1.8,3,2.8,0.7,0.04,150,"portion"],
  ["20029","Chou-fleur cuit","Leg","Cuit",22,2.4,2,2.4,1.5,0.4,0.04,150,"portion"],
  ["20070","Épinards cuits","Leg","Cuit",22,1,0.5,2.8,2.9,0.4,0.2,150,"portion"],
  ["20049","Haricots verts cuits","Leg","Cuit",24,4,2,3.5,1.6,0.2,0.01,150,"portion"],
  ["20141","Petits pois cuits","Leg","Légumineuse",73,14,4,4.5,5,0.4,0.01,100,"portion"],
  ["20142","Maïs en conserve","Leg","Conserve",105,19,3.3,3.5,2.8,1.2,0.5,100,"portion"],
  ["20053","Betterave cuite","Leg","Cuit",45,8.5,8,2.8,1.7,0.2,0.13,80,"portion"],
  ["20086","Poireau cuit","Leg","Cuit",30,3.5,2.2,2.5,1.7,0.4,0.01,150,"portion"],
  ["20109","Oignon","Leg","Frais",36,7.3,5.8,1.6,1.2,0.2,0.01,30,"portion"],
  ["20011","Champignon de Paris","Leg","Frais",26,0.5,0.3,2.5,3.5,0.5,0.01,80,"portion"],
  ["20104","Avocat","Leg","Frais",169,1.8,0.5,6.7,2,15.4,0.01,80,"demi-fruit"],
  ["20525","Olive verte","Leg","Conserve",146,1.5,0.5,3.3,1.4,15,4.2,30,"portion"],
  ["20140","Patate douce cuite","Leg","Tubercule",86,17,5,2.6,1.5,0.1,0.04,150,"portion"],
  ["20139","Potiron cuit","Leg","Cuit",26,4.5,3.5,2.4,1.4,0.1,0.01,150,"portion"],
  ["20066","Ratatouille","Leg","Plat",90,4.5,4,2,1.4,7,0.7,200,"portion"],
  // FRUITS & GRAINES
  ["13005","Pomme","Fru","Frais",54,12,11,1.7,0.3,0.2,0.01,150,"moyenne"],
  ["13006","Poire","Fru","Frais",58,11,10,3.1,0.4,0.1,0.01,150,"moyenne"],
  ["13002","Banane","Fru","Frais",94,21,17,2.6,1.2,0.4,0.01,120,"moyenne"],
  ["13001","Orange","Fru","Frais",44,8.7,8.5,2,1,0.1,0.01,150,"moyenne"],
  ["13029","Clémentine","Fru","Frais",46,9.5,9,1.6,0.9,0.1,0.01,80,"unité"],
  ["13028","Mandarine","Fru","Frais",45,9.3,9,1.7,0.8,0.1,0.01,80,"unité"],
  ["13020","Citron","Fru","Frais",34,2.5,2.5,2.2,0.8,0.3,0.01,80,"unité"],
  ["13021","Pamplemousse","Fru","Frais",42,7,7,1.6,0.7,0.1,0.01,200,"demi-fruit"],
  ["13031","Fraise","Fru","Frais",32,5.5,5.4,2,0.7,0.4,0.01,100,"portion"],
  ["13032","Framboise","Fru","Frais",43,4.5,4.4,6.7,1.2,0.7,0.01,100,"portion"],
  ["13033","Myrtille","Fru","Frais",60,11,10,3.6,0.8,0.3,0.01,100,"portion"],
  ["13039","Cassis","Fru","Frais",51,11,11,3.5,1.4,0.5,0.01,100,"portion"],
  ["13035","Cerise","Fru","Frais",59,12.8,12,1.5,1.1,0.4,0.01,100,"portion"],
  ["13036","Raisin","Fru","Frais",73,16,15,1.4,0.7,0.4,0.01,100,"portion"],
  ["13013","Pêche","Fru","Frais",41,8.7,7.7,1.5,0.9,0.3,0.01,130,"moyenne"],
  ["13015","Abricot","Fru","Frais",48,9,8.5,2,0.8,0.4,0.01,50,"unité"],
  ["13014","Prune","Fru","Frais",46,10,10,1.5,0.7,0.2,0.01,80,"unité"],
  ["13030","Kiwi","Fru","Frais",58,9.5,9,3,1.1,0.5,0.01,80,"moyen"],
  ["13042","Mangue","Fru","Frais",64,14,13,1.6,0.8,0.4,0.01,150,"portion"],
  ["13037","Ananas","Fru","Frais",53,11,10,1.4,0.5,0.1,0.01,150,"portion"],
  ["13017","Melon","Fru","Frais",35,8,7.5,0.9,0.7,0.2,0.02,150,"portion"],
  ["13018","Pastèque","Fru","Frais",30,7,6.5,0.4,0.6,0.2,0.01,200,"portion"],
  ["13044","Datte","Fru","Sec",287,75,69,7,2.3,0.4,0.02,20,"3 pièces"],
  ["13045","Figue sèche","Fru","Sec",269,60,52,9.8,3.6,1,0.04,30,"3 pièces"],
  ["13046","Pruneau","Fru","Sec",237,38,37,7,2.2,0.4,0.01,30,"3 pièces"],
  ["13050","Raisin sec","Fru","Sec",302,65,60,4,3,0.5,0.05,30,"poignée"],
  ["13048","Abricot sec","Fru","Sec",233,53,49,7.5,3.7,0.5,0.04,30,"poignée"],
  ["13070","Amande","Fru","Oléagineux",624,8,4,12,21,53,0.001,30,"poignée"],
  ["13072","Noix","Fru","Oléagineux",698,14,2.6,6,15,65,0.01,30,"poignée"],
  ["13075","Noisette","Fru","Oléagineux",660,17,4.3,9.7,15,61,0.001,30,"poignée"],
  ["13080","Cacahuète","Fru","Oléagineux",605,16,4,8,26,49,0.01,30,"poignée"],
  ["13076","Pistache","Fru","Oléagineux",593,28,7.7,10.6,21,45,0.7,30,"poignée"],
  ["13510","Compote pomme sans sucre","Fru","Préparé",43,10,9.7,1.3,0.3,0.1,0.01,90,"gourde"],
  ["13511","Compote pomme sucrée","Fru","Préparé",76,18,17,1.5,0.3,0.1,0.01,90,"gourde"],
  ["13512","Compote multifruits sans sucre","Fru","Préparé",51,11,11,1.3,0.4,0.1,0.01,90,"gourde"],
  // PRODUITS LAITIERS
  ["19010","Lait entier","PrL","Lait",65,4.8,4.8,0,3.2,3.6,0.1,200,"verre"],
  ["19011","Lait demi-écrémé","PrL","Lait",46,4.9,4.9,0,3.3,1.6,0.1,200,"verre"],
  ["19012","Lait écrémé","PrL","Lait",35,5,5,0,3.4,0.1,0.1,200,"verre"],
  ["19045","Lait de croissance","PrL","Lait",65,7.5,7.4,0,1.7,2.8,0.07,200,"biberon"],
  ["19056","Boisson au soja nature","PrL","Végétal",38,2.5,1,0.5,3.6,2.1,0.1,200,"verre"],
  ["19058","Boisson aux amandes","PrL","Végétal",30,6,5,0.4,0.5,1.1,0.1,200,"verre"],
  ["19023","Yaourt nature","PrL","Yaourt",58,4.6,4.6,0,4.1,3,0.13,125,"pot"],
  ["19025","Yaourt brassé sucré","PrL","Yaourt",91,13.5,13,0,4,2.4,0.13,125,"pot"],
  ["19026","Yaourt grec nature","PrL","Yaourt",96,4,4,0,6.5,6.5,0.1,125,"pot"],
  ["19027","Yaourt aux fruits sucré","PrL","Yaourt",98,14,13.5,0.3,3.5,2.7,0.1,125,"pot"],
  ["19028","Yaourt à boire","PrL","Yaourt",73,12,11.5,0,2.8,1.5,0.1,180,"bouteille"],
  ["19031","Petit suisse nature","PrL","Frais",98,3.2,3.2,0,9.6,5.5,0.04,60,"pot"],
  ["19032","Petit suisse aux fruits","PrL","Frais",112,12,11,0.3,7,4,0.04,60,"pot"],
  ["19033","Fromage blanc 0%","PrL","Frais",47,4.3,4.3,0,7.5,0.1,0.05,100,"portion"],
  ["19034","Fromage blanc 20%","PrL","Frais",81,4,4,0,7,4,0.05,100,"portion"],
  ["19036","Faisselle","PrL","Frais",73,3.5,3.5,0,7,4,0.05,100,"portion"],
  ["19101","Emmental","PrL","Pâte cuite",380,0.1,0.1,0,28,29,0.7,30,"portion"],
  ["19102","Comté","PrL","Pâte cuite",413,0.5,0.5,0,28,33,0.6,30,"portion"],
  ["19103","Camembert","PrL","Pâte molle",281,0.2,0.2,0,20,22,1.6,30,"portion"],
  ["19108","Mozzarella","PrL","Pâte filée",254,1.4,1,0,18,19.5,0.7,30,"portion"],
  ["19110","Chèvre frais","PrL","Frais",206,1,1,0,17,15,0.9,30,"portion"],
  // VIANDES, POISSONS, ŒUFS
  ["28000","Bœuf cuit","VPO","Viande rouge",240,0,0,0,28,14,0.07,100,"portion"],
  ["28010","Steak haché 15% MG","VPO","Viande rouge",212,0,0,0,21,15,0.1,100,"portion"],
  ["28050","Porc côte cuite","VPO","Viande blanche",242,0,0,0,28,14,0.08,100,"portion"],
  ["28100","Jambon blanc","VPO","Charcuterie",105,0.5,0.5,0,21,2,2.2,40,"tranche"],
  ["28105","Jambon cru","VPO","Charcuterie",224,0.5,0.5,0,29,12,5,30,"tranche"],
  ["28107","Saucisson sec","VPO","Charcuterie",455,1,0.5,0,24,40,4.7,30,"portion"],
  ["28200","Poulet rôti","VPO","Volaille",178,0,0,0,28,7,0.1,100,"portion"],
  ["28210","Dinde escalope","VPO","Volaille",141,0,0,0,32,1.3,0.08,100,"portion"],
  ["22000","Œuf dur","VPO","Œuf",145,0.6,0.6,0,12,10,0.5,60,"unité"],
  ["22005","Omelette nature","VPO","Œuf",170,1,0.6,0,12.5,13,0.5,120,"portion"],
  ["26000","Saumon cuit","VPO","Poisson gras",206,0,0,0,21,13,0.1,100,"portion"],
  ["26010","Thon nature","VPO","Poisson",128,0,0,0,29,1.3,0.5,80,"boîte"],
  ["26020","Cabillaud cuit","VPO","Poisson maigre",81,0,0,0,18.5,0.7,0.2,100,"portion"],
  ["26030","Sardine à l'huile","VPO","Poisson gras",215,0,0,0,24,13,0.8,80,"boîte"],
  ["26100","Crevette cuite","VPO","Fruit de mer",106,0.5,0,0,23,1.4,1.7,80,"portion"],
  ["28300","Nuggets de poulet","VPO","Préparé",260,15,1,1,15,16,1.2,80,"4 pces"],
  ["26300","Poisson pané","VPO","Préparé",217,17,1,1,14,11,0.9,100,"portion"],
  // MATIÈRES GRASSES
  ["16001","Beurre doux","MaG","Beurre",749,0.7,0.7,0,0.8,82,0.02,10,"noix"],
  ["16010","Margarine","MaG","Margarine",648,0.8,0.5,0,0.2,72,1,10,"noix"],
  ["17000","Huile d'olive","MaG","Huile",899,0,0,0,0,99.9,0,10,"cuillère"],
  ["17005","Huile de tournesol","MaG","Huile",899,0,0,0,0,99.9,0,10,"cuillère"],
  ["16020","Mayonnaise","MaG","Sauce",680,2,2,0,1.4,73,1,15,"cuillère"],
  ["19450","Crème fraîche 30%","MaG","Crème",295,3,3,0,2.4,30,0.07,30,"portion"],
  // PRODUITS SUCRÉS
  ["31016","Sucre blanc","Suc","Sucre",398,99.7,99.7,0,0,0,0.01,5,"morceau"],
  ["31020","Miel","Suc","Sirop",327,80,79,0.2,0.4,0,0.01,15,"cuillère"],
  ["31025","Sirop d'érable","Suc","Sirop",260,60,60,0,0.04,0.06,0.01,20,"cuillère"],
  ["31030","Confiture de fraise","Suc","Confiture",251,60,60,1,0.3,0.1,0.02,20,"cuillère"],
  ["31031","Confiture d'abricot","Suc","Confiture",251,60,59,1,0.3,0.1,0.02,20,"cuillère"],
  ["31040","Pâte à tartiner chocolat","Suc","Pâte à tartiner",542,58,55,3,7,29,0.1,20,"cuillère"],
  ["31050","Chocolat noir 70%","Suc","Chocolat",560,30,28,7,8,42,0.01,10,"2 carrés"],
  ["31052","Chocolat au lait","Suc","Chocolat",544,55,53,2.5,7,32,0.1,10,"2 carrés"],
  ["31053","Chocolat blanc","Suc","Chocolat",557,60,58,0,7,33,0.1,10,"2 carrés"],
  ["31060","Cacao en poudre sucré","Suc","Chocolat",380,80,75,4,7,4,0.4,15,"cuillère"],
  ["31070","Bonbons gélifiés","Suc","Confiserie",345,77,55,0,6,0,0.03,15,"poignée"],
  ["31080","Glace vanille","Suc","Glace",220,25,24,0,3.5,12,0.1,60,"boule"],
  ["31081","Glace chocolat","Suc","Glace",230,28,26,1,3.7,12,0.1,60,"boule"],
  ["31082","Sorbet citron","Suc","Glace",130,30,30,0,0.4,0.1,0.02,60,"boule"],
  ["25180","Gâteau au chocolat","Suc","Pâtisserie",405,50,33,2,5.5,22,0.4,80,"part"],
  ["25181","Gâteau au yaourt","Suc","Pâtisserie",340,40,25,1,6,18,0.5,80,"part"],
  ["25182","Tarte aux pommes","Suc","Pâtisserie",230,30,16,1.7,3,11,0.3,120,"part"],
  ["25183","Éclair au chocolat","Suc","Pâtisserie",278,40,22,1,5,12,0.4,80,"unité"],
  ["25185","Macaron","Suc","Pâtisserie",460,65,55,2.5,7,20,0.1,15,"unité"],
  // BOISSONS
  ["18000","Eau plate","Boi","Eau",0,0,0,0,0,0,0.01,250,"verre"],
  ["18002","Eau gazeuse","Boi","Eau",0,0,0,0,0,0,0.04,250,"verre"],
  ["18020","Jus d'orange pressé","Boi","Jus de fruit",46,10,10,0.2,0.7,0.2,0.01,200,"verre"],
  ["18022","Jus de pomme","Boi","Jus de fruit",47,11,11,0.2,0.1,0.1,0.01,200,"verre"],
  ["18023","Jus de raisin","Boi","Jus de fruit",70,16,16,0.2,0.4,0.2,0.01,200,"verre"],
  ["18024","Jus multifruits","Boi","Jus de fruit",47,11,11,0.2,0.4,0.1,0.01,200,"verre"],
  ["18030","Coca-Cola","Boi","Soda",42,10.6,10.6,0,0,0,0.01,330,"canette"],
  ["18031","Coca-Cola Zéro","Boi","Soda",0.3,0,0,0,0,0,0.02,330,"canette"],
  ["18032","Limonade","Boi","Soda",43,10.5,10.5,0,0,0,0.01,250,"verre"],
  ["18040","Sirop dilué","Boi","Sirop",30,7,7,0,0,0,0.01,200,"verre"],
  ["18050","Café noir","Boi","Boisson chaude",2,0.1,0,0,0.1,0,0.01,100,"tasse"],
  ["18051","Thé nature","Boi","Boisson chaude",1,0,0,0,0,0,0.01,200,"tasse"],
  ["18053","Chocolat chaud","Boi","Boisson chaude",90,12,11,1,3.5,3,0.1,200,"tasse"],
  // PLATS COMPOSÉS
  ["25600","Pizza margherita","Pla","Pizza",240,28,3,2,11,9,1.2,200,"part"],
  ["25601","Pizza 4 fromages","Pla","Pizza",265,27,3,2,12,12,1.3,200,"part"],
  ["25603","Quiche lorraine","Pla","Quiche",290,20,1.5,1.2,11,18,1.1,150,"part"],
  ["25604","Lasagnes","Pla","Pâtes",150,12,3,1.5,8,7,0.7,250,"part"],
  ["25605","Hachis parmentier","Pla","Plat",130,12,2,1.5,7,5,0.7,250,"part"],
  ["25607","Couscous royal","Pla","Plat",160,18,2,2,9,5,0.7,300,"portion"],
  ["25608","Burger","Pla","Sandwich",250,22,4,1.5,14,12,1.1,200,"unité"],
  ["25609","Sandwich jambon-beurre","Pla","Sandwich",240,35,2,2,9,8,1.5,150,"unité"],
  ["25610","Croque-monsieur","Pla","Sandwich",295,30,2.5,2,14,13,1.3,150,"unité"],
  ["25613","Sushi (6 pces)","Pla","Plat",170,30,1,0.5,5,2,0.8,150,"6 pces"],
  ["25614","Maki saumon (6 pces)","Pla","Plat",150,28,0.8,0.5,4,1.5,0.7,140,"6 pces"],
  ["25615","Salade composée","Pla","Salade",95,8,4,3,4,5,0.6,250,"portion"],
  ["25620","Soupe de légumes","Pla","Soupe",40,5,3,1.2,1.5,1.5,0.8,250,"bol"],
  ["25625","Crêpe chocolat","Pla","Sucré",260,35,18,1,5,11,0.6,80,"unité"],
  ["25626","Crêpe jambon-fromage","Pla","Salé",225,18,2,1,12,12,1,150,"unité"],
  // ALIMENTS INFANTILES
  ["30000","Petit pot légumes 6 mois","Inf","Légumes",45,7,2,1.4,1.3,1.2,0.04,130,"pot"],
  ["30001","Petit pot légumes-viande","Inf","Avec viande",80,7,2,1.5,4.5,3.8,0.1,200,"pot"],
  ["30002","Petit pot fruits","Inf","Fruits",65,12,11,1.5,0.5,0.3,0.01,130,"pot"],
  ["30010","Compote bébé sans sucre","Inf","Fruits",45,11,10,1.4,0.3,0.1,0.01,100,"gourde"],
  ["30015","Yaourt bébé aux fruits","Inf","Laitier",90,11,10,0.3,3,3.5,0.05,100,"pot"],
  ["30020","Céréales infantiles","Inf","Céréales",420,80,15,4,11,3,0.1,30,"portion"],
  ["30030","Lait infantile 1er âge","Inf","Lait",66,7.5,7.5,0,1.2,3.6,0.05,90,"biberon"],
  ["30031","Lait infantile 2e âge","Inf","Lait",68,8,8,0,1.4,3,0.07,210,"biberon"],
];

const AGES = [
  { id: "1-3", label: "1 à 3 ans", min: 110, max: 150 },
  { id: "4-6", label: "4 à 6 ans", min: 145, max: 190 },
  { id: "7-10", label: "7 à 10 ans", min: 190, max: 250 },
  { id: "11-14", label: "11 à 14 ans", min: 245, max: 300 },
  { id: "15-17", label: "15 à 17 ans", min: 280, max: 350 },
  { id: "adult", label: "Adulte", min: 225, max: 310 },
];

const EQUIV = [
  { qty: 20, items: [
    { f: "Pomme", p: "1 petite (130 g)" },
    { f: "Pain blanc", p: "1 tranche (40 g)" },
    { f: "Pâtes cuites", p: "½ assiette (80 g)" },
    { f: "Riz cuit", p: "4 c. à soupe (70 g)" },
    { f: "Yaourt aux fruits", p: "1 pot (125 g)" },
    { f: "Banane", p: "1 petite (90 g)" },
    { f: "Sucre", p: "4 morceaux (20 g)" },
    { f: "Compote sans sucre", p: "2 gourdes (170 g)" },
  ]},
];

const MTYPES = [
  { id: "breakfast", label: "Petit-déjeuner", icon: Coffee },
  { id: "lunch", label: "Déjeuner", icon: Sandwich },
  { id: "snack", label: "Goûter", icon: Cookie },
  { id: "dinner", label: "Dîner", icon: Moon },
];

const C = {
  bg: '#FAF6F0', card: '#FFFFFF', border: '#E8DFD3', borderSoft: '#F0E8DC',
  textDark: '#2D2620', textBody: '#4A3F36', textMuted: '#8A7B6D',
  accent: '#B89968', accentDark: '#8B6F47', accentLight: '#D9C19C',
  softBg: '#F5EFE5', alert: '#A85C38',
};

const groups = ["Tous", ...Object.values(G)];

const foods = F.map((f, i) => ({
  id: i + 1, code: f[0], name: f[1], group: G[f[2]], subgroup: f[3],
  energy: f[4], carbs: f[5], sugars: f[6], fibers: f[7],
  proteins: f[8], lipids: f[9], salt: f[10],
  portionWeight: f[11], portionLabel: f[12],
}));

const VIEWS = [
  { id: 'search', label: 'Rechercher', icon: Search },
  { id: 'meals', label: 'Mes repas', icon: Utensils },
  { id: 'reference', label: 'Référentiels', icon: BookOpen },
  { id: 'about', label: 'À propos', icon: Info },
];

export default function App() {
  const [view, setView] = useState('search');
  const [q, setQ] = useState('');
  const [grp, setGrp] = useState('Tous');
  const [sort, setSort] = useState('alpha');
  const [sel, setSel] = useState(null);
  const [pg, setPg] = useState(0);
  const [meals, setMeals] = useState({ breakfast: [], lunch: [], snack: [], dinner: [] });
  const [mtab, setMtab] = useState('breakfast');
  const [age, setAge] = useState('7-10');
  const [addedTo, setAddedTo] = useState(null);
  const [ageOpen, setAgeOpen] = useState(false);

  const ageRef = AGES.find(a => a.id === age);

  const filtered = useMemo(() => {
    let r = foods.filter(f => {
      const ms = f.name.toLowerCase().includes(q.toLowerCase());
      const mg = grp === 'Tous' || f.group === grp;
      return ms && mg;
    });
    if (sort === 'alpha') r.sort((a, b) => a.name.localeCompare(b.name));
    else if (sort === 'carbs_desc') r.sort((a, b) => b.carbs - a.carbs);
    else if (sort === 'carbs_asc') r.sort((a, b) => a.carbs - b.carbs);
    return r;
  }, [q, grp, sort]);

  const openFood = (f) => { setSel(f); setPg(f.portionWeight); setAddedTo(null); };
  const closeFood = () => { setSel(null); setPg(0); setAddedTo(null); };

  const addToMeal = (mealId) => {
    if (!sel) return;
    setMeals(prev => ({
      ...prev,
      [mealId]: [...prev[mealId], { ...sel, weight: pg, instanceId: Date.now() + Math.random() }],
    }));
    setAddedTo(mealId);
    setTimeout(() => { closeFood(); }, 900);
  };

  const removeItem = (mealId, instanceId) => {
    setMeals(prev => ({ ...prev, [mealId]: prev[mealId].filter(it => it.instanceId !== instanceId) }));
  };
  const updateItem = (mealId, instanceId, weight) => {
    setMeals(prev => ({ ...prev, [mealId]: prev[mealId].map(it => it.instanceId === instanceId ? { ...it, weight: Math.max(0, Math.round(weight)) } : it) }));
  };
  const clearMeal = (mealId) => setMeals(prev => ({ ...prev, [mealId]: [] }));

  const mealCarbs = (mealId) => meals[mealId].reduce((s, it) => s + (it.carbs * it.weight / 100), 0);
  const mealKcal = (mealId) => meals[mealId].reduce((s, it) => s + (it.energy * it.weight / 100), 0);
  const totalDay = MTYPES.reduce((s, m) => s + mealCarbs(m.id), 0);
  const totalKcal = MTYPES.reduce((s, m) => s + mealKcal(m.id), 0);

  // Selected food computed values
  const selVal = sel ? {
    carbs: sel.carbs * pg / 100,
    sugars: sel.sugars * pg / 100,
    fibers: sel.fibers * pg / 100,
    proteins: sel.proteins * pg / 100,
    lipids: sel.lipids * pg / 100,
    salt: sel.salt * pg / 100,
    energy: sel.energy * pg / 100,
  } : null;

  return (
    <div style={{ backgroundColor: C.bg, color: C.textDark }} className="min-h-screen pb-24 md:pb-0">

      {/* Header */}
      <header className="border-b sticky top-0 z-20" style={{ backgroundColor: C.bg, borderColor: C.border }}>
        <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
          <div className="flex items-baseline gap-3">
            <span className="font-serif text-xl tracking-wide" style={{ color: C.textDark }}>GlyDaily</span>
            <span className="text-xs uppercase tracking-[0.25em] hidden sm:inline" style={{ color: C.textMuted }}>Outils</span>
          </div>
          <span className="text-xs italic hidden md:inline" style={{ color: C.textMuted }}>Grandir sans perdre la lumière</span>
        </div>
        {/* Desktop tabs */}
        <div className="hidden md:block border-t" style={{ borderColor: C.border }}>
          <div className="max-w-6xl mx-auto px-5 flex gap-1">
            {VIEWS.map(v => {
              const Icon = v.icon;
              const active = view === v.id;
              return (
                <button key={v.id} onClick={() => setView(v.id)}
                  className="px-5 py-3 text-sm flex items-center gap-2 transition-all relative"
                  style={{ color: active ? C.textDark : C.textMuted }}>
                  <Icon size={15} />
                  <span>{v.label}</span>
                  {active && <span className="absolute bottom-0 left-0 right-0 h-px" style={{ backgroundColor: C.accent }} />}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* === BANDEAU REPÈRE D'ÂGE — étape 1 du parcours pédagogique === */}
      <div className="border-b" style={{ backgroundColor: C.softBg, borderColor: C.border }}>
        <div className="max-w-6xl mx-auto px-5 py-3 flex items-center justify-between gap-3">
          <div className="flex items-baseline gap-2 min-w-0 flex-1 flex-wrap">
            <span className="text-[10px] uppercase tracking-[0.25em] hidden sm:inline" style={{ color: C.textMuted }}>Repère actif</span>
            <span className="font-serif text-base" style={{ color: C.textDark }}>{ageRef.label}</span>
            <span className="text-xs hidden sm:inline" style={{ color: C.textMuted }}>·</span>
            <span className="text-sm" style={{ color: C.textBody }}>{ageRef.min}–{ageRef.max}<span style={{color: C.textMuted}}> g/jour de référence</span></span>
          </div>
          <button onClick={() => setAgeOpen(true)} className="text-xs uppercase tracking-wider shrink-0 underline-offset-4 hover:underline" style={{ color: C.accent }}>
            Changer
          </button>
        </div>
      </div>

      {/* === MODAL CHOIX TRANCHE D'ÂGE === */}
      {ageOpen && (
        <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center" style={{ backgroundColor: 'rgba(45, 38, 32, 0.5)' }} onClick={() => setAgeOpen(false)}>
          <div className="w-full md:w-[520px] md:rounded-sm p-6" style={{ backgroundColor: C.card }} onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-start mb-5">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] mb-2" style={{ color: C.accent }}>Étape pédagogique 1</p>
                <h3 className="font-serif text-2xl" style={{ color: C.textDark }}>Choisir la tranche d'âge</h3>
              </div>
              <button onClick={() => setAgeOpen(false)} className="p-2" style={{ color: C.textMuted }}><X size={20} /></button>
            </div>
            <p className="text-sm leading-relaxed mb-5" style={{ color: C.textBody }}>
              Sélectionner la tranche d'âge fait apparaître le repère glucidique journalier issu des référentiels ANSES et PNNS. Ce repère reste une fourchette de population, jamais une cible personnelle pour votre enfant.
            </p>
            <div className="grid grid-cols-2 gap-2">
              {AGES.map(a => {
                const active = age === a.id;
                return (
                  <button key={a.id} onClick={() => { setAge(a.id); setAgeOpen(false); }}
                    className="py-3 px-3 border transition-all text-left"
                    style={{
                      backgroundColor: active ? C.accentDark : C.card,
                      borderColor: active ? C.accentDark : C.border,
                      color: active ? '#FFFFFF' : C.textDark,
                    }}>
                    <p className="font-serif text-sm leading-tight">{a.label}</p>
                    <p className="text-[10px] mt-1" style={{ color: active ? 'rgba(255,255,255,0.7)' : C.textMuted }}>{a.min}–{a.max} g/jour</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* === SEARCH VIEW === */}
      {view === 'search' && (
        <section className="max-w-6xl mx-auto px-5 py-8">
          <div className="mb-7">
            <p className="text-xs uppercase tracking-[0.3em] mb-3" style={{ color: C.accent }}>Base alimentaire</p>
            <h1 className="font-serif text-3xl mb-3" style={{ color: C.textDark }}>Rechercher un aliment</h1>
            <p className="text-sm leading-relaxed max-w-2xl" style={{ color: C.textBody }}>
              Données issues de la table de composition nutritionnelle Ciqual de l'ANSES (version 2025, 3 484 aliments), enrichie par l'OQALI. Tous les aliments sont génériques, exprimés pour 100 g.
            </p>
          </div>

          <div className="border-l pl-5 py-2 mb-7" style={{ borderColor: C.accent, borderLeftWidth: '2px' }}>
            <p className="text-xs uppercase tracking-[0.25em] mb-2" style={{ color: C.accent }}>Parcours pédagogique en deux temps</p>
            <p className="text-sm leading-relaxed" style={{ color: C.textBody }}>
              <span className="font-serif" style={{ color: C.textDark }}>Étape 1.</span> Vérifier la tranche d'âge dans le bandeau ci-dessus pour afficher le repère glucidique de référence.
              <span className="font-serif ml-1" style={{ color: C.textDark }}>Étape 2.</span> Composer un repas pour observer le cumul de glucides. Aucun calcul d'insuline, aucune cible personnelle.
            </p>
          </div>

          {/* Search bar */}
          <div className="relative mb-5">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: C.textMuted }} />
            <input type="text" value={q} onChange={(e) => setQ(e.target.value)}
              placeholder="Pomme, baguette, yaourt aux fruits…"
              className="w-full pl-12 pr-4 py-4 border focus:outline-none text-base"
              style={{ backgroundColor: C.card, borderColor: C.border, color: C.textDark }} />
          </div>

          {/* Group filter */}
          <div className="flex gap-2 overflow-x-auto pb-3 mb-3 -mx-5 px-5">
            {groups.map(g => {
              const active = grp === g;
              return (
                <button key={g} onClick={() => setGrp(g)}
                  className="px-4 py-2 text-xs uppercase tracking-wider whitespace-nowrap border transition-all"
                  style={{
                    backgroundColor: active ? C.accentDark : 'transparent',
                    color: active ? '#FFFFFF' : C.textBody,
                    borderColor: active ? C.accentDark : C.border,
                  }}>
                  {g}
                </button>
              );
            })}
          </div>

          {/* Sort */}
          <div className="flex justify-between items-center mb-5">
            <p className="text-xs" style={{ color: C.textMuted }}>
              <span style={{ color: C.textDark, fontWeight: 500 }}>{filtered.length}</span> aliment{filtered.length > 1 ? 's' : ''}
            </p>
            <div className="flex items-center gap-2">
              <ArrowUpDown size={13} style={{ color: C.textMuted }} />
              <select value={sort} onChange={(e) => setSort(e.target.value)}
                className="text-xs bg-transparent border-0 focus:outline-none cursor-pointer"
                style={{ color: C.textBody }}>
                <option value="alpha">Ordre alphabétique</option>
                <option value="carbs_desc">Glucides décroissants</option>
                <option value="carbs_asc">Glucides croissants</option>
              </select>
            </div>
          </div>

          {/* Results */}
          {filtered.length === 0 ? (
            <div className="text-center py-16 text-sm" style={{ color: C.textMuted }}>
              Aucun aliment ne correspond à cette recherche.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filtered.map(f => (
                <button key={f.id} onClick={() => openFood(f)}
                  className="text-left p-4 border w-full flex items-center gap-3 transition-all"
                  style={{ backgroundColor: C.card, borderColor: C.border }}>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-2 mb-0.5">
                      <span className="text-[10px] font-mono uppercase tracking-wider" style={{ color: C.textMuted }}>{f.code}</span>
                    </div>
                    <p className="font-serif text-base leading-tight" style={{ color: C.textDark }}>{f.name}</p>
                    <p className="text-xs mt-1 truncate" style={{ color: C.textMuted }}>{f.group} · {f.subgroup}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-serif text-xl leading-none" style={{ color: C.accentDark }}>
                      {f.carbs}<span className="text-xs ml-0.5" style={{ color: C.textMuted }}>g</span>
                    </p>
                    <p className="text-[10px] uppercase tracking-wider mt-1" style={{ color: C.textMuted }}>glucides/100g</p>
                  </div>
                  <ChevronRight size={16} style={{ color: C.textMuted }} className="shrink-0" />
                </button>
              ))}
            </div>
          )}
        </section>
      )}

      {/* === MEALS VIEW === */}
      {view === 'meals' && (
        <section className="max-w-4xl mx-auto px-5 py-8">
          <div className="mb-7">
            <p className="text-xs uppercase tracking-[0.3em] mb-3" style={{ color: C.accent }}>Journée observée</p>
            <h1 className="font-serif text-3xl mb-3" style={{ color: C.textDark }}>Mes repas</h1>
            <p className="text-sm leading-relaxed max-w-2xl" style={{ color: C.textBody }}>
              Composez chaque moment de la journée pour visualiser l'apport glucidique. Outil de lecture uniquement, sans calcul d'insuline.
            </p>
          </div>

          {/* Day total */}
          <div className="border p-7 mb-6" style={{ backgroundColor: C.softBg, borderColor: C.border }}>
            <div className="flex items-baseline justify-between mb-2">
              <p className="text-xs uppercase tracking-[0.25em]" style={{ color: C.textMuted }}>Total glucides — journée</p>
              <p className="text-xs" style={{ color: C.textMuted }}>{totalKcal.toFixed(0)} kcal cumulées</p>
            </div>
            <p className="font-serif text-5xl mb-5" style={{ color: C.textDark }}>
              {totalDay.toFixed(1)}<span className="text-xl ml-2" style={{ color: C.textMuted }}>g</span>
            </p>
            <div className="flex justify-between text-xs mb-2" style={{ color: C.textMuted }}>
              <span>Repère {ageRef.label.toLowerCase()}</span>
              <span>{ageRef.min}–{ageRef.max} g/jour</span>
            </div>
            <div className="h-2 overflow-hidden" style={{ backgroundColor: C.border }}>
              <div className="h-full transition-all duration-700" style={{
                width: `${Math.min(100, (totalDay / ageRef.max) * 100)}%`,
                backgroundColor: C.accent,
              }} />
            </div>
            <div className="grid grid-cols-4 gap-2 mt-5 pt-5 border-t" style={{ borderColor: C.border }}>
              {MTYPES.map(m => {
                const Icon = m.icon;
                const c = mealCarbs(m.id);
                return (
                  <div key={m.id} className="text-center">
                    <Icon size={14} style={{ color: C.accent }} className="mx-auto mb-1.5" />
                    <p className="font-serif text-base" style={{ color: C.textDark }}>{c.toFixed(1)}<span className="text-xs ml-0.5">g</span></p>
                    <p className="text-[10px] uppercase tracking-wider mt-0.5" style={{ color: C.textMuted }}>{m.label}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Meal tabs */}
          <div className="flex gap-1 overflow-x-auto pb-2 mb-5 -mx-5 px-5">
            {MTYPES.map(m => {
              const Icon = m.icon;
              const active = mtab === m.id;
              const count = meals[m.id].length;
              return (
                <button key={m.id} onClick={() => setMtab(m.id)}
                  className="px-4 py-3 text-sm whitespace-nowrap border flex items-center gap-2 transition-all"
                  style={{
                    backgroundColor: active ? C.accentDark : C.card,
                    color: active ? '#FFFFFF' : C.textBody,
                    borderColor: active ? C.accentDark : C.border,
                  }}>
                  <Icon size={14} />
                  <span>{m.label}</span>
                  {count > 0 && (
                    <span className="text-xs px-1.5 py-0.5 rounded-full"
                      style={{ backgroundColor: active ? 'rgba(255,255,255,0.2)' : C.softBg, color: active ? '#FFFFFF' : C.textDark }}>
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Active meal content */}
          <div className="border p-6" style={{ backgroundColor: C.card, borderColor: C.border }}>
            {meals[mtab].length === 0 ? (
              <div className="text-center py-12">
                <p className="text-sm mb-3" style={{ color: C.textMuted }}>Aucun aliment ajouté à ce repas.</p>
                <button onClick={() => setView('search')}
                  className="text-sm uppercase tracking-wider px-5 py-2.5 border transition-all"
                  style={{ backgroundColor: C.accentDark, color: '#FFFFFF', borderColor: C.accentDark }}>
                  Rechercher un aliment
                </button>
              </div>
            ) : (
              <>
                <div className="flex justify-between items-baseline mb-4">
                  <p className="font-serif text-xl" style={{ color: C.textDark }}>{MTYPES.find(m => m.id === mtab).label}</p>
                  <button onClick={() => clearMeal(mtab)} className="text-xs flex items-center gap-1.5 transition-all" style={{ color: C.textMuted }}>
                    <Trash2 size={12} /> Vider
                  </button>
                </div>
                <div className="space-y-3 mb-5">
                  {meals[mtab].map(it => {
                    const c = it.carbs * it.weight / 100;
                    return (
                      <div key={it.instanceId} className="flex items-center gap-3 pb-3 border-b last:border-0 last:pb-0" style={{ borderColor: C.borderSoft }}>
                        <div className="flex-1 min-w-0">
                          <p className="font-serif text-base leading-tight" style={{ color: C.textDark }}>{it.name}</p>
                          <p className="text-[10px] uppercase tracking-wider mt-1" style={{ color: C.textMuted }}>{it.group}</p>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button onClick={() => updateItem(mtab, it.instanceId, it.weight - 10)} className="p-1.5 border" style={{ borderColor: C.border, color: C.textBody }}><Minus size={12} /></button>
                          <input type="number" value={it.weight} onChange={(e) => updateItem(mtab, it.instanceId, parseFloat(e.target.value) || 0)}
                            className="w-14 text-center text-sm py-1.5 border focus:outline-none" style={{ borderColor: C.border, color: C.textDark }} />
                          <span className="text-xs" style={{ color: C.textMuted }}>g</span>
                          <button onClick={() => updateItem(mtab, it.instanceId, it.weight + 10)} className="p-1.5 border" style={{ borderColor: C.border, color: C.textBody }}><Plus size={12} /></button>
                        </div>
                        <div className="text-right w-16">
                          <p className="font-serif text-base" style={{ color: C.accentDark }}>{c.toFixed(1)}<span className="text-[10px] ml-0.5">g</span></p>
                        </div>
                        <button onClick={() => removeItem(mtab, it.instanceId)} className="p-1" style={{ color: C.textMuted }}><X size={16} /></button>
                      </div>
                    );
                  })}
                </div>
                <div className="pt-4 border-t flex justify-between items-baseline" style={{ borderColor: C.border }}>
                  <p className="text-xs uppercase tracking-[0.25em]" style={{ color: C.textMuted }}>Sous-total glucides</p>
                  <p className="font-serif text-2xl" style={{ color: C.textDark }}>{mealCarbs(mtab).toFixed(1)}<span className="text-sm ml-1" style={{ color: C.textMuted }}>g</span></p>
                </div>
              </>
            )}
          </div>
        </section>
      )}

      {/* === REFERENCE VIEW === */}
      {view === 'reference' && (
        <section className="max-w-4xl mx-auto px-5 py-8">
          <div className="mb-7">
            <p className="text-xs uppercase tracking-[0.3em] mb-3" style={{ color: C.accent }}>Repères ANSES / PNNS</p>
            <h1 className="font-serif text-3xl mb-3" style={{ color: C.textDark }}>Référentiels</h1>
            <p className="text-sm leading-relaxed max-w-2xl" style={{ color: C.textBody }}>
              Apports glucidiques journaliers de référence pour la population française. Ce sont des repères pédagogiques, pas des cibles personnelles pour votre enfant.
            </p>
          </div>

          <div className="mb-7">
            <p className="text-xs uppercase tracking-[0.25em] mb-3" style={{ color: C.textMuted }}>Sélectionner une tranche d'âge</p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {AGES.map(a => {
                const active = age === a.id;
                return (
                  <button key={a.id} onClick={() => setAge(a.id)}
                    className="py-4 px-3 border transition-all"
                    style={{
                      backgroundColor: active ? C.accentDark : C.card,
                      borderColor: active ? C.accentDark : C.border,
                      color: active ? '#FFFFFF' : C.textDark,
                    }}>
                    <span className="font-serif text-base">{a.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="border p-8 text-center mb-7" style={{ backgroundColor: C.softBg, borderColor: C.border }}>
            <p className="text-xs uppercase tracking-[0.25em] mb-3" style={{ color: C.textMuted }}>Repère pour {ageRef.label.toLowerCase()}</p>
            <p className="font-serif text-5xl mb-3" style={{ color: C.textDark }}>
              {ageRef.min}<span style={{ color: C.accent }}> – </span>{ageRef.max}
              <span className="text-xl ml-2" style={{ color: C.textMuted }}>g / jour</span>
            </p>
            <p className="text-xs italic max-w-md mx-auto" style={{ color: C.textBody }}>
              Fourchette de population, sources ANSES et PNNS. La cible réelle pour votre enfant est définie par son endocrinologue.
            </p>
          </div>

          <div className="mb-4">
            <h2 className="font-serif text-xl mb-2" style={{ color: C.textDark }}>20 g de glucides, c'est environ…</h2>
            <p className="text-xs" style={{ color: C.textMuted }}>Aide-mémoire pour entraîner l'œil aux équivalences</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
            {EQUIV[0].items.map((eq, idx) => (
              <div key={idx} className="p-5 text-center border" style={{ backgroundColor: C.card, borderColor: C.border }}>
                <p className="font-serif text-base mb-2" style={{ color: C.textDark }}>{eq.f}</p>
                <div className="w-6 h-px mx-auto my-2" style={{ backgroundColor: C.accent }} />
                <p className="text-xs leading-snug" style={{ color: C.textBody }}>{eq.p}</p>
              </div>
            ))}
          </div>

          <div className="border-l pl-5 py-2" style={{ borderColor: C.accent, borderLeftWidth: '2px' }}>
            <p className="text-xs uppercase tracking-[0.25em] mb-2" style={{ color: C.accent }}>Rappel pédagogique</p>
            <p className="text-sm leading-relaxed" style={{ color: C.textBody }}>
              Les apports glucidiques journaliers représentent généralement 45 à 50 % de l'apport énergétique total. Ces valeurs varient selon le sexe, l'activité physique et la croissance.
            </p>
          </div>
        </section>
      )}

      {/* === ABOUT VIEW === */}
      {view === 'about' && (
        <section className="max-w-3xl mx-auto px-5 py-8">
          <div className="mb-8">
            <p className="text-xs uppercase tracking-[0.3em] mb-3" style={{ color: C.accent }}>À propos</p>
            <h1 className="font-serif text-3xl mb-3" style={{ color: C.textDark }}>Un outil pédagogique, pas un dispositif médical</h1>
            <p className="text-sm leading-relaxed" style={{ color: C.textBody }}>
              Le calculateur GlyDaily se distingue volontairement des autres applications du marché. Il ne calcule aucune dose d'insuline, aucun ratio glucides-insuline, aucune cible personnelle. C'est un parcours de lecture en deux temps, fondé sur les données officielles de l'ANSES.
            </p>
          </div>

          <div className="space-y-4 mb-8">
            <div className="p-6 border" style={{ backgroundColor: C.card, borderColor: C.border }}>
              <p className="text-xs uppercase tracking-[0.25em] mb-2" style={{ color: C.accent }}>Source principale</p>
              <p className="font-serif text-xl mb-2" style={{ color: C.textDark }}>Table Ciqual — ANSES, version 2025</p>
              <p className="text-sm leading-relaxed mb-3" style={{ color: C.textBody }}>
                Gérée par l'Agence nationale de sécurité sanitaire (ANSES) depuis 1985 et mise à jour en novembre 2025, la table Ciqual recense 3 484 aliments génériques consommés en France avec 74 constituants nutritionnels. C'est l'une des bases de référence les plus complètes en Europe.
              </p>
              <p className="text-xs" style={{ color: C.textMuted }}>ciqual.anses.fr</p>
            </div>

            <div className="p-6 border" style={{ backgroundColor: C.card, borderColor: C.border }}>
              <p className="text-xs uppercase tracking-[0.25em] mb-2" style={{ color: C.accent }}>Source complémentaire</p>
              <p className="font-serif text-xl mb-2" style={{ color: C.textDark }}>OQALI — Observatoire de l'alimentation</p>
              <p className="text-sm leading-relaxed mb-3" style={{ color: C.textBody }}>
                L'OQALI collecte les données nutritionnelles d'étiquetage des produits transformés auprès des opérateurs et distributeurs. Ces informations enrichissent régulièrement la table Ciqual.
              </p>
              <p className="text-xs" style={{ color: C.textMuted }}>oqali.fr</p>
            </div>

            <div className="p-6 border" style={{ backgroundColor: C.card, borderColor: C.border }}>
              <p className="text-xs uppercase tracking-[0.25em] mb-2" style={{ color: C.accent }}>Référentiels nutritionnels</p>
              <p className="font-serif text-xl mb-2" style={{ color: C.textDark }}>ANSES & PNNS</p>
              <p className="text-sm leading-relaxed" style={{ color: C.textBody }}>
                Les fourchettes d'apports glucidiques par tranche d'âge sont issues des recommandations de l'ANSES et du Programme National Nutrition Santé, calculées sur la base de 45 à 50 % de l'apport énergétique total.
              </p>
            </div>
          </div>

          <div className="mb-7">
            <p className="text-xs uppercase tracking-[0.3em] mb-3" style={{ color: C.accent }}>Ce qui distingue GlyDaily</p>
            <h2 className="font-serif text-2xl mb-4" style={{ color: C.textDark }}>Une voix double, une posture nette</h2>
            <p className="text-sm leading-relaxed mb-3" style={{ color: C.textBody }}>
              GlyDaily est édité par <span className="font-serif" style={{ color: C.textDark }}>Iness Ayari Lakehal</span>, onze années en recherche clinique et maman d'une enfant DT1. Cette double signature — chercheuse et concernée — n'existe nulle part ailleurs dans le paysage francophone du diabète de type 1.
            </p>
            <p className="text-sm leading-relaxed mb-3" style={{ color: C.textBody }}>
              Là où la plupart des applications calculatrices proposent des doses d'insuline indicatives avec disclaimer, ce calculateur s'arrête volontairement à la lecture des glucides. C'est un parti pris : la décision thérapeutique reste l'affaire exclusive de votre équipe médicale et de votre endocrinologue.
            </p>
            <p className="text-sm leading-relaxed" style={{ color: C.textBody }}>
              L'outil suit donc deux temps simples — choisir la tranche d'âge pour afficher le repère de population, composer un repas pour observer le cumul. Rien de plus, rien de moins.
            </p>
          </div>

          <div className="border-l pl-6 py-3 mb-7" style={{ borderColor: C.alert, borderLeftWidth: '2px' }}>
            <div className="flex items-start gap-3 mb-3">
              <AlertCircle size={18} style={{ color: C.alert }} className="shrink-0 mt-0.5" />
              <p className="text-xs uppercase tracking-[0.25em] font-medium" style={{ color: C.alert }}>Avertissement médical</p>
            </div>
            <p className="text-sm leading-relaxed mb-2" style={{ color: C.textBody }}>
              GlyDaily est un média-marque informatif et pédagogique. Cet outil n'est pas un dispositif médical au sens de la réglementation française et européenne.
            </p>
            <p className="text-sm leading-relaxed mb-2" style={{ color: C.textBody }}>
              Aucun contenu de ce site ne donne de dose d'insuline, de ratio glucides-insuline, ni de recommandation individualisée. Aucune information ne remplace l'avis de votre <span className="font-serif" style={{ color: C.textDark }}>équipe médicale</span> ou de votre <span className="font-serif" style={{ color: C.textDark }}>endocrinologue</span>.
            </p>
            <p className="text-sm leading-relaxed" style={{ color: C.textBody }}>
              En cas d'urgence : 15 (Samu) ou 112.
            </p>
          </div>

          <div className="text-center py-7 border-t" style={{ borderColor: C.border }}>
            <p className="font-serif text-2xl mb-1" style={{ color: C.textDark }}>GlyDaily</p>
            <p className="text-xs italic mb-3" style={{ color: C.textMuted }}>Grandir sans perdre la lumière</p>
            <p className="text-xs" style={{ color: C.textMuted }}>glydaily.com · contact@glydaily.com</p>
          </div>
        </section>
      )}

      {/* === FOOD DETAIL MODAL === */}
      {sel && (
        <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center" style={{ backgroundColor: 'rgba(45, 38, 32, 0.5)' }} onClick={closeFood}>
          <div className="w-full md:w-[640px] md:max-h-[90vh] overflow-y-auto md:rounded-sm" style={{ backgroundColor: C.card }} onClick={(e) => e.stopPropagation()}>

            {/* Header */}
            <div className="sticky top-0 z-10 border-b p-5 flex justify-between items-start" style={{ backgroundColor: C.card, borderColor: C.border }}>
              <div className="flex-1 min-w-0 pr-4">
                <p className="text-[10px] font-mono uppercase tracking-[0.25em] mb-1" style={{ color: C.textMuted }}>Code Ciqual {sel.code}</p>
                <h2 className="font-serif text-2xl leading-tight" style={{ color: C.textDark }}>{sel.name}</h2>
                <p className="text-xs mt-1.5" style={{ color: C.textMuted }}>{sel.group} · {sel.subgroup}</p>
              </div>
              <button onClick={closeFood} className="p-2 shrink-0" style={{ color: C.textMuted }}><X size={20} /></button>
            </div>

            {/* Big carbs display */}
            <div className="px-6 pt-6 pb-5 text-center border-b" style={{ borderColor: C.borderSoft, backgroundColor: C.softBg }}>
              <p className="text-xs uppercase tracking-[0.25em] mb-2" style={{ color: C.textMuted }}>Glucides pour {pg} g</p>
              <p className="font-serif text-5xl" style={{ color: C.textDark }}>
                {selVal.carbs.toFixed(1)}<span className="text-xl ml-2" style={{ color: C.textMuted }}>g</span>
              </p>
              <p className="text-xs mt-2 italic" style={{ color: C.textMuted }}>≈ {selVal.energy.toFixed(0)} kcal</p>
            </div>

            {/* Portion */}
            <div className="p-6 border-b" style={{ borderColor: C.borderSoft }}>
              <p className="text-xs uppercase tracking-[0.25em] mb-3" style={{ color: C.textMuted }}>Portion</p>
              <div className="flex flex-wrap gap-2 mb-3">
                {[sel.portionWeight, 50, 100, 150, 200].filter((v, i, a) => a.indexOf(v) === i).map(g => (
                  <button key={g} onClick={() => setPg(g)}
                    className="px-3 py-2 text-xs border transition-all"
                    style={{
                      backgroundColor: pg === g ? C.accentDark : 'transparent',
                      color: pg === g ? '#FFFFFF' : C.textBody,
                      borderColor: pg === g ? C.accentDark : C.border,
                    }}>
                    {g === sel.portionWeight ? `${sel.portionLabel} (${g} g)` : `${g} g`}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => setPg(Math.max(0, pg - 10))} className="p-2 border" style={{ borderColor: C.border, color: C.textBody }}><Minus size={14} /></button>
                <input type="number" value={pg} onChange={(e) => setPg(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="flex-1 text-center py-2 border focus:outline-none" style={{ borderColor: C.border, color: C.textDark }} />
                <span className="text-xs px-2" style={{ color: C.textMuted }}>g</span>
                <button onClick={() => setPg(pg + 10)} className="p-2 border" style={{ borderColor: C.border, color: C.textBody }}><Plus size={14} /></button>
              </div>
            </div>

            {/* Nutrients */}
            <div className="p-6 border-b" style={{ borderColor: C.borderSoft }}>
              <div className="flex justify-between items-baseline mb-4">
                <p className="text-xs uppercase tracking-[0.25em]" style={{ color: C.textMuted }}>Composition pour 100 g</p>
              </div>
              <div className="space-y-2.5">
                {[
                  { label: "Énergie", v: sel.energy, u: "kcal", main: false },
                  { label: "Glucides", v: sel.carbs, u: "g", main: true },
                  { label: "dont sucres", v: sel.sugars, u: "g", indent: true },
                  { label: "Fibres alimentaires", v: sel.fibers, u: "g" },
                  { label: "Protéines", v: sel.proteins, u: "g" },
                  { label: "Lipides", v: sel.lipids, u: "g" },
                  { label: "Sel", v: sel.salt, u: "g" },
                ].map((n, idx) => (
                  <div key={idx} className="flex justify-between items-baseline" style={n.indent ? { paddingLeft: '1rem' } : {}}>
                    <p className="text-sm" style={{ color: n.indent ? C.textMuted : C.textBody, fontStyle: n.indent ? 'italic' : 'normal' }}>{n.label}</p>
                    <div className="flex items-baseline gap-1">
                      <span className={n.main ? "font-serif text-base" : "text-sm"} style={{ color: n.main ? C.accentDark : C.textDark }}>
                        {typeof n.v === 'number' ? n.v.toFixed(n.u === 'kcal' ? 0 : (n.v < 1 ? 2 : 1)) : n.v}
                      </span>
                      <span className="text-xs" style={{ color: C.textMuted }}>{n.u}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Add to meal */}
            <div className="p-6 sticky bottom-0" style={{ backgroundColor: C.card }}>
              <p className="text-xs uppercase tracking-[0.25em] mb-3" style={{ color: C.textMuted }}>Ajouter à un repas</p>
              {addedTo ? (
                <div className="text-center py-3" style={{ color: C.accentDark }}>
                  <p className="text-sm font-serif">Ajouté au {MTYPES.find(m => m.id === addedTo).label.toLowerCase()}</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {MTYPES.map(m => {
                    const Icon = m.icon;
                    return (
                      <button key={m.id} onClick={() => addToMeal(m.id)}
                        className="py-3 px-2 border flex flex-col items-center gap-1.5 transition-all"
                        style={{ backgroundColor: C.softBg, borderColor: C.border, color: C.textBody }}>
                        <Icon size={16} style={{ color: C.accent }} />
                        <span className="text-xs">{m.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* === MOBILE BOTTOM NAV === */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-30 border-t" style={{ backgroundColor: C.card, borderColor: C.border }}>
        <div className="grid grid-cols-4">
          {VIEWS.map(v => {
            const Icon = v.icon;
            const active = view === v.id;
            return (
              <button key={v.id} onClick={() => setView(v.id)}
                className="py-3 flex flex-col items-center gap-1 transition-all"
                style={{ color: active ? C.accentDark : C.textMuted }}>
                <Icon size={18} />
                <span className="text-[10px] uppercase tracking-wider">{v.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}