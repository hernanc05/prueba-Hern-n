import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Semaforo from './Componentes/Semaforo'
import HomePage from './Componentes/pagez/HomePage'

function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<HomePage/>}/>
        <Route path='/semaforo' element={<Semaforo/>}/>
      </Routes>
    </>
  )
}

export default App
