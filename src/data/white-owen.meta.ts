import type { RepertoireMeta } from './types';
import { whiteTrunk } from './trunks';

export const whiteOwenMeta: RepertoireMeta = {
  id: 'white-owen',
  name: "White: Owen's 3.Bd3",
  side: 'white',
  tagline: "Meeting Owen's Defence (1…b6) with 2.d4 and 3.Bd3, guarding e4 and taking space",
  trunk: [
    whiteTrunk[0],
    {
      san: 'b6',
      why: "Owen's Defence: Black gets ready to put the bishop on b7, aiming at e4.",
      arrows: ['c8b7:b', 'b7e4:r'],
      detail:
        'After 2.d4 Bb7 the bishop hits e4, and …Nf6 or …f5 can add a second attacker. You guard e4 with Bd3, add Qe2 when a knight comes to f6, and use the space your two centre pawns give you.',
    },
  ],
};
