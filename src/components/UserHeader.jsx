import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import logo from '../assets/logo.png';
import './Header.css';

/**
 * Componente UserHeader
 * 
 * Barra superior de la aplicación que incluye el logo, título, botón de volver y cierre de sesión.
 * 
 * Props:
 * - mostrarVolver (boolean): controla si se muestra el botón "Volver". Por defecto es true.
 * 
 * Funcionalidades principales:
 * - Al hacer click en el logo, navega a la página principal "/modulos", excepto si ya está en esa ruta.
 * - Botón "Volver" que redirige según la ruta actual y roles del usuario almacenados en localStorage.
 * - Botón "Cerrar sesión" que elimina el token del almacenamiento local y redirige a la página de login.
 * 
 * Roles y rutas:
 * - Si el usuario es administrador, "volver" lleva a "/admin/dashboard".
 * - Si la ruta actual es un ejercicio o contenido, y existe un rol funcional, navega a "/modulo/{rolFuncional}".
 * - Si la ruta actual es un módulo o cualquier otro caso, vuelve a "/modulos".
 * 
 * @param {Object} props
 * @param {boolean} props.mostrarVolver - Controla visibilidad del botón Volver.
 * @returns JSX.Element
 */
export default function UserHeader({ mostrarVolver = true }) {
  const navigate = useNavigate();
  const location = useLocation();

  // Función para cerrar sesión: elimina token y redirige a login
  const cerrarSesion = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  // Función para navegar a la ruta anterior o página principal según lógica de roles y rutas
  const volver = () => {
    const path = location.pathname;
    const rolFuncional = localStorage.getItem('rol_funcional'); // ejemplo: 'admin', 'camarero', etc.
    const rol = localStorage.getItem('rol');

    console.log('Volver:', { path, rolFuncional, rol });

    if (rol === 'administrador') {
      navigate('/admin/dashboard');
    } else if (path.startsWith('/ejercicio/') || path.startsWith('/contenido/')) {
      if (rolFuncional) {
        navigate(`/modulo/${rolFuncional}`);
      } else {
        // fallback a /modulos si no hay rol funcional
        navigate('/modulos');
      }
    } else if (/^\/modulo/.test(path)) {
      navigate('/modulos');
    } else {
      navigate('/modulos');
    }
  };

  // Al hacer click en el logo, navega a /modulos si no está ya en esa ruta
  const onClickLogo = () => {
    if (location.pathname === '/modulos') return;
    navigate('/modulos');
  };

  return (
    <header className="header">
      <div className="header-left" onClick={onClickLogo} style={{ cursor: 'pointer' }}>
        <img src={logo} alt="Logo de Worklang" className="header-logo" />
        <h1 className="header-title">WorkLang</h1>
      </div>

      <nav>
        {mostrarVolver && (
          <button className="nav-button" onClick={volver}>⬅ Volver</button>
        )}
        <button className="nav-button" onClick={cerrarSesion}>🚪 Cerrar sesión</button>
      </nav>
    </header>
  );
}
