import './App.css'
import ProblematicComponent from './components/CallbackProblem'
import OptimizedComponent from './components/CallbackOptimized'
import MemoProblem from './components/MemoProblem'
import MemoOptimized from './components/MemoOptimized'

function App() {

  return (
    <>
      <h1>Memoization of component using useCallback</h1>
      <div className='columns'>
        <div>
          <h2>Callback problem</h2>
          <ProblematicComponent />
        </div>
        <div>
          <h2>Callback optimized</h2>
          <OptimizedComponent />
        </div>
      </div>
      <h1>Memoization of component using useMemo</h1>
      <div className='columns'>
      <div>
        <h2>Memo problem</h2>
          <MemoProblem />
        </div>
      <div>
        <h2>Memo optimized</h2>
          <MemoOptimized />
          </div>
        </div>
    </>
  )
}

export default App
