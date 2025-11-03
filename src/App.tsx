import { useState,useEffect, use } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function Card({ title }: { title: string }) {
  const [hasLiked, setHasLiked] = useState(false);
  useEffect(() => {
    console.log(`The card titled "${title}" has been ${hasLiked ? 'liked' : 'unliked'}.`);
  }, [hasLiked, title]);
  return (
     <div className='card' >
      <h2>{title}</h2>
        <button  onClick={() => setHasLiked(!hasLiked)}>
          {hasLiked ? 'Unlike' : 'Like'}
        </button>
      </div>
  )
}     

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="App">
      <h1 className="text-3xl font-bold underline">
        Hello world!
      </h1>
      <Card title="Hello World!" />
      <Card title="Hello Vite!" />
    </div>
  )
}

export default App
