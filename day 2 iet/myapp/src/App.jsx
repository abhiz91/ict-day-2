import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from './components/login'
import Signup from './components/Signup'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import StateBasics from './components/StateBasics'
import Count from './components/Count'
import Name from './components/Name'
import Api from './components/Api'
import Product from './components/Product'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      
      <Navbar />
      <Routes>
        <Route path='/login' element={<Login />} />
        <Route path='/' element={<Signup />} />
        <Route path='/state' element={<StateBasics />} />
        <Route path='/count' element={<Count />} />
        <Route path='/na' element={<Name />} />
        <Route path='/api' element={<Api />} />
        <Route path='/car' element={<Product/>}/>
      </Routes>
       
      
      </>
  )
}

export default App
