import React from 'react'
import '../style/compoentes/arays.css'

function Arays({title, parrafo,}) {
    const transa = [
    {
      icon1: './imagen/img11.png',
      parrafo1: 'Dribbble', 
      parrafo2:'13 jan 22',
      parrafo3: '-$102,24', 
      parrafo4:'3:24 PM',
    },
    {
      icon1: './imagen/img22.png',
      parrafo1: 'Amazon Shopping', 
      parrafo2:'12 jan 22',
      parrafon3: '$32.24', 
      parrafo4:'2:35 PM',
    },
    {
      icon1: './imagen/img33.png',
      parrafo1: 'YouTube TV', 
      parrafo2:'9 jan 22',
      parrafo3: '-$20', 
      parrafo4:'6:10 PM', 
    },
    {
      icon1: './imagen/img44.png',
      parrafo1: 'Paypal',
      parrafo2: '13 jan 22',
      parrafo3:'$800',
      parrafo4:'3:35 PM',
    },

  ]
  return (
    <>

    <div className='container__arays'>
        <div className='container__ara'>
            <h4>{title}</h4>
            <p>{parrafo}</p>
        </div>
        <div className='container__ar'>
            {transa.map((trans)=>{
                return (
                    <>
                    <div className='datos__transacciones'>
                        <div className='container__c1'>
                            <img src={trans.icon1}/>
                            <div className='container__c2'>
                                <h4>{trans.parrafo1}</h4>
                                <p>{trans.parrafo2}</p>
                            </div>
                        </div>
                        <div className='container__c3'>
                            <h4>{trans.parrafo3}</h4>
                            <p>{trans.parrafo4}</p>

                        </div>
                    </div>
                    </>
                )
            })}
        </div>
    </div>
      
    </>
  )
}

export default Arays
