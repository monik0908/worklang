import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import AdminSidebar from "../components/AdminSidebar";

export default function GestionEjercicios() {
  // Estado para guardar el id de la lección actual (inicia en 1)
  const [leccionId, setLeccionId] = useState(1);
  // Estado para guardar la lista de ejercicios obtenida del backend
  const [ejercicios, setEjercicios] = useState([]);

  // useEffect que se ejecuta cada vez que cambia leccionId
  // Hace una petición GET para obtener los ejercicios de esa lección
  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_BASE_URL}/ejercicios.php?leccion=${leccionId}`).then((res) => {
      setEjercicios(res.data); // Guarda los ejercicios en el estado
    });
  }, [leccionId]);

  // Función memorizada para recargar ejercicios según leccionId actual
  const cargarEjercicios = useCallback(() => {
    axios
      .get(`${import.meta.env.VITE_API_BASE_URL}/ejercicios.php?leccion=${leccionId}`)
      .then((res) => {
        setEjercicios(res.data);
      });
  }, [leccionId]);

  // Ejecuta cargarEjercicios al montar el componente o cuando cambie la función
  useEffect(() => {
    cargarEjercicios();
  }, [cargarEjercicios]);

  // Función para eliminar un ejercicio dado su id
  const eliminarEjercicio = async (id) => {
    try {
      // Llama al endpoint para eliminar el ejercicio
      await axios.post(`${import.meta.env.VITE_API_BASE_URL}/eliminarEjercicio.php`, { id });
      alert("Ejercicio eliminado");
      cargarEjercicios(); // Recarga la lista después de eliminar
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="admin-panel">
      {/* Sidebar para navegación del administrador */}
      <AdminSidebar />

      <div className="admin-content">
        <h3> Gestión de ejercicios </h3>

        {/* Input para seleccionar el número de lección */}
        <label htmlFor="text">Número de lección </label>
        <input
          type="number"
          min={1}
          max={10}
          value={leccionId}
          onChange={(e) => setLeccionId(e.target.value)} // Actualiza el estado leccionId
        />

        {/* Lista de ejercicios */}
        <ul
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "0.5rem", // Espacio vertical entre elementos
          }}
        >
          {/* Mapea la lista de ejercicios para mostrar cada uno */}
          {ejercicios.map((e) => (
            <li key={e.id}>
              <strong>{e.tipo}:</strong> {e.contenido}
              {/* Botón para eliminar el ejercicio */}
              <button onClick={() => eliminarEjercicio(e.id_ejercicio)}>🗑️</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
