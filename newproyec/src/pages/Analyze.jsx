import React from 'react'
import Header, { Img, Texto } from '../componentes/Header'
import '../style/pages/analize.css'
import Curva from '../componentes/Curva'
import Balance from '../componentes/Balance'
import Arays from '../componentes/Arays'


function Analyze({ }) {
  return (
    <>
    <div className='container__analy'>
        <Header>
        <Img img='./imagen/v.png'/>
        <Texto title='Analize' />
        </Header>
        <Curva></Curva>
        <Balance></Balance>
        <Arays></Arays>

        
        
        
    </div>
   
        
      
    </>
  )
}

export default Analyze
