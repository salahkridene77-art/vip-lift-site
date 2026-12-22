<?php
// Tarifs de secours du simulateur : relevés sur le CRM (estimation) le 22/12/2026, wilaya d'Alger.
// Servent seulement si le CRM ne répond pas, pour que le client voie toujours un budget approximatif.
// [écart de budget par rapport à Alger, frais de livraison, prix de la visite technique] par wilaya.
return [
  'base' => ['HOME_LIFT_HYDRAULIQUE' => [2 => 3624000, 3 => 4019000, 4 => 4441000, 5 => 4765000], 'HOME_LIFT_AVEC_CHARPENTE' => [2 => 4099000, 3 => 4871000, 4 => 5420000, 5 => 5997000], 'ASCENSEUR_STANDARD' => [2 => 4251000, 3 => 4495000, 4 => 5069000, 5 => 5522000, 6 => 5785000, 7 => 6065000, 8 => 6368000, 9 => 6658000, 10 => 6949000]],
  'wilaya' => ['alger' => [0, 25000, 6000], 'oran' => [40000, 59000, 15000], 'blida' => [0, 25000, 15000], 'boumerdès' => [-1000, 24000, 20000], 'tipaza' => [7000, 31000, 20000], 'tizi ouzou' => [7000, 31000, 20000], 'sétif' => [33000, 53000, 15000], 'constantine' => [57000, 73000, 20000], 'annaba' => [57000, 73000, 15000], 'béjaïa' => [21000, 43000, 20000], 'batna' => [33000, 53000, 20000], 'tlemcen' => [45000, 63000, 20000], 'chlef' => [15000, 38000, 20000], 'médéa' => [9000, 33000, 20000], 'bouira' => [4000, 28000, 20000], 'mostaganem' => [39000, 58000, 15000], 'sidi bel abbès' => [51000, 68000, 20000], 'jijel' => [21000, 43000, 20000], 'skikda' => [45000, 63000, 20000], 'mascara' => [40000, 59000, 20000], 'biskra' => [39000, 58000, 20000], 'adrar' => [117000, 123000, 50000]],
];
