import { describe, it, expect } from 'vitest';

describe('sandbox', () => {
  it('has no network access', async () => {
    await expect(fetch('https://example.com')).rejects.toThrow();
  });
});
