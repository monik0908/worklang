import React, { useEffect, useState } from "react";
import AdminSidebar from "../components/AdminSidebar";
import axios from "axios";

export default function AdminDashboard() {
  // Estado local para almacenar las estadísticas obtenidas del backend
  const [stats, setStats] = useState({});

  // Hook useEffect para cargar los datos una sola vez cuando el componente se monta
  useEffect(() => {
    // Petición GET a la API para obtener las estadísticas generales
    axios.get("http://localhost/worklang/backend/estadisticas.php").then((res) => {
      // Guardar la respuesta en el estado 'stats'
      setStats(res.data);
    });
  }, []);

  return (
    <div className="admin-panel flex min-h-screen bg-gray-100">
      {/* Sidebar del administrador */}
      <AdminSidebar />

      {/* Contenido principal */}
      <div className="admin-content flex-1 p-6">
        <h2 className="text-3xl font-bold mb-6 text-gray-800">📊 Resumen General</h2>

        {/* Grid responsivo con tarjetas para las estadísticas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {/* Usuarios registrados */}
          <div className="bg-white p-6 rounded-2xl shadow-md flex items-center gap-4">
            <span className="text-4xl">👥</span>
            <div>
              <p className="text-sm text-gray-500">Usuarios registrados</p>
              {/* Muestra el valor o "..." mientras se carga */}
              <p className="text-xl font-semibold">{stats.totalUsuarios ?? "..."}</p>
            </div>
          </div>

          {/* Módulos Camarero */}
          <div className="bg-white p-6 rounded-2xl shadow-md flex items-center gap-4">
            <span className="text-4xl">🍽️</span>
            <div>
              <p className="text-sm text-gray-500">Módulos Camarero</p>
              <p className="text-xl font-semibold">{stats.camareros ?? "..."}</p>
            </div>
          </div>

          {/* Módulos Recepcionista */}
          <div className="bg-white p-6 rounded-2xl shadow-md flex items-center gap-4">
            <span className="text-4xl">🏨</span>
            <div>
              <p className="text-sm text-gray-500">Módulos Recepcionista</p>
              <p className="text-xl font-semibold">{stats.recepcionistas ?? "..."}</p>
            </div>
          </div>

          {/* Total Módulos */}
          <div className="bg-white p-6 rounded-2xl shadow-md flex items-center gap-4">
            <span className="text-4xl">📚</span>
            <div>
              <p className="text-sm text-gray-500">Total Módulos</p>
              <p className="text-xl font-semibold">{stats.totalModulos ?? "..."}</p>
            </div>
          </div>

          {/* Últimos inicios de sesión */}
          <div className="bg-white p-6 rounded-2xl shadow-md col-span-1 md:col-span-2 lg:col-span-3">
            <h3 className="text-lg font-semibold text-gray-700 mb-4 text-center">🕓 Últimos inicios de sesión</h3>
            <div className="flex flex-col items-center justify-center space-y-2">
              {/* Mapea las fechas recibidas en el arreglo 'ultimosLogins' */}
              {stats.ultimosLogins?.length > 0 ? (
                stats.ultimosLogins.map((fecha, index) => (
                  <div key={index} className="text-gray-600">{fecha}</div>
                ))
              ) : (
                <div className="text-gray-600">Cargando...</div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
