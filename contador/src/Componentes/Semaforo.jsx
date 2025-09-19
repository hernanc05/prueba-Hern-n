import React from 'react'
import { useState } from 'react'

function Semaforo() {
    const [contador, setContador] = useState (10)
    const [colorize, setColorize] = useState ('black')

    const cambio = contador > 200 ? "red": "green"
    
  return (
    <div style={contador>200 ? {color: 'red'}: {color:'black'}}>
       Hola {contador}
       <br />
       <button onClick={()=>{setContador(contador + 100)}}>
        dale click

       </button>
       <div style={{width:"400px", color:"white", height:"200px", backgroundColor:cambio}}></div>
    </div>
  )
}

export default Semaforo
