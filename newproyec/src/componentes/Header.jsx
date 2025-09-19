import React from 'react'
import '../style/compoentes/header.css'

function Header({children}) {
  return (
    <>
      <header className='container__header'>
         {children}
      </header>
    </>
  )
}


export function Texto({title, subtitle}){
    return (
        <>
            <div className='header__texto'>
                <h4>{title}</h4>
                <p>{subtitle}</p>
            </div>
        </>
    )
}

export function Img({img}) {
    return (
        <>
         <img src={img} className='header__img'  />
        </>
    )
}


export default Header
