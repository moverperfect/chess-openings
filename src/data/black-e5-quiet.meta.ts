import type { RepertoireMeta } from './types';
import { blackTrunk } from './trunks';

export const blackE5QuietMeta: RepertoireMeta = {
  id: 'black-e5-quiet',
  name: 'Black: 1…e5 quiet sidelines',
  side: 'black',
  tagline: 'Meeting 2.Bc4, 2.Nc3, 2.d3, the Ponziani and the early queen moves, steering into the Italian and the Four Knights',
  // 1.e4 e5, explained exactly as blackTrunk explains it.
  trunk: blackTrunk.slice(0, 2),
};
