'use strict';

function farewell(name) {
  const who = typeof name === 'string' && name.trim() !== '' ? name : 'world';
  return `Goodbye, ${who}!`;
}

module.exports = { farewell };
