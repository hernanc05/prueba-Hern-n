import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <div class="seccion">
            <div class="sec">
                <h1>Noticias</h1>  
                
            </div>

            <div class="sec1">
                     <input type="text" placeholder='Buscar noticias' /> 
                    <button>Noticias</button>
                    <button>Farandula</button>
                    <button>Deportes</button>
                    <button>Internacional</button>
                     <img src="https://www.pngkey.com/png/detail/116-1166712_logos-redes-sociales-png-iconos-de-redes-sociales.png" />
                </div>
            <div class="sec11">
                <img src="https://tpc.googlesyndication.com/simgad/5346936360260621041" />
            </div>
            
        <div class="sec2">
            <div class="sec3">
                <h4>Altafulla y Karina García terminaron? Publicaciones avivan rumores de que ya no son pareja</h4>
              <img src="https://d2yoo3qu6vrk5d.cloudfront.net/pulzo-lite/images-resized/PP4721911-s-o.webp" />
              <p>La modelo y el ganador de 'La casa de los famosos' <br />
              iniciaron su romance durante su participación en el ‘reality’ y, <br />
              al salir, lo formalizaron con sus familias.</p>
              <button>Ver noticias</button>
              </div>

              <div class="sec3">
                <h4>Alerta para viajeros colombianos: dos países europeos pensarían en exigirles visa pronto</h4>
                <img src="https://d2yoo3qu6vrk5d.cloudfront.net/pulzo-lite/images-resized/PP4709811-s-o.webp" />
                <p>Ambos países argumentan que las cifras de solicitudes de asilo <br />
                y recientes crímenes han despertado preocupaciones. <br /> La decisión afectaría a miles de viajeros.</p>
                <button>Ver noticias</button>
              </div>

              <div class="sec3">
                <h4>Una ex empleada bancaria de 28 años cuenta cómo gracias a la inteligencia artificial ganó más de 9 700 000 000 pesos.</h4>
                <img src="https://f5.smartpro.fit/pinc_co/img/1_1.webp" />
                <p>La inteligencia artificial ofrece grandes oportunidades <br /> para que las personas comunes se enriquezcan, <br /> ¿pero estás preparado para ella?</p>
                <button>Ver noticias</button>
              </div>

              <div class="sec3">
                <h4>Murió Miguel Uribe Turbay, luego de intensa batalla tras sufrir atentado en Bogotá</h4>
                <img src="https://d2yoo3qu6vrk5d.cloudfront.net/pulzo-lite/images-resized/PP4714370-s-o.webp" />
                <p>El precandidato presidencial, de 39 años de edad, <br /> recibió varios disparos el pasado  <br /> sábado 7 de junio durante un evento político en la localidad de Fontibón.</p>
                <button>Ver noticias</button>            
              </div>

              <div class="sec3">
                  <h4>"Libertad o muerte": Petro desafía a EE. UU. y a Trump para respaldar a Maduro en Venezuela</h4>
                  <img src="https://d2yoo3qu6vrk5d.cloudfront.net/pulzo-lite/images-resized/PP4713587-s-o.webp"  />
                  <p>El mandatario cuestionó las últimas decisiones del gobierno norteamericano, <br />
                  como elevar la recompensa por detener al <br /> jefe del régimen venezolano.</p>
                  <button>Ver noticias</button>
              </div>
        </div>

        <div class="sec4">
          <h3>SUSCRÍBETE A NUESTROS BOLETINES</h3>
          <p>Para que estés bien informado, te invitamos a suscribirte a nuestros boletines. Selecciona el que más te guste.</p>
          <input type="text" id="input1" placeholder='Tu correo electronico' /> <input type="text" id="input1" placeholder='Contraseña'/> <button>Suscribirme</button>
        </div>
            
     </div>
    </>
  )
}

export default App
