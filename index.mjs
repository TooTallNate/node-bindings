import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'

const require = createRequire(import.meta.url)
const bindings = require('./bindings.js')
const self = fileURLToPath(import.meta.url)

export default function bindingsFromEsm (opts) {
  if (typeof opts === 'string') opts = { bindings: opts }
  return bindings(Object.assign({}, opts, { __self: self }))
}

export const getRoot = bindings.getRoot
export const getFileName = bindings.getFileName
