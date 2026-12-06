import type { RepertoireMeta } from './types';
import { whiteTrunk } from './trunks';

export const whiteScandinavianMeta: RepertoireMeta = {
  id: 'white-scandinavian',
  name: 'White: Scandinavian 3.Nc3',
  side: 'white',
  tagline: 'Meeting the Scandinavian Defence (1…d5) with 2.exd5 and 3.Nc3, gaining time on the queen',
  trunk: [
    whiteTrunk[0],
    {
      san: 'd5',
      why: 'The Scandinavian Defence: Black hits e4 at once, before you can build a centre.',
      arrows: ['d5e4:r'],
      detail:
        'Black plans to take back on d5, with the queen or with the f6 knight. If the queen takes, it stands in the middle of the board, and your knight can hit it from c3. That is the whole idea of your answer: develop a piece and make the queen move again.',
    },
  ],
};
