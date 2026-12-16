import assert from 'node:assert/strict'
import test from 'node:test'
import { words } from './words.js'

test('every room noun includes a meaning, plural and three distinct translated examples', () => {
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
