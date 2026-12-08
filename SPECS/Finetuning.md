# Phase 4 : finetuning de la v1 et correction de bugs

## Méthode

Les tâches sont traitées une par une. Pour chaque tâche :

1. Questions courtes si quelque chose n'est pas clair.
2. Identification du problème et propositions de solutions.
3. Après choix de la solution, codage de celle-ci.
4. Mention des difficultés éventuellement rencontrées pendant l'étape 3.
5. Proposition d'un nom de commit (le commit est fait par Noémie).

## Tâches

### Formulaires

- [ ] **Correcteur orthographique inactif** : le correcteur automatique ne fonctionne pas sur le site (desktop, Android et iOS). Comprendre pourquoi et corriger.
- [ ] **Padding du placeholder** : ajouter un `padding-left` de `space-xs` devant le placeholder des champs des formulaires.

### Styles globaux

- [x] **Classe `.hidden`** : créer une classe `.hidden` avec `display: none`.

### Menu des chapitres

- [x] **Menu en mode édition** : le menu doit aussi être présent en mode édition. Seule l'option « Éditer » n'est pas affichée dans ce mode (affichage conditionnel React). « Supprimer » reste utilisable.
- [x] **Nombre de mots** : ajouter dans le menu d'options de l'éditeur/lecture le nombre de mots du chapitre (style indication, en bas du menu), visible dans les deux modes. Calcul sur le texte brut de l'éditeur.

### Date de modification

- [x] **Remplacer « CHAPITRE X »** : dans l'éditeur, la lecture et la liste des chapitres, remplacer l'indication « CHAPITRE X » par la date et l'heure de la dernière modification, au format `jj.mm.aa  00:00`. Le changement de titre compte comme une modification. Rien n'est affiché pour le guide.

### Design

- [ ] **Vague verte** : corriger la forme de la vague verte pour avoir un angle droit sur les deux angles en haut de l'écran, en desktop et en mobile.
- [ ] **Ombre des journaux** : adoucir l'effet d'ombre des journaux sur l'accueil.

## Tâches ajoutées en cours de phase

_Aucune pour l'instant._
