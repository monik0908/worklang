import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminSidebar from "../components/AdminSidebar";
import './tablas.css';

export default function GestionUsuarios() {
  // Estado que guarda la lista de usuarios obtenida desde el backend
  const [usuarios, setUsuarios] = useState([]);
  // Estado para saber qué usuario está en modo edición (almacena su id)
  const [editandoId, setEditandoId] = useState(null);
  // Estado que almacena los datos del formulario cuando se edita un usuario
  const [formData, setFormData] = useState({});

  // Al montar el componente, se realiza una petición para obtener los usuarios
  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_BASE_URL}/usuarios.php`).then((res) => {
      setUsuarios(res.data); // Guarda la lista de usuarios
    });
  }, []);

  // Activa el modo edición para un usuario y rellena formData con sus datos actuales
  const handleEditar = (usuario) => {
    setEditandoId(usuario.id_usuario);
    setFormData({
      nombre: usuario.nombre,
      email: usuario.email,
      rol: usuario.rol,
    });
  };

  // Actualiza el estado formData conforme el usuario escribe en los inputs
  const handleCambiar = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Envía los datos actualizados al backend para guardar los cambios
  const handleActualizar = async (id_usuario) => {
    try {
      await axios.post(`${import.meta.env.VITE_API_BASE_URL}/actualizarUsuario.php`, {
        id_usuario,
        ...formData,
      });
      alert("Usuario actualizado");

      // Actualiza localmente el estado usuarios para reflejar los cambios sin recargar
      setUsuarios((prev) =>
        prev.map((u) =>
          u.id_usuario === id_usuario
            ? { ...u, nombre: formData.nombre, email: formData.email, rol: formData.rol }
            : u
        )
      );
      setEditandoId(null); // Sale del modo edición
    } catch (error) {
      console.error(error);
      alert("Error al actualizar usuario");
    }
  };

  return (
    <div className="admin-panel">
      <AdminSidebar />
      <div className="admin-content">
        <h3>Gestión de usuarios</h3>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Email</th>
              <th>Rol</th>
              <th>Progreso</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {/* Mapea la lista de usuarios para mostrar sus datos en la tabla */}
            {usuarios.map((u) => (
              <tr key={u.id_usuario}>
                <td>
                  {/* Si está en modo edición muestra un input, sino texto */}
                  {editandoId === u.id_usuario ? (
                    <input
                      type="text"
                      name="nombre"
                      value={formData.nombre}
                      onChange={handleCambiar}
                    />
                  ) : (
                    u.nombre
                  )}
                </td>
                <td>
                  {editandoId === u.id_usuario ? (
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleCambiar}
                    />
                  ) : (
                    u.email
                  )}
                </td>
                <td>
                  {editandoId === u.id_usuario ? (
                    <select name="rol" value={formData.rol} onChange={handleCambiar}>
                      <option value="usuario">usuario</option>
                      <option value="administrador">administrador</option>
                    </select>
                  ) : (
                    u.rol
                  )}
                </td>
                <td>{u.progreso}%</td>
                <td>
                  {/* Botones para actualizar/cancelar o para entrar en modo edición */}
                  {editandoId === u.id_usuario ? (
                    <>
                      <button onClick={() => handleActualizar(u.id_usuario)}>Actualizar</button>
                      <button onClick={() => setEditandoId(null)}>Cancelar</button>
                    </>
                  ) : (
                    <button onClick={() => handleEditar(u)}>Editar</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
