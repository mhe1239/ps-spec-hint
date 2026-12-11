import { useEffect, useState } from 'react'
import { RELEASE } from './rules.js'
import StatusBar from './StatusBar.jsx'
import Hint from './Hint.jsx'
export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark') // 기본은 나이트 모드
  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem('theme', theme) }, [theme])
  return <><button className="theme" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? '라이트 모드' : '나이트 모드'}</button><main className="app"><p>NETWORK SERVICE LAB / {RELEASE}</p><Hint/></main><StatusBar/></>
}
