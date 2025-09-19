import React from 'react'
import './v.css'
import Card from './components/card'
import Button from './components/Button'
import Arays from './components/arays'

function Vista3() {
  return (
    <>
     <div className='v1'>
       <h4>Bank Cards</h4>
       <img src="avatar.png" />
     </div>

     <div className='v2'>
       <p>Total balance <a>$1.924,35</a></p>
     </div>
     <div className='ara'>
        <Arays></Arays>
     </div>

     <div className='ca'>
      <Card></Card>
     </div>
     <div className='punto'>
      <img src="punto.png" />
     </div>
     <div>
       <Button></Button>
      </div>
    </>
   
    
  )
}

export default Vista3
