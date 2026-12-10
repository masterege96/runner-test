import { describe, it, expect } from 'vitest';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { greet } = require('../src/greet.js');

describe('greet', () => {
  it('greets by name', () => {
    expect(greet('Ada')).toBe('Hello, Ada!');
  });

  it('defaults to world', () => {
    expect(greet()).toBe('Hello, world!');
  });
});
