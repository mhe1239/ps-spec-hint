import { RELEASE } from './rules.js'
import StatusBar from './StatusBar.jsx'
import Hint from './Hint.jsx'
export default function App() {
  return <><main className="app"><p>NETWORK SERVICE LAB / {RELEASE}</p><Hint/></main><StatusBar/></>
}
