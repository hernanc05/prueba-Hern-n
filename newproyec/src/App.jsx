import { useState } from 'react'

import './App.css'
import Home from './pages/Home'
import Nav from './componentes/nav'
import { Route, Routes } from 'react-router-dom'
import Analyze from './pages/Analyze'
import Bankcards from './pages/Bankcards'
import Srcapps from './pages/Srcapps'
import Verduras from './pages/Verduras'


function App() {
  

  return (
    <>
    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/analize' element={<Analyze/>}/>
      <Route path='/collect' element={<Bankcards/>}/>
      <Route path='**'/>
      <Route path='/inser' element={<Srcapps/>}/>
      <Route path='/verduras' element={<Verduras/>}/>
    </Routes>
     <Nav/>
    </>
  )
}

export default App
