import type { Chapter, Story } from '../models';

export const GUIDE_ID = 'guide';

export const GUIDE_STORY: Story = {
  id: GUIDE_ID,
  title: '--GUIDE--',
  description: "Tutoriel de l'app et du solo jeu de rôle, séparé en chapitres.",
  createdAt: 0,
  updatedAt: 0,
};

// Chapitres à rédiger
export const GUIDE_CHAPTERS: Chapter[] = [];
