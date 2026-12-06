import type { RepertoireMeta } from './types';
import { whiteTrunk } from './trunks';

export const whiteE5SidelinesMeta: RepertoireMeta = {
  id: 'white-e5-sidelines',
  name: 'White: 1…e5 sidelines',
  side: 'white',
  tagline: 'Every way Black avoids the Four Knights after 1.e4 e5 2.Nf3, met with 3.Nc3 where it fits',
  trunk: whiteTrunk.slice(0, 3),
};
