import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY);

function App() {
  const [usuarios, setusuarios] = useState([]);

  useEffect(() => {
    getUsers();
  }, []);

  async function getUsers() {
    const { data } = await supabase.from("usuarios").select();
    setusuarios(data);
  }

  return (
    <ul>
      {usuarios.map((usu) => (
        <li key={usu.id}>{usu.nombre} {usu.email} {usu.telefono}</li>
      ))}
    </ul>
  );
}

export default App;