import React from 'react'
import Header, { Img, Texto } from '../componentes/Header'
import Card, { Cuenta, Icon } from '../componentes/card'
import Btn, { BtnBoton } from '../componentes/btn'
import Arays from '../componentes/Arays'

function Home() {
  const butones = [
    {
      icon: './imagen/img1.png',
      parrafon: 'Analyze', 
    },
    {
      icon: './imagen/icon.png',
      parrafon: 'Calendar', 
    },
    {
      icon: './imagen/img3.png',
      parrafon: 'Document', 
    },
    {
      icon: './imagen/img4.png',
      parrafon: 'Collect', 
    },

  ]


  return (
    <>
      <Header >
        <Texto title='Hello,' subtitle='Bryce Turner' ></Texto> 
        <Img img='./imagen/Avatar.png'/>
     </Header> 
      <Card>
        <Cuenta title={'$ 1.000.23'} datos={'8456-4565-4561-1235'} fecha={'01/25'}/>
        <Icon icon1={'./imagen/señal.png'} icon2={'./imagen/mastercard.png'}/>
      </Card>
      <Btn>
        {butones.map((boton)=>{
          return (
            <BtnBoton icon={boton.icon} parrafo={boton.parrafon}/>
          )
        })}  
      </Btn>
      <Arays title='Transaction details' parrafo='Ingresos'>

      </Arays>

    </>
   
  )
}


export default Home
