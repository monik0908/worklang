import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminSidebar from "../components/AdminSidebar";
import './tablas.css';

export default function ControlProgreso() {
  // Estado local para almacenar los datos de progreso obtenidos desde la API
  const [progreso, setProgreso] = useState([]);
  // Estado para manejar el filtro de usuario por texto
  const [usuarioFiltro, setUsuarioFiltro] = useState("");

  useEffect(() => {
    // Se ejecuta solo una vez al montar el componente
    // Hace una petición GET al backend para obtener todos los datos de progreso
    axios.get(`${import.meta.env.VITE_API_BASE_URL}/progresoGlobal.php`).then((res) => {
      // Guarda la respuesta en el estado 'progreso'
      setProgreso(res.data);
    });
  }, []);

  return (
    <div className="admin-panel">
      {/* Sidebar de navegación del administrador */}
      <AdminSidebar />

      {/* Contenido principal */}
      <div className="admin-content">
        <h2>Control de Progreso</h2>

        {/* Campo para filtrar la tabla por nombre de usuario */}
        <label className="block mb-2">
          Filtrar por usuario:
          <input
            type="text"
            value={usuarioFiltro}
            onChange={(e) => setUsuarioFiltro(e.target.value)} // Actualiza el filtro
            className="border p-1 ml-2"
            placeholder="Escribe el nombre"
          />
        </label>

        {/* Tabla que muestra el progreso filtrado por usuario */}
        <table className="admin-table">
          <thead>
            <tr>
              <th>Usuario</th>
              <th>Módulo</th>
              <th>Progreso</th>
            </tr>
          </thead>
          <tbody>
            {/* Filtra el arreglo 'progreso' según el texto escrito en el filtro */}
            {progreso
              .filter((p) =>
                p.nombre.toLowerCase().includes(usuarioFiltro.toLowerCase())
              )
              // Mapea los elementos filtrados y genera una fila por cada uno
              .map((p, i) => (
                <tr key={i}>
                  <td>{p.nombre}</td>
                  <td>{p.modulo}</td>
                  <td>{p.progreso}%</td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
