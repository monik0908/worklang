import React from "react";
import "./AdminSidebar.css";

import { Link } from "react-router-dom";

export default function AdminSidebar() {
  return (
    //panel de acceso a diferentes vistas para el administrador
    <aside className="admin-navbar-horizontal">
      <Link to="/admin/dashboard">🏠 Panel</Link>
      <Link to="/admin/usuarios">👥 Usuarios</Link>
      <Link to="/admin/ejercicios">📝 Ejercicios</Link>
      <Link to="/admin/progreso">📊 Progreso</Link>
    </aside>
  );
}
