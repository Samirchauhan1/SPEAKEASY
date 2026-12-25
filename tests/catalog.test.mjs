import { readFileSync, readdirSync } from 'node:fs'
import { test } from 'node:test'
import assert from 'node:assert/strict'

const read = path => readFileSync(path, 'utf8')
const captures = (source, pattern) => [...source.matchAll(pattern)].map(match => match[1])

test('every listed exercise has a distinct ID and a practice prompt', () => {
  const ids = captures(read('src/screens/ExerciseList.tsx'), /\bid:\s*['"]([^'"]+)['"]/g)
  const prompts = captures(read('src/screens/Exercise.tsx'), /^\s*['"]?([\p{L}\d_]+)['"]?:\s*\{\s*emoji:/gmu)
  assert.ok(ids.length > 0)
  assert.equal(new Set(ids).size, ids.length)
  assert.deepEqual(ids.sort(), prompts.sort())
})

test('literal navigation targets have matching routes', () => {
  const routes = captures(read('src/App.tsx'), /<Route\s+path=["']([^"']+)/g)
  assert.ok(routes.includes('/'))
  for (const dir of ['src/components', 'src/screens']) {
    for (const file of readdirSync(dir).filter(name => name.endsWith('.tsx'))) {
      const code = read(dir + '/' + file).replace(/^\s*\/\/.*$/gm, '')
      for (const path of captures(code, /(?:navigate\(|\bto[:=]\s*)['"](\/[^'"]*)/g)) {
        assert.ok(routes.includes(path), file + ' links to missing route ' + path)
      }
    }
  }
})
