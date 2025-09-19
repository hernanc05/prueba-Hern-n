import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY);

function App() {
  const [verduras, setverduras] = useState([]);

  useEffect(() => {
    getUsers();
  }, []);

  async function getUsers() {
    const { data } = await supabase.from("verduras").select();
    setverduras(data);
  }

  return (
    <>
    <h4>Store</h4>
    <div className="cont">
        <div className="container">
            {verduras.map((verdu) => (
            <div className="container_veduras">
                {verdu.id}{verdu.imag} <br/> {verdu.nombre} <br/> {verdu.precio} <br/> {verdu.descripcion}
            </div>
            
            ))}
        </div>

         <div className="container">
        {verduras.map((verdu) => (
          <div className="container_veduras">
              {verdu.id}{verdu.imag} <br/> {verdu.nombre} <br/> {verdu.precio} <br/> {verdu.descripcion}
          </div>
          
        ))}
        
    </div>

     </div>

    
     </>   
    );
}

export default App;