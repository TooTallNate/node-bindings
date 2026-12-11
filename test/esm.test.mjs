import test from 'node:test'
import assert from 'node:assert'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import bindings, { getRoot } from '../index.mjs'

const repoRoot = dirname(dirname(fileURLToPath(import.meta.url)))

test('resolves the module root from the wrapper, not from node_modules', function () {
  let err
  try {
    bindings({ bindings: 'does-not-exist' })
  } catch (e) {
    err = e
  }

  assert.ok(err, 'expected bindings() to throw')
  assert.match(err.message, /Could not locate the bindings file/)
  assert.ok(Array.isArray(err.tries) && err.tries.length > 0)

  for (const tried of err.tries) {
    assert.ok(
      tried.startsWith(repoRoot),
      `expected "${tried}" to start with the repo root "${repoRoot}"`
    )
  }
})

test('exports getRoot', function () {
  assert.strictEqual(typeof getRoot, 'function')
  assert.strictEqual(
    getRoot(join(repoRoot, 'test', 'nested', 'file.js')),
    repoRoot
  )
})
