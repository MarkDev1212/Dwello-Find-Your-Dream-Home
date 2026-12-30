import { useState } from 'react'
 import Hero from './components/Hero'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <div className="h-44 md:h-28 bg-white"></div>
    </div>
  )
}

export default App
