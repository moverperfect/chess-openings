import { describe, expect, it } from 'vitest';
import { asTab, pageTitle } from './page-title';

describe('the browser tab title', () => {
  it('is just the app name on Learn, which covers every repertoire', () => {
    expect(pageTitle('learn', 'White: French Advance')).toBe('Opening Coach');
    expect(pageTitle('learn', 'White: French Advance', 'white')).toBe('Opening Coach');
  });

  it('names the repertoire first, then the tab, on Practise and Map', () => {
    expect(pageTitle('practice', 'White: French Advance')).toBe('White: French Advance — Practise — Opening Coach');
    expect(pageTitle('map', "Black: King's Gambit and Centre Game")).toBe("Black: King's Gambit and Centre Game — Map & Ideas — Opening Coach");
  });

  it("names the colour instead on Practise during a review across that colour's repertoires", () => {
    expect(pageTitle('practice', 'White: French Advance', 'black')).toBe('All Black — Practise — Opening Coach');
    expect(pageTitle('map', 'White: French Advance', 'black')).toBe('White: French Advance — Map & Ideas — Opening Coach');
  });
});

describe('a tab saved in an earlier session', () => {
  it('is restored when it is one of the tabs', () => {
    expect(asTab('practice')).toBe('practice');
    expect(asTab('map')).toBe('map');
  });

  it('falls back to Learn when storage holds anything else', () => {
    for (const saved of ['quiz', 'toString', '__proto__', null, 42, undefined]) expect(asTab(saved), String(saved)).toBe('learn');
  });
});
