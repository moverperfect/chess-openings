import type { RepertoireMeta } from './types';
import { whiteTrunk } from './trunks';

export const spanishMeta: RepertoireMeta = {
  id: 'white-spanish-four-knights',
  name: 'White: Spanish 4.Bb5',
  side: 'white',
  tagline: 'The Spanish Four Knights — 4.Bb5',
  // Only 1.e4 e5 2.Nf3: the 3…Bc5 and 2…Nf6 lines leave the Four Knights before 3…Nf6.
  trunk: whiteTrunk.slice(0, 3),
};
