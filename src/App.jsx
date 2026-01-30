import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './components/Home'
import Add from './components/Add'
import Navbar from './components/Navbar'
import Login from './components/Login'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Navbar/>
     <Login/>
     <Home/>
     <Add/>
     
     {/* <table>
     <tr>
      <th>Skill</th>
      <th>Experience</th>
     </tr>
     <tr>
      <th>C#</th>
      <th>6months</th>
     </tr>
     <tr>
      <th>unity</th>
      <th>6 months</th>
     </tr>
     <tr>
      <th>html</th>
      <th>1 months</th>
     </tr>
     </table> */}
    </>
  )
}

export default App
