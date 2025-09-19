import React from 'react'

function Calendar() {
  return (
    <div>
        <div className='container_calendar'>
            <h4>cargar datos</h4>

            <label htmlFor="fecha"></label>
            <input type="date" />

            <label htmlFor="valor"></label>
            <input type="number" />

            <label htmlFor="descripcion"></label>
            <input type="text" />
            
            <button>Guardar</button>
        </div>
      
    </div>
  )
}

export default Calendar
