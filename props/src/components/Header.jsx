import React from 'react'

function Header(props) {
  return (
    <div>
      Hola soy Hernan {props.apellido} y soy:{props.subjetivo}
    </div>
  )
}

export default Header
