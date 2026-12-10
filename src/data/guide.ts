import type { Chapter, Story } from '../models';

export const GUIDE_ID = 'guide';

export const GUIDE_STORY: Story = {
  id: GUIDE_ID,
  title: 'TUTORIEL',
  description: "Tutoriel de l'app et du solo jeu de rôle, séparé en chapitres.",
  // Toujours croissant : le bouton d'ordre est masqué dans le guide
  descending: false,
  createdAt: 0,
  updatedAt: 0,
};

// Contenu en Markdown, comme les chapitres écrits dans l'app
const GUIDE_CONTENTS = [
  {
    title: 'Explication du Solo jeu de rôle',
    content: `
## Son prédécesseur : le Jeu de rôle sur table

Il est difficile d’expliquer le solo JDR sans parler d’abord de rôle sur table.

Le jeu de rôle sur table est généralement connu comme une activité sociale. Un groupe d’amis se rassemblent autour d’une table pour jouer une histoire ensemble, à la manière d’un théâtre d’improvisation en lançant des dés pour déterminer l’issue d’actions incertaines.

Chaque **joueur** **incarne un héros unique** à travers lequel il découvre le récit.

Seul l’un des participants, le **maître de jeu**, a une autre tâche : il guide le groupe et crée le squelette de l’histoire à la manière d’un narrateur. Il joue et raconte les événements extérieurs aux héros comme l’environnement , les ennemis, les alliés, les conséquences des actions des autres joueurs sur le monde.

Ce hobby gagne en popularité, surtout depuis l’ascension de nombreux lives comme ceux de "Critical Role" pour ne citer qu’un exemple.

&nbsp;

## Solo jeu de rôle (solo JDR)

Le solo jeu de rôle est une alternative pour jouer sans avoir besoin de maître de jeu ou jouer seul.

Il retire de nombreuses contraintes sociales et organisationnelles du jeu de rôle en groupe.

Le solo JDR est une activité tirant vers l’écriture. Le joueur vit son histoire à travers un récit écrit ou quelques notes.

Le maître de jeu est remplacé par des **oracles**. Ce sont des tables aléatoires sur des sujets variés qui servent à donner le contexte et répondre aux questions du joueur.`,
  },
  {
    title: 'Comment jouer',
    content: `
Une partie de solo JDR est un échange perpétuel entre son journal et les oracles. Voici les étapes à répéter :

&nbsp;

**I. Choisir un contexte et le type d’aventure**

*J’ai une envie de fantaisie.*

&nbsp;

**II. Choisir son/ses protagoniste/s**

*Mon héros, Julius, est un aventurier chevronné. Il visite sa guilde chaque matin au levé du jour pour y trouver de nouvelles quêtes.*

&nbsp;

**III. Débuter l’histoire et se confronter à sa première question**

*Ce matin, comme tout les matins, la porte de la guilde s’ouvrit dans un grincement et dans l’entrebâillement apparut la silhouette d’un homme. Les traits sérieux, celui-ci répondait au nom de Julius.*

*Cette fois encore, il se dirigea en ligne droite vers le mur du fond. Là, trônait le panneau de bois où étaient inscrites les nouvelles quêtes du jour.*

*&gt; &gt; Quelles quêtes s’y trouvent ?"*

&nbsp;

**IV. Utiliser les oracles pour répondre**

Ceci est une question typique auquel le maître de jeu répondrait. Le solo JDR va aller chercher un oracle correspondant. Par exemple des quêtes aléatoires.

Cette app vous propose un bouton « Demander aux oracles » vous écrivez un chapitre.

Celui-ci vous dirigera vers une grande collection d’oracles sans perdre votre progression.

"*Trois quêtes sont affichées (résultat de l’oracle) :*

> Éliminer ou chasser un MONSTRE (cf. table des monstres) qui menace une communauté
>
> Quêtes génériques

> Explorer un donjon et rapporter ce qu'il cache
>
> Quêtes génériques

> Retrouver une personne disparue
>
> Quêtes génériques

&nbsp;

**V. Interpréter, réagir, réfléchir, recommencer**

Cette étape varie beaucoup du résultat et de la personne jouant. Certains résultats poussera à ce questionner plus plus loins.

Par exemple : Où est le donjon ? Qui est la personne disparue?

Des joueurs préférons relancer d’autres oracles alors que d’autres suivront leur envie et complèteront d’eux-même les trous. Il est aussi possible de laisser ces interrogations pour plus tard pour garder une part de mystère.

Il n’y a pas de mauvaise méthode. Le solo JDR ne dépend que de vous et de qui vous fait plaisir.

*" Julius se saisit de la troisième quête. Une personne disparue…*

*&gt;&gt; Est-ce que l’identité de la personne y est indiquée ?*

> Non, mais...
>
> Oui ou non

*L’identité de la personne n’était pas mentionnée,  mais une description assez détaillée de son apparence était donnée. Quelqu’un avait vu cette personne partir dans un endroit dangereux et ne jamais en ressortir.*

*&gt;&gt; Dans quel lieu s’était-elle aventuré ?*

> Marais
>
> Régions sauvages

Julius s’y rendit sans tarder. Le marais à l’Est était effectivement un endroit terrible, il devait faire vite.

&gt;&gt; Quel événement se passe lorsque qu’il arrive à l’orée du marais ?

> Un feu de camp encore chaud a été abandonné à la hâte. Parmi les affaires laissées sur place, vous trouvez un INDICE (cf. table des indices).
>
> Évènements en terre sauvage

> Une empreinte qui ne correspond à aucune créature connue
>
> Indices

"`,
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
