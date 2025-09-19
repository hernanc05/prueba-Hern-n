import React from 'react'
import { Link } from 'react-router-dom'
import Transacciones from './Transacciones'
import Bankcards from './Bankcards'
import Saldo from './Saldo'
function Sesiontargetas({ items = [] }) {
  return (
    <span className="card">
      <div className='flex'>
        <div className='one'><p><span className='hello'>Hello, <br /></span>Bryce Turner</p></div>
        <div><p><img src="img/Avatar.png" alt="" /></p></div>
      </div>

      <div className='tarjeta'>
        <div>
          <Saldo></Saldo>
          
          <p>5489-7654-3210-7894 <br /> <span>04/24</span></p>
        </div>
        <div>
          <img src="img/Vector.png" alt="" />
          <br /> <br />
          <img src="img/Mastercard.png" alt="" />
        </div>
      </div>

      <div className='opciones'>
        <Link className='analyze' to="/analyze"><img src="img/Analyze.png" alt="" /><br />
          Analyze</Link>
        <div><img src="img/Calendar.png" alt="" /><br />Calendar</div>
        <div><img src="img/Document.png" alt="" /><br />Document</div>
        <div><Link to="/Bankcards"><img src="img/Collect.png" alt="" /><br />
          Collet</Link></div>
      </div>
      <Transacciones items={items} />
    </span>
  )
}

export default Sesiontargetas