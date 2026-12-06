import { describe, expect, it } from 'vitest';
import { retrying } from './retry';

describe('a retrying loader', () => {
  it('loads once and shares the result', async () => {
    let calls = 0;
    const load = retrying(async () => ++calls);
    expect(load()).toBe(load());
    await expect(load()).resolves.toBe(1);
    expect(calls).toBe(1);
  });

  it('tries again on the next call after a failure, unlike React.lazy', async () => {
    let calls = 0;
    const load = retrying(async () => {
      if (++calls === 1) throw new Error('offline');
      return 'menu';
    });
    await expect(load()).rejects.toThrow('offline');
    await expect(load()).resolves.toBe('menu');
    await expect(load()).resolves.toBe('menu');
    expect(calls).toBe(2);
  });
});
