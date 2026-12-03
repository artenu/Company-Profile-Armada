// Local import resolver so eslint-plugin-boundaries can follow the `@/` alias
// without adding another dependency. Bare package imports are left unresolved
// on purpose: the plugin classifies them as external.
const fs = require('node:fs')
const path = require('node:path')

const SRC_DIR = path.resolve(__dirname, '..', 'src')
const CANDIDATE_SUFFIXES = ['', '.js', '.jsx', '/index.js', '/index.jsx']

function findFile(basePath) {
  for (const suffix of CANDIDATE_SUFFIXES) {
    const candidate = basePath + suffix
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      return candidate
    }
  }
  return null
}

function toResult(filePath) {
  return filePath ? { found: true, path: filePath } : { found: false }
}

exports.interfaceVersion = 2

exports.resolve = function resolve(source, importerFile) {
  if (source.startsWith('@/')) {
    return toResult(findFile(path.join(SRC_DIR, source.slice(2))))
  }
  if (source.startsWith('.')) {
    return toResult(findFile(path.resolve(path.dirname(importerFile), source)))
  }
  return { found: false }
}
