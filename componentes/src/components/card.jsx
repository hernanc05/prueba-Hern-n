import React from 'react'
import './card.css'

function Card() {
  return (
    <div className='card'>
      <div className='card__date'>
        <div className='card1'>
            <h4>$1234562514</h4>
        </div>
        <div className='card2'>
            <p>123456789 <br /><a>11/11</a></p>
        </div>
      </div>

      <div className='cardicon'>
        <div className='card3'>
         <img src="señal.png"/>
        </div>
        <div className='card3'>
           <img src="mastercard.png"/>
        </div>
      </div>

    </div>
  )
}

export default Card
