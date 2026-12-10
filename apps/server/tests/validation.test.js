import { test } from 'node:test'
import assert from 'node:assert/strict'
import { RULES, validate } from '../rules.js'
test('입력 검증: 문자열·공백·경계·trim', () => {
  for (const x of [null,42,{},[], '   ']) assert.ok(validate(x).error)
  assert.equal(validate(' 가나 ').text,'가나')
  assert.ok(validate('a'.repeat(RULES.maxLength+1)).error)
  assert.equal(validate('a'.repeat(RULES.maxLength)).text.length,RULES.maxLength)
  assert.ok(validate('a'.repeat(RULES.minLength-1)).error)
})
test('002·003 경계: 1자 거절·2자·20자 성공·21자 거절 (한글·영문)', () => {
  for (const c of ['가','a']) {
    assert.ok(validate(c).error)
    assert.ok(validate(' '+c+' ').error) // trim 후 1자
    assert.equal(validate(c.repeat(2)).text, c.repeat(2))
    assert.equal(validate(c.repeat(20)).text, c.repeat(20))
    assert.ok(validate(c.repeat(21)).error)
  }
})
