import Dexie, { type EntityTable } from 'dexie';
import type { Story, Chapter, Favorite, Tracker } from './models';
import { GUIDE_CHAPTERS, GUIDE_STORY } from './data/guide';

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

// Écrit le guide à chaque démarrage : il est recréé s'il manque et suit les modifications de guide.ts
export async function addGuide() {
  await db.transaction('rw', [db.stories, db.chapters], async () => {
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