'use strict';

const test = require('node:test');
const assert = require('node:assert');

test('getFileName() returns the calling file', function() {
  const { getFileName } = require('../bindings.js');
  assert.strictEqual(getFileName(), __filename);
});
