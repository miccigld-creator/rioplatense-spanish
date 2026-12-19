import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const serviceWorker = readFileSync(new URL('../public/sw.js', import.meta.url), 'utf8')

test('production service worker cache is versioned and removes older app caches', () => {
  assert.match(serviceWorker, /const CACHE_NAME = 'rioplatense-app-v6'/)
  assert.match(serviceWorker, /const CACHE_PREFIX = 'rioplatense-app-'/)
  assert.match(serviceWorker, /key !== CACHE_NAME/)
  assert.match(serviceWorker, /\.map\(\(key\) => caches\.delete\(key\)\)/)
})

test('service worker precaches the latest generated production manifest', () => {
  assert.match(serviceWorker, /fetch\('\/precache-manifest\.json', \{ cache: 'no-store' \}\)/)
  assert.match(serviceWorker, /await cache\.addAll\(files\)/)
})
