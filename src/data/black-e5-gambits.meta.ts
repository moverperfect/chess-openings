import type { RepertoireMeta } from './types';
import { blackTrunk } from './trunks';

export const blackE5GambitsMeta: RepertoireMeta = {
  id: 'black-e5-gambits',
  name: "Black: King's Gambit and Centre Game",
  side: 'black',
  tagline: "Take the pawn and develop against the King's Gambit, the Centre Game and the Danish, giving material back with …d5 when it suits you",
  // 1.e4 e5, explained exactly as blackTrunk explains it.
  trunk: blackTrunk.slice(0, 2),
};
