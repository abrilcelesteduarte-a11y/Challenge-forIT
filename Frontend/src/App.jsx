import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [tareas, setTareas] = useState([]);
  const [nuevaTarea, setNuevaTarea] = useState('');

  useEffect(() => {
    obtenerTareas();
  }, []);

  const obtenerTareas = async () => {
    try {
      const res = await axios.get('http://localhost:3000/tareas');
      setTareas(res.data);
    } catch (error) {
      console.error("Error al obtener tareas", error);
    }
  };

  const agregarTarea = async () => {
    if (!nuevaTarea) return;
    try {
      await axios.post('http://localhost:3000/tareas', { titulo: nuevaTarea });
      setNuevaTarea('');
      obtenerTareas();
    } catch (error) {
      console.error("Error al agregar tarea", error);
    }
  };

  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif', textAlign: 'center' }}>
      <h1>✅ Mi Lista de Tareas</h1>
      <div style={{ marginBottom: '20px' }}>
        <input 
          value={nuevaTarea} 
          onChange={(e) => setNuevaTarea(e.target.value)} 
          placeholder="¿Qué tenés que hacer?" 
          style={{ padding: '10px', width: '250px', borderRadius: '5px', border: '1px solid #ccc' }}
        />
        <button onClick={agregarTarea} style={{ padding: '10px 20px', marginLeft: '10px', cursor: 'pointer', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '5px' }}>
          Agregar
        </button>
      </div>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {tareas.map((t, index) => (
          <li key={index} style={{ background: '#f4f4f4', margin: '10px auto', padding: '10px', width: '300px', borderRadius: '5px', borderLeft: '5px solid #28a745' }}>
            {t.titulo}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
