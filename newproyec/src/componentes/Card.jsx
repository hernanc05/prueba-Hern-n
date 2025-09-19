import React from 'react'
import '../style/compoentes/card.css'

function Card({children}) {
  return (
    <>
    <div className='container__card'>
        {children}

    </div>
      
    </>
  )
}
export function Cuenta ({title, datos, fecha}) {
    return (
        <>
         <div className='card__cuenta'>
            <h2>{title}</h2>
            <div className='card__cuenta-info'>
                <h4>{datos}</h4>
                <div/>
                <p>{fecha}</p>
            </div>
        </div>
        </>
    )
}

export function Icon ({icon1, icon2 }) {
    return (
        <>
        <div className='card__icon'>
            <div/>
          <img src={icon1} alt="" /> 
          <img src={icon2} alt="" /> 
        </div>
        </>
    )
}


export default Card
