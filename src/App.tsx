import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function Card({ title }: { title: string }) {
  return (
     <div className='card' >
      <h2>{title}</h2>
      </div>
  )
}     

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="App">
      <Card title="Hello World!" />
      <Card title="Hello Vite!" />
    </div>
  )
}

export default App
