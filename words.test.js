import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { matchesWord, words } from './words.js'
import { slovak } from './slovak.js'
import { kitchenWords } from './kitchen-words.js'

const allSlovak = { ...slovak, ...kitchenWords }

test('each word has a distinct, non-silent pronunciation in its room', () => {
  const clips = new Set()
  const paths = [...Object.keys(words), ...Object.keys(allSlovak).map(key => `sk/${key}`)]
  for (const key of paths) {
    const clip = readFileSync(new URL(`./public/audio/${key}.wav`, import.meta.url))
    assert.equal(clip.toString('ascii', 8, 12), 'WAVE', key)
    const data = clip.indexOf('data')
    assert.ok(data > 0, key)
    const samples = clip.subarray(data + 8)
    assert.equal(samples.length, clip.readUInt32LE(data + 4), key)
    assert.ok(samples.some(byte => byte !== 0), key)
    clips.add(samples.toString('base64'))
  }
  assert.equal(clips.size, paths.length)
})

test('every German noun includes a meaning, plural and three distinct translated examples', () => {
  for (const [key, { de, en, plural, examples }] of Object.entries(words)) {
    assert.match(de, /^(der|die|das) \p{Lu}/u, key)
    assert.ok(en.trim() && plural.trim(), key)
    const noun = de.slice(4)
    const german = new Set()
    const english = new Set()
    for (const [sentence, translation] of examples) {
      assert.ok(sentence.includes(noun) || sentence.includes(plural), `${key}: ${sentence}`)
      assert.ok(translation.trim() && translation !== sentence, key)
      german.add(sentence.trim())
      english.add(translation.trim())
    }
    assert.ok(german.size >= 3 && english.size >= 3, key)
  }
})

test('Slovak cards include Slovak grammar, German articles and three translated examples', () => {
  for (const [key, { sk, de, gender, plural, examples }] of Object.entries(allSlovak)) {
    assert.match(sk, /^\p{Ll}/u, key)
    assert.match(de, /^(der|die|das) \p{Lu}/u, key)
    assert.ok(gender.trim() && plural.trim(), key)
    assert.equal(new Set(examples.map(([sentence]) => sentence)).size, 3, key)
    assert.equal(new Set(examples.map(([, translation]) => translation)).size, 3, key)
    for (const [sentence, translation] of examples) {
      assert.ok(sentence.trim() && translation.trim() && sentence !== translation, key)
    }
  }
})

test('each room word branches into distinct translated terms up to three links away', () => {
  for (const word of [...Object.values(words), ...Object.values(allSlovak)]) {
    const key = word.sk ?? word.de
    const seen = new Set([key])
    function visit({ links }, depth) {
      assert.ok(depth <= 3 && links.length <= 3, key)
      for (const node of links) {
        const term = word.sk ? node.sk : node.de
        assert.match(node.de, /^(der|die|das) (?:\p{Ll}+ )*\p{Lu}/u, key)
        assert.ok(term.trim() && node.relation.trim(), key)
        if (!word.sk) assert.ok(node.en.trim(), key)
        assert.ok(!seen.has(term), `${key}: ${term}`)
        seen.add(term)
        visit(node, depth + 1)
      }
    }
    assert.ok(word.links.length >= 2, key)
    assert.ok(word.links.every(node => node.links.some(child => child.links.length)), key)
    visit(word, 0)
  }
})

test('word list finds German and English terms at each depth under the right room word', () => {
  for (const query of ['sofas', 'couch', 'schlafcouch', 'schlafsofa', 'sleeper sofa']) {
    assert.ok(matchesWord(words.sofa, query), query)
    assert.ok(!matchesWord(words.window, query), query)
  }
})

test('Omas Wohnzimmer searches Slovak plurals, German translations and nested map terms', () => {
  for (const query of ['rotopedy', 'heimtrainer', 'stacionárny', 'horský bicykel', 'mountainbike']) {
    assert.ok(matchesWord(slovak.bike, query), query)
    assert.ok(!matchesWord(slovak.chair, query), query)
  }
})

test('Omas Küche searches Slovak and German, including nested kitchen terms', () => {
  for (const query of ['chladničky', 'kühlschrank', 'gefrieren', 'mraznička']) {
    assert.ok(matchesWord(kitchenWords.refrigerator, query), query)
    assert.ok(!matchesWord(kitchenWords.chair, query), query)
  }
})
