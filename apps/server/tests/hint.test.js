import { test } from 'node:test'
import assert from 'node:assert/strict'
import { validateHint, ruleViolations, getHint, SAFE_QUESTION, CHECK_TEXT, HINT_RULES } from '../hint.js'

const code = 'int price[100];\nfor (int i = 0; i < n; i++) if (price[i] > best) best = price[i];'
const ok = '미래의 가격 중 어떤 경우를 기준으로 삼아야 이익이 가장 커지는지 다시 생각해 보셨나요?'

test('입력 검증', () => {
  for (const x of [null, {}, { problem: 1, code: 'a' }, { problem: ' ', code: 'a' }, { problem: 'a', code: '' },
    { problem: 'a'.repeat(HINT_RULES.problemMax + 1), code: 'a' }, { problem: 'a', code: 'a'.repeat(HINT_RULES.codeMax + 1) }])
    assert.ok(validateHint(x).error)
  assert.deepEqual(validateHint({ problem: ' p ', code: ' c ' }), { problem: 'p', code: 'c' })
  assert.deepEqual(validateHint({ problem: 'p', code: 'c', previousHints: [' q? ', 1, ''] }).previousHints, ['q?'])
  const many = validateHint({ problem: 'p', code: 'c', previousHints: ['1?', '2?', '3?', '4?', '5?', '6?', 'a'.repeat(300)] }).previousHints
  assert.equal(many.length, 5) // 최근 5개만
  assert.equal(many.at(-1).length, HINT_RULES.questionMax) // 각 200자로 자름
})

test('규칙 거르기: 허용선 ①②③·질문 1개', () => {
  assert.deepEqual(ruleViolations(ok, code), [])
  assert.ok(ruleViolations('price 배열을 어떻게 비교하고 있나요?', code).length) // ① 식별자
  assert.ok(ruleViolations('i가 끝까지 도나요?', code).length) // ① 한 글자 식별자 + 조사
  assert.ok(ruleViolations('세 번째 줄의 비교가 맞나요?', code).length) // ① 줄 지목
  assert.ok(ruleViolations('마지막 줄의 출력이 맞나요?', code).length)
  assert.deepEqual(ruleViolations('거슬러 줄 때 범위를 줄여도 항상 최소인가요?', code), []) // 일반 단어 '줄'은 통과
  assert.ok(ruleViolations('입력이 3 1 2 이면 답이 무엇인가요?', code).length) // ② 숫자
  assert.ok(ruleViolations('부등호를 a < b 로 바꾸면 어떤가요?', code).length) // ③ 코드 기호
  assert.ok(ruleViolations('조건이 맞나요? 범위는요?', code).length) // 질문 2개
  assert.ok(ruleViolations('조건을 다시 보세요.', code).length) // 질문 0개
})

function fakeAI(replies) {
  const calls = []
  globalThis.fetch = async (url, opt) => {
    calls.push(JSON.parse(opt.body))
    return { ok: true, json: async () => ({ choices: [{ message: { content: replies.shift() ?? 'NO' } }] }) }
  }
  return calls
}

test('getHint: 통과·재생성·고정 질문·오타·키 없음', async () => {
  process.env.NVIDIA_API_KEY = 'test'
  let calls = fakeAI(['OK', ok, 'NO']) // 오타 판정 → 생성 → 판별
  assert.deepEqual(await getHint({ problem: 'p', code }), { type: 'question', text: ok })
  assert.equal(calls.length, 3)

  calls = fakeAI(['OK', 'price를 보세요?', ok, 'YES', ok, 'NO']) // 규칙 탈락 → 판별 탈락 → 통과
  assert.equal((await getHint({ problem: 'p', code })).text, ok)
  assert.equal(calls.length, 6)

  fakeAI(['OK', 'i를 보세요?', ok, 'YES', ok, '모르겠음']) // 3회 모두 탈락(모호한 판별도 탈락)
  assert.equal((await getHint({ problem: 'p', code })).text, SAFE_QUESTION)

  fakeAI(['TYPO'])
  assert.deepEqual(await getHint({ problem: 'p', code }), { type: 'check', text: CHECK_TEXT })

  assert.deepEqual(ruleViolations(SAFE_QUESTION, code), []) // 고정 질문도 규칙 통과

  delete process.env.NVIDIA_API_KEY
  await assert.rejects(getHint({ problem: 'p', code }), e => e.status === 503)
})
