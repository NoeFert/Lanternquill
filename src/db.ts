import Dexie, { type EntityTable } from 'dexie';
import type { Story, Chapter, Favorite, Tracker } from './models';
import { GUIDE_CHAPTERS, GUIDE_ID, GUIDE_STORY } from './data/guide';

export const db = new Dexie('LanternQuill') as Dexie & {
  stories: EntityTable<Story, 'id'>;
  chapters: EntityTable<Chapter, 'id'>;
  favorites: EntityTable<Favorite, 'oracleId'>;
  trackers: EntityTable<Tracker, 'id'>;
};

db.version(1).stores({
  stories: 'id, updatedAt',
  chapters: 'id, storyId, order',
  favorites: 'oracleId',
  trackers: 'id, storyId, type',
});

// Ancien brouillon de rédaction du guide, encore présent chez les bêta-testeurs
const GUIDE_DRAFT_ID = 'guide-draft';

// Réécrit le guide à chaque démarrage : il est recréé s'il manque et suit les modifications de guide.ts.
// Ses anciens chapitres et l'ancien brouillon sont supprimés, les journaux des utilisateurs ne sont pas touchés
export async function addGuide() {
  await db.transaction('rw', [db.stories, db.chapters], async () => {
    await db.chapters.where('storyId').anyOf(GUIDE_ID, GUIDE_DRAFT_ID).delete();
    await db.stories.delete(GUIDE_DRAFT_ID);
    await db.stories.put(GUIDE_STORY);
    await db.chapters.bulkPut(GUIDE_CHAPTERS);
  });
}

export async function requestPersistentStorage() {
  if (navigator.storage?.persist) {
    const granted = await navigator.storage.persist();
    console.log('Stockage persistant accordé :', granted);
  }
}