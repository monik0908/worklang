// src/components/PrivateRoute.jsx
import React from 'react';
import { Navigate } from 'react-router-dom';

/**
 * Componente PrivateRoute para proteger rutas que requieren autenticación.
 * 
 * - Verifica si existe un token de autenticación en localStorage.
 * - Si el token existe, renderiza los componentes hijos (children).
 * - Si no existe token, redirige al usuario a la página de login (/login).
 * 
 * Uso típico: envolver componentes o rutas que solo pueden ver usuarios autenticados.
 * 
 * @param {React.ReactNode} children - Componentes que serán renderizados si el usuario está autenticado.
 * @returns {React.ReactNode} - Componente hijo o redirección.
 */
export default function PrivateRoute({ children }) {
  // Obtiene el token de autenticación almacenado localmente
  const token = localStorage.getItem('token');

  // Si hay token, renderiza los hijos, sino redirige a /login
  return token ? children : <Navigate to="/login" />;
}
