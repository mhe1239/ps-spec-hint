// 002 최대 20자 + 003 최소 2자. 스펙: _docs/tasks/003-min-length/specs/behavior.md
export const RULES = Object.freeze({ minLength: 2, maxLength: 20 })
export const RELEASE = 'min-length-2'
export function validate(body) {
  if (typeof body !== 'string') return { error: 'body는 문자열이어야 합니다' }
  const text = body.trim()
  if (text.length < RULES.minLength || text.length > RULES.maxLength) return { error: `공백 제거 후 ${RULES.minLength}~${RULES.maxLength}자로 입력하세요` }
  return { text }
}
