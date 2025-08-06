// Componente Register
// Formulario para que nuevos usuarios puedan registrarse en la aplicación.
// Gestiona estado local para nombre de usuario, correo electrónico, contraseña y mensajes de feedback.
// Al enviar el formulario, llama a la función register del API para crear el usuario.
// Si el registro es exitoso, muestra mensaje de éxito y redirige al login después de 1.5 segundos.
// Si falla, muestra un mensaje de error.
// Incluye enlaces para ir al login y a la página principal.

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { register } from '../services/api';
import './Auth.css';
import logo from '../assets/logo.png';

export default function Register() {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [contraseña, setContraseña] = useState('');
  const [mensaje, setMensaje] = useState('');
  const navigate = useNavigate();

  const manejarRegistro = async (e) => {
    e.preventDefault();
    try {
      await register(nombre, email, contraseña);
      setMensaje('✅ Registro exitoso.');
      setTimeout(() => navigate('/login'), 1500);
    } catch  {
      setMensaje('❌ El registro falló. Verifica los datos.');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-logo">
        <img src={logo} alt="WorkLang logo" />
      </div>
      <div className="auth-form-wrapper">
        <form onSubmit={manejarRegistro} className="auth-form">
          <h2>Registrarse</h2>
          <input
            type="text"
            placeholder="Nombre de usuario"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Correo electrónico"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Contraseña"
            value={contraseña}
            onChange={(e) => setContraseña(e.target.value)}
            required
          />
          <button>Registrarse</button>
          {mensaje && (
            <p className={`mensaje ${mensaje.includes('❌') ? 'error' : 'success'}`}>
              {mensaje}
            </p>
          )}
          <p className="extra-links">
            ¿Ya tienes cuenta? <Link to="/login">Inicia sesión aquí</Link>
          </p>
          <p className="extra-links">
            <Link to="/">Ir a la página principal</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
