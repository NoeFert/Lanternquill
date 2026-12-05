# Bugs à corriger

## Modale des oracles

- [ ] **Titre « Oracles » pas en blanc** : le titre s'affiche en noir sur la vague verte au lieu d'être blanc.
  - Correction tentée : sélecteur plus précis (`.oracles-banner .oracles-title`) dans `OraclesMenu.css`, car `global.css` est chargé après et remettait la couleur du texte.
- [ ] **Bande blanche en haut de la bannière** : la vague ne couvre pas tout le haut de la bannière quand les filtres prennent plusieurs lignes.
  - Correction tentée : `background-size: cover` sur `.wave-banner.oracles-banner`.
- [ ] **Noms des oracles mal alignés et illisibles** : les noms doivent être alignés en bas à gauche de leur carte. Ils débordent par le haut et sont coupés au milieu des mots, car la police est trop grande pour la largeur des cartes.
  - Correction tentée : police réduite à 15px, marges des cartes et de la grille réduites, mots qui passent à la ligne entiers (`word-break: normal`).
