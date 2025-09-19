import React from 'react'
import './lista.css'

function Lista({items}) {
  return (
    <div>
        <ul>
            {items.map((item, index)=>(
                <li style={item == 'manzana'?{color:'green'}:{}}>{item}</li>
                
            ))}
        </ul>
     
    </div>
  )
}

export default Lista
