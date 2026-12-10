'use strict';

const test = require('node:test');
const assert = require('node:assert');
const { farewell } = require('../src/farewell');

test('farewell with a name', () => {
  assert.strictEqual(farewell('Ada'), 'Goodbye, Ada!');
});

test('farewell without a name', () => {
  assert.strictEqual(farewell(), 'Goodbye, world!');
  assert.strictEqual(farewell('  '), 'Goodbye, world!');
});
