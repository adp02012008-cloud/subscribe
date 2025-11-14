import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Subscribe from './ComponentsFunctions/Subscribe'
import Counter from './ComponentsFunctions/incrdecre'

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
    <Subscribe/>
    <Counter/>
    </>
  )
}

export default App
