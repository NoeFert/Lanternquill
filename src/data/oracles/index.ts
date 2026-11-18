import type { Oracle } from '../../models';
import { BASIC_ORACLES } from './basic';
import { STORYLINE_ORACLES } from './storyline';
import { WORLD_ORACLES } from './world';
import { CHARACTERS_ORACLES } from './characters';
import { EVENT_ORACLES } from './event';
import { INSPIRATION_ORACLES } from './inspiration';

// Ces oracles statiques servent de test. À REMPLACER PLUS TARD !!!

export const ORACLES: Oracle[] = [
  ...BASIC_ORACLES,
  ...STORYLINE_ORACLES,
  ...WORLD_ORACLES,
  ...CHARACTERS_ORACLES,
  ...EVENT_ORACLES,
  ...INSPIRATION_ORACLES,
];
