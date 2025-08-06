// src/pages/Dashboard.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const navigate = useNavigate();

  const cerrarSesion = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Bienvenido al panel de usuario</h1>
      <button onClick={cerrarSesion}>Cerrar sesión</button>
    </div>
  );
}
