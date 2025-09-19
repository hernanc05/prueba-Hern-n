import React from 'react'
import './ana.css'
import Button from './Button'

function Analicy() {
  return (
    <div className='analicy'>
        <div className='ana1'>
            <img src="vector1.png"/>
            <h4>Analyze</h4>
        </div>
        <div className='ana2'>
            <p>Oct - Feb</p>
            <img src="vector.png"/>
        </div>
        <div className='ana3'>
            <img src="curva.png" />
            <div className='ana4'>
                <p>Oct</p>
                <p>Nov</p>
                <p>Dec</p>
                <p>Jan</p>
                <p>Feb</p>
            </div>
            <div className='ana5'>
                <p>Total balance <a>$1.924,35</a></p>
                
            </div>

        </div>
    </div>
    
  )
}

export default Analicy
