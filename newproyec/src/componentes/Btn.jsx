import React from 'react'
import '../style/compoentes/buton.css'

const Btn = ({ children }) => {
  return (
    <>
    <div className='container__button'>
    {children}
    </div>
    </>
  )
}
export const BtnBoton = ({icon, parrafo }) => {
    return (
        <>
        <div className='boton_contenido'>
        
            
        <button>
            <img src={icon} />

        </button>
        <p>{parrafo}</p>
        </div>
        </>
    )
}

export default Btn
