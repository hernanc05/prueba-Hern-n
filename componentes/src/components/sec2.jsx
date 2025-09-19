import React from 'react'
import Header from './Header'

import Card from './card'
import './sec2.css'
import Arays from './arays'

function Sec2() {
  return (
    <div className='seccion'>

      <div>
       
      </div>
        <div className='seccion2'>
       <Card/>
        </div>
       <div className='seccion3'>
        <img src="img1.png"/>
        <img src="img2.png"/>
        <img src="img3.png"/>
        <img src="img4.png"/>  
       </div>
       <div className='seccion4'>
        <h4>Transaction details</h4>
        <p>Ingresos <a>Gastos</a></p>
       </div>
       <div className='seccion5'>
          
           <Arays></Arays>
       </div>
    </div> 
  )
}

export default Sec2

