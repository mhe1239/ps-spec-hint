// 역질문 힌트. 키는 서버에만 있다. 거르기 판단도 서버가 한다.
import { useState } from 'react'
import { API_URL } from './api.js'

export default function Hint() {
  const [problem, setProblem] = useState(''), [code, setCode] = useState('')
  const [turns, setTurns] = useState([]) // 브라우저 메모리에만 쌓는다: { code, text }
  const [open, setOpen] = useState(true) // 첫 제출 후 문제 설명은 접는다
  const [error, setError] = useState(''), [busy, setBusy] = useState(false)
  async function ask(e) {
    e.preventDefault()
    if (!problem.trim() || !code.trim()) return setError('문제와 코드를 모두 입력하세요')
    setBusy(true); setError('')
    try {
      const previousHints = turns.map(t => t.text)
      const r = await fetch(API_URL + '/api/hint', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ problem, code, previousHints }), signal: AbortSignal.timeout(120000) })
      const b = await r.json().catch(() => null)
      if (!r.ok || !b) throw Error(b?.error || `응답 오류 ${r.status}`)
      if (!turns.length) setOpen(false)
      setTurns(t => [...t, { code, text: b.text }])
    } catch (e) { setError(e.name === 'TimeoutError' ? '응답이 너무 오래 걸립니다. 다시 시도하세요' : e.message) }
    finally { setBusy(false) }
  }
  return (
    <form onSubmit={ask} className="hint">
      <h1>막힌 지점 역질문</h1>
      <p className="where">정답·반례·수정 코드는 주지 않습니다. 스스로 점검할 질문 1개만 드립니다. 정답 여부는 판정하지 않으며, 맞는 코드여도 경계 조건 점검용 질문이 나올 수 있습니다.</p>
      {turns.length > 0 && <button type="button" className="toggle" onClick={() => setOpen(o => !o)}>{open ? '문제 설명 접기' : '문제 설명 펼치기'}</button>}
      {(open || !turns.length) && <label>문제 설명<textarea className="problem" rows={10} value={problem} onChange={e => setProblem(e.target.value)} placeholder="문제 본문만 붙여넣으세요 (마크다운 ``` 없이)" /></label>}
      {turns.map((t, i) => (
        <div key={i}>
          <details open={i === turns.length - 1}>
            <summary>제출 {i + 1} 코드</summary>
            <pre className="code">{t.code}</pre>
          </details>
          <p className="answer">{t.text}</p>
        </div>
      ))}
      <label>{turns.length ? '코드를 고쳐 다시 제출' : '현재 코드'}<textarea rows={16} value={code} onChange={e => setCode(e.target.value)} spellCheck={false} className="code" placeholder="코드만 붙여넣으세요 (마크다운 ``` 없이)" /></label>
      <button disabled={busy}>{busy ? '질문 만드는 중…' : '역질문 받기'}</button>
      {error && <p role="alert" style={{ color: '#b83232' }}>{error}</p>}
    </form>
  )
}
