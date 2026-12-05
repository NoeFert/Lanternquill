// DEV : brouillon modifiable du guide, pour rédiger son contenu dans l'app (aussi en bêta).
// Tout ce fichier et ses usages (main.tsx, StoryDetail.tsx) sont à retirer avant la mise en production.
import type { Story } from '../models';
import { db } from '../db';
import { GUIDE_CHAPTERS, GUIDE_STORY } from './guide';

export const GUIDE_DRAFT_ID = 'guide-draft';
const GUIDE_DRAFT_TITLE = 'TUTORIEL - rédaction';

// Crée le brouillon à partir du guide, une seule fois : ensuite, les modifications sont conservées.
// S'il existe déjà, seul son titre est remis à jour
export async function addGuideDraft() {
  if (await db.stories.get(GUIDE_DRAFT_ID)) {
    await db.stories.update(GUIDE_DRAFT_ID, { title: GUIDE_DRAFT_TITLE });
    return;
  }
  const story: Story = { ...GUIDE_STORY, id: GUIDE_DRAFT_ID, title: GUIDE_DRAFT_TITLE, descending: false };
  await db.transaction('rw', [db.stories, db.chapters], async () => {
    await db.stories.add(story);
    await db.chapters.bulkAdd(
      GUIDE_CHAPTERS.map((chapter) => ({ ...chapter, id: `${GUIDE_DRAFT_ID}-${chapter.order}`, storyId: GUIDE_DRAFT_ID }))
    );
  });
}

// Protège les caractères qui casseraient un texte entre backticks
const escapeTemplate = (text: string) => text.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');

// Copie les chapitres du brouillon au format de la const GUIDE_CONTENTS de guide.ts
export async function copyGuideContents() {
  const chapters = await db.chapters.where('storyId').equals(GUIDE_DRAFT_ID).sortBy('order');
  const entries = chapters.map(
    (chapter) => `  {
    title: ${JSON.stringify(chapter.title)},
    content: \`${escapeTemplate(chapter.content)}\`,
  },`
  );
  await navigator.clipboard.writeText(`const GUIDE_CONTENTS = [\n${entries.join('\n')}\n];\n`);
}
