import assert from 'node:assert/strict'
import { getResult } from '../src/utils/score.js'
import { questions } from '../src/data/quiz.js'

const cases = [
  ['Visual menang', ['V','V','V','V','V','A','K','A'], { V: 5, A: 2, K: 1 }, 'V', []],
  ['Auditori menang', ['A','A','A','A','V','K','V','K'], { V: 2, A: 4, K: 2 }, 'A', []],
  ['Kinestetik menang', ['K','K','K','V','A','K','V','A'], { V: 2, A: 2, K: 4 }, 'K', []],
  // seri V=3 A=3 K=2, dari soal 8 mundur: A ditemukan dulu
  ['Seri 2 gaya (V=3, A=3, K=2)', ['V','V','K','A','V','K','A','A'], { V: 3, A: 3, K: 2 }, 'A', ['V']],
  // seri V=3 K=3 A=2, soal 8 = V -> V menang, K jadi gaya lain
  ['Seri, soal 8 = V (V=3, K=3, A=2)', ['V','A','K','K','A','K','V','V'], { V: 3, A: 2, K: 3 }, 'V', ['K']],
  // seri K=3 V=3 A=2, soal 8 = K -> K menang
  ['Seri, soal 8 = K (V=3, K=3, A=2)', ['V','A','K','V','A','V','K','K'], { V: 3, A: 2, K: 3 }, 'K', ['V']],
]

let failed = 0
for (const [name, answers, scores, winner, others] of cases) {
  const r = getResult(answers)
  if (scores === null) { console.log(`INFO ${name}:`, JSON.stringify(r)); continue }
  try {
    assert.deepEqual(r.scores, scores)
    assert.equal(r.winner, winner)
    assert.deepEqual(r.others, others)
    console.log(`PASS ${name}:`, JSON.stringify(r))
  } catch (e) {
    failed++
    console.log(`FAIL ${name}:`, JSON.stringify(r), e.message)
  }
}
assert.equal(questions.length, 8)
console.log(`Jumlah soal: ${questions.length}`)
process.exit(failed ? 1 : 0)
