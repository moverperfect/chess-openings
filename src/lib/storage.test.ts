import { afterEach, describe, expect, it, vi } from 'vitest';
import { readStored, writeStored } from './storage';

const blocked = () => {
  throw new DOMException('The operation is insecure.', 'SecurityError');
};

describe('saved state', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('is read and written through to storage when it works', () => {
    const store = new Map<string, string>();
    vi.stubGlobal('localStorage', { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v) });
    writeStored('opening-coach:quiz', 'off');
    expect(store.get('opening-coach:quiz')).toBe('off');
    expect(readStored('opening-coach:quiz')).toBe('off');
    expect(readStored('opening-coach:tab')).toBeNull();
  });

  it('reads as unset, and is dropped without an error, when the browser blocks storage or it is full', () => {
    vi.stubGlobal('localStorage', { getItem: blocked, setItem: blocked });
    expect(readStored('opening-coach:quiz')).toBeNull();
    expect(() => writeStored('opening-coach:quiz', 'off')).not.toThrow();
  });

  it('reads as unset when even reaching storage throws, as with site data blocked', () => {
    const before = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
    Object.defineProperty(globalThis, 'localStorage', { get: blocked, configurable: true });
    try {
      expect(readStored('opening-coach:tab')).toBeNull();
      expect(() => writeStored('opening-coach:tab', '"map"')).not.toThrow();
    } finally {
      if (before) Object.defineProperty(globalThis, 'localStorage', before);
      else delete (globalThis as { localStorage?: unknown }).localStorage;
    }
  });
});
