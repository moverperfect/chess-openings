import type { RepertoireMeta } from './types';
import { whiteTrunk } from './trunks';

export const whitePircMeta: RepertoireMeta = {
  id: 'white-pirc',
  name: 'White: Pirc Classical',
  side: 'white',
  tagline: 'Meeting the Pirc Defence (1…d6) with the Classical set-up: d4, Nc3, Nf3, Be2 and O-O',
  trunk: [
    whiteTrunk[0],
    {
      san: 'd6',
      why: 'The Pirc Defence: Black lets you build a centre and plans to attack it later.',
      arrows: ['d6e5', 'g8f6:b', 'g7g6:b'],
      detail:
        'Black wants …Nf6, …g6, …Bg7 and …O-O, then a strike at your centre with …c5 or …e5. You answer with the Classical set-up: d4, Nc3, Nf3, Be2 and O-O. It is natural development with no sharp theory, and your two centre pawns give you more space.',
    },
  ],
};
