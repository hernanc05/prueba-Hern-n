import React from "react";
import './arrays.css'


export const transacciones = [
  {
    img: "img11.png",
    nombre: "Dribbble",
    fecha: "13 jan 22",
    monto: "-$102,24",
    hora: "3:24 PM",
  },
  {
    img: "img22.png",
    nombre: "Amazon Shopping",
    fecha: "12 jan 22",
    monto: "-$32.24",
    hora: "2:35 PM",
  },
  {
    img: "img33.png",
    nombre: "YouTube TV",
    fecha: "9 jan 22",
    monto: "-$20",
    hora: "6:10 PM",
  },
  {
    img: "img44.png",
    nombre: "Paypal",
    fecha: "8 jan 22",
    monto: "$800",
    hora: "11:30 AM",
  },
];

function Arays() {
  return (

    <>
    <div className="aa">
      <div className="aaa">
        <h4>Transaction details <a>View All</a></h4>
      </div> 
      <div className="a"> 
        <ul>
          {transacciones.map((item, index) => (
            <li key={index}>
              
              <div className="ara">
                  <div className="ara1">
                    <img src={item.img} />
                    <p>{item.nombre} <br /> <a>{item.fecha}</a></p>
                </div>

                <div className="ara2">
                  <p>{item.monto} <br /> <a>{item.hora}</a></p>
                </div>
              </div>


            </li>
          ))}
        </ul>
      </div>
      
      </div>
    </>
    
  );
}

export default Arays;