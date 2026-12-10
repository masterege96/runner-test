import { describe, it, expect } from 'vitest';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { farewell } = require('../src/farewell.js');

describe('farewell', () => {
  it('says goodbye with a name', () => {
    expect(farewell('Ada')).toBe('Goodbye, Ada!');
  });

  it('defaults to world without a name', () => {
    expect(farewell()).toBe('Goodbye, world!');
    expect(farewell('  ')).toBe('Goodbye, world!');
  });
});
