import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
const storage = readFileSync(new URL('../js/storage.js', import.meta.url), 'utf8');

test('service worker uses its exact registered origin and path', () => {
  assert.match(sw, /const APP_SCOPE=new URL\(self\.registration\.scope\)/);
  assert.match(sw, /url\.origin!==APP_SCOPE\.origin\|\|!url\.pathname\.startsWith\(APP_SCOPE\.pathname\)/);
});

test('all offline reads are restricted to the named TECHCALC cache', () => {
  assert.match(sw, /caches\.open\(VERSION\)\.then\(cache=>cache\.match\(request\)\)/);
  assert.doesNotMatch(sw, /\bcaches\.match\s*\(/);
});

test('cache cleanup matches only the TECHCALC cache family', () => {
  assert.match(sw, /const OUR_CACHE=\/\^techcalc-v115/);
  assert.match(sw, /OUR_CACHE\.test\(k\)/);
});

test('local data uses the existing TECHCALC namespace', () => {
  assert.match(storage, /techcalc\.v101\./);
  assert.doesNotMatch(storage, /indexedDB\.deleteDatabase|localStorage\.clear\s*\(|sessionStorage\.clear\s*\(/);
});
