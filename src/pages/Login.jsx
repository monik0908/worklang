// src/pages/Login.jsx
// Componente que renderiza el formulario de inicio de sesión para usuarios.
// Permite ingresar nombre de usuario y contraseña, valida las credenciales
// a través de una llamada a la API y redirige según el rol obtenido.
// Muestra mensajes de éxito o error durante el proceso de login.

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { login } from '../services/api'; // Función que realiza la petición de login al backend
import './Auth.css'; // Estilos específicos para los formularios de autenticación
import logo from '../assets/logo.png'; // Logo de la aplicación

export default function Login() {
  // Estados locales para controlar inputs y mensajes de feedback
  const [nombre, setNombre] = useState('');
  const [contraseña, setContraseña] = useState('');
  const [mensaje, setMensaje] = useState('');

  const navigate = useNavigate();

  // Función que maneja el evento submit del formulario de login
  const manejarLogin = async (e) => {
    e.preventDefault(); // Previene recarga de página al enviar formulario
    try {
      // Llamada a la función login del servicio API, con usuario y contraseña
      const res = await login(nombre, contraseña);

      // Guardar token y datos del usuario en localStorage para sesión persistente
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('id_usuario', res.data.id_usuario);
      localStorage.setItem('rol', res.data.rol);

      setMensaje('✅ ¡Login exitoso!');

      // Redirigir a rutas distintas según el rol del usuario (administrador o usuario común)
      if (res.data.rol === 'administrador') {
        setTimeout(() => navigate('/admin/dashboard'), 1500); // Delay para mostrar mensaje
      } else {
        setTimeout(() => navigate('/modulos'), 1500);
      }
    } catch {
      // En caso de error en login, mostrar mensaje de error
      setMensaje('❌ Nombre o contraseña incorrectos. ');
    }
  };

  return (
    <div className="auth-container">
      {/* Logo de la aplicación */}
      <div className="auth-logo">
        <img src={logo} alt="WorkLang logo" />
      </div>

      {/* Contenedor del formulario de login */}
      <div className="auth-form-wrapper">
        <form onSubmit={manejarLogin} className="auth-form">
          <h2>Iniciar Sesión</h2>

          {/* Campo para ingresar nombre de usuario */}
          <input
            type="text"
            placeholder="Nombre de usuario"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
          />

          {/* Campo para ingresar contraseña */}
          <input
            type="password"
            placeholder="Contraseña"
            value={contraseña}
            onChange={(e) => setContraseña(e.target.value)}
            required
          />

          {/* Botón para enviar formulario */}
          <button>Entrar</button>

          {/* Mostrar mensaje de éxito o error */}
          {mensaje && (
            <p className={`mensaje ${mensaje.includes('❌') ? 'error' : 'success'}`}>
              {mensaje}
            </p>
          )}

          {/* Enlaces adicionales para registro y página principal */}
          <p className="extra-links">
            ¿No tienes cuenta? <Link to="/register">Regístrate aquí</Link>
          </p>
          <p className="extra-links">
            <Link to="/">Ir a la página principal</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
