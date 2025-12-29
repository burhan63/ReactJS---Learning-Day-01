import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import User1 from './User'
import User  from './User'
import Header from './Header'

function App() {
  const [counter, Setcounter] = useState(0)

  return (
    <>
    <Header />
    <h1>Counter : {counter}</h1>
    <User />
    <button onClick={()=>Setcounter(counter + 1)}>Increase Count</button>
    
    <button onClick={()=> Setcounter(counter -1)}>Decrease Counter</button>
    </>
  )
}

export default App
