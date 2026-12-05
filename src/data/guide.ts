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

// Texte affiché tant que le contenu n'est pas rédigé
const PLACEHOLDER = "*Ce contenu arrivera bientôt. Merci d'être bêta testeur ;>*";

// Contenu en Markdown, comme les chapitres écrits dans l'app
const GUIDE_CONTENTS = [
  {
    title: "Qu'est-ce que le solo JDR ?",
    content: PLACEHOLDER,
  },
  {
    title: "Comment jouer avec l'app ?",
    content: PLACEHOLDER,
  },
  {
    title: 'Propositions de structures',
    content: PLACEHOLDER,
  },
  {
    title: 'Exemples',
    content: PLACEHOLDER,
  },
  {
    title: 'Et ensuite ?',
    content: PLACEHOLDER,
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
