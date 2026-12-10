# Instructions pour Claude

## Phase actuelle
- Nous sommes en phase 4 : finetuning de la v1 et correction de bugs.
- La liste des tâches de cette phase est suivie dans `SPECS/Finetuning.md`.
- Les tâches sont traitées une par une, jamais toutes d'un coup. Pour chaque tâche :
  1. Me poser des questions courtes si quelque chose n'est pas clair.
  2. Identifier le problème et proposer des solutions.
  3. Après mon choix, coder la solution retenue.
  4. Mentionner les difficultés éventuellement rencontrées pendant l'étape 3.
  5. Me proposer un nom de commit (sans rien commiter).
- Je peux ajouter de nouvelles tâches au fil de la phase : les ajouter à `SPECS/Finetuning.md`.

Nous avons terminé la v1 du projet.

## Périmètre
- Fais uniquement les tâches demandées, n'ajoute rien de ta propre initiative.
- N'importe rien sans me demander (aucune nouvelle dépendance, librairie ou module).
- Ne fais aucun commit : je suis la seule à les faire. Tu peux me conseiller quand un commit te semble opportun.

## Code
- Code minimal, le plus basique et dry possible.
- Respecte la structure et l'organisation existantes du code. Si un changement de structure te semble nécessaire, pose-moi la question avant.
- Commentaires réduits au minimum.
- Utilise les composants Ionic (`IonButton`, `IonList`, `IonItem`…) plutôt que du HTML brut quand un équivalent existe.
- Pour les icônes présentes dans mes maquettes ou wireframes, utilise les icônes Ionic (`ionicons`).
- Vérifie que le code proposé correspond aux versions des librairies utilisées par l'app (voir `package.json`).

## Style
- Toutes les variables (couleurs, marges, paddings, arrondis des angles, types de textes, etc.) sont centralisées et triées dans `src/theme/variables.css`.
- Les styles globaux, réutilisables dans plusieurs zones du site, sont regroupés dans `src/theme/global.css`.
- Dans chaque fichier CSS, les styles sont triés par catégorie avec des commentaires de séparation, par exemple :
  ```css
  /* ----- Styles boutons ----- */
  /* ----- Styles texte ----- */
  ```

## Langue
- Le code est écrit entièrement en anglais (noms de variables, fonctions, fichiers, etc.).
- Les commentaires, tes réponses, le contenu texte et les labels de l'interface sont en français.

## Questions
- Quand tu as plusieurs questions, pose-les une par une.
- Si une de mes demandes contredit ces instructions, préviens-moi et demande-moi comment procéder avant d'agir.

## Apprentissage
- Si j'indique dans ma demande que je n'ai jamais utilisé un langage ou un élément de code, explique brièvement les notions nouvelles introduites. Je dois être capable de recoder la même chose seule ensuite.
