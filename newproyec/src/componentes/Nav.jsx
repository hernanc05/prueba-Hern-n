import React from 'react'
import { Link } from 'react-router-dom'

function Nav() {
    const Rutas = [
        {
            icon: "./imagen/i1.png",
            clase: "nav",
            to: "/"
        },
        {
            icon: "./imagen/i2.png",
            clase: "nav",
            to: "/collect"
        },
        {
            icon: "./imagen/i3.png",
            clase: "nav plus",
            to: "/plus"
        },
        {
            icon: "./imagen/i4.png",
            clase: "nav",
            to: "/"
        },
        {
            icon: "./imagen/i5.png",
            clase: "nav",
            to: "/"
        },
    ]
  return (
    <div className='container__navegacion'>
      {Rutas.map((n)=>(
        <>
            <Link to={n.to}>
            <img src={n.icon} />
            </Link>
        </>
      ))}
    </div>
  )
}

export default Nav
