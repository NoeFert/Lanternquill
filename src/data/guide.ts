import type { Chapter, Story } from '../models';

export const GUIDE_ID = 'guide';

export const GUIDE_STORY: Story = {
  id: GUIDE_ID,
  title: '--GUIDE--',
  description: "Tutoriel de l'app et du solo jeu de rôle, séparé en chapitres.",
  // Toujours croissant : le bouton d'ordre est masqué dans le guide
  descending: false,
  createdAt: 0,
  updatedAt: 0,
};

// Contenu en Markdown, comme les chapitres écrits dans l'app
const GUIDE_CONTENTS = [
  {
    title: "Qu'est-ce que le solo JDR ?",
    content: `Le jeu de rôle (JDR), c'est inventer une histoire en incarnant un ou plusieurs personnages. D'habitude, une personne mène la partie : elle décrit le monde et décide de ce qui arrive.

En **solo**, tu joues seul·e, sans personne pour mener la partie. Pour garder la surprise, tu poses des questions aux **oracles** : des listes de réponses tirées au hasard. Tu interprètes la réponse, puis tu écris la suite.

## Pas de règles compliquées

Pas besoin de dés, de fiche de personnage ou d'expérience. Il n'y a pas de bonne ou de mauvaise façon de jouer. Une partie peut durer dix minutes ou plusieurs mois.

## Un journal de jeu

Ton histoire s'écrit au fil des chapitres, comme un journal : récit, notes, lettres de ton personnage... Écris comme tu en as envie, même quelques lignes suffisent.`,
  },
  {
    title: "Comment jouer avec l'app ?",
    content: `## La boucle de jeu

1. **Imagine** une situation : où est ton personnage, que veut-il ?
2. **Pose une question** : « Le garde me laisse-t-il passer ? »
3. **Consulte un oracle**, par exemple « Oui ou non ».
4. **Interprète** la réponse, à ta façon.
5. **Écris** ce qui se passe, puis recommence.

> Oui, mais...
>
> Oui ou non

*Le garde s'écarte, mais il me suit du regard jusqu'au bout de la rue.*

Une réponse ne t'inspire pas ? Relance, ou choisis-en une autre : c'est ton histoire.

## Dans l'app

- **Journaux** : sur l'accueil, le **+** crée un journal. Un journal, c'est une histoire.
- **Chapitres** : dans un journal, le **+** ajoute un chapitre.
- **Écrire** : dans un chapitre, ouvre le menu **⋮** puis **Éditer**. Tout est enregistré automatiquement.
- **Oracles** : en mode édition, touche **Demander aux oracles**. Filtre par catégorie, et touche l'étoile pour garder tes favoris en haut de la liste.
- **Tirer** : ouvre un oracle, la réponse apparaît tout de suite. **Relancer** en donne une autre, **Ajouter** l'insère dans ton texte.

## Tes données

Tes journaux sont enregistrés sur cet appareil uniquement, et l'app fonctionne même hors ligne. Ils ne passent pas d'un appareil à l'autre, et effacer les données du navigateur les supprime.`,
  },
  {
    title: 'Propositions de structures',
    content: `Pas d'idée pour commencer ? Voici quelques façons d'organiser une partie. Prends ce qui te plaît, mélange, invente.

## La scène

Chaque chapitre est une scène :

1. Un **objectif** : ce que ton personnage veut maintenant.
2. Un **obstacle** : demande à un oracle ce qui se met en travers.
3. Une **issue** : réussite, échec, ou un peu des deux.

## L'exploration

Ton personnage voyage. À chaque étape, tire un **lieu**, puis une **rencontre** (alliés, ennemis, monstres), puis une **découverte** (indices, mots-clés).

## Le journal intime

Ton personnage écrit une entrée par chapitre. Tire un évènement ou un mot-clé, et raconte comment il a vécu sa journée.

## La quête

Tire une quête pour trouver un but. Découpe ensuite l'aventure en chapitres, jusqu'au dénouement.`,
  },
  {
    title: 'Exemples',
    // À rédiger
    content: '',
  },
  {
    title: 'Et ensuite ?',
    content: `L'app grandit petit à petit. Voici quelques pistes pour la suite, sans promesse de date :

- des **fiches de suivi** pour tes personnages, lieux, factions et quêtes ;
- de **nouveaux oracles**, plus nombreux et plus variés.

Ce guide sera mis à jour avec les nouveautés.`,
  },
];

export const GUIDE_CHAPTERS: Chapter[] = GUIDE_CONTENTS.map((chapter, index) => ({
  id: `guide-${index + 1}`,
  storyId: GUIDE_ID,
  title: chapter.title,
  content: chapter.content,
  order: index + 1,
  updatedAt: 0,
}));
