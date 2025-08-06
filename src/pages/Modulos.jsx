// src/pages/Modulos.jsx
// Componente que muestra una selección visual de módulos disponibles para el usuario.
// Permite elegir entre los módulos "Camarero" y "Recepcionista".
// Al hacer clic en una tarjeta, guarda el módulo seleccionado en localStorage y navega a la página del módulo correspondiente.
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Modulos.css';
import camarero from "../assets/camarero.jpg";
import recepcionista from "../assets/recepcionista.jpg";

export default function Modulos() {
  const navigate = useNavigate();

  // Función que almacena el módulo seleccionado y redirige a la ruta específica del módulo.
  const irAModulo = (modulo) => {
    localStorage.setItem('rol_funcional', modulo);
    navigate(`/modulo/${modulo}`);
  };

  return (
    <div className="modulos-container">

      <header className="modulos-header">
        <h1>Elige un módulo para comenzar</h1>
      </header>

      <div className="modulos-grid">
        {/* Tarjeta para el módulo Camarero */}
        <div className="modulo-card" onClick={() => irAModulo('camarero')}>
          <img src={camarero} alt="Módulo de Camarero" />
          <h2>Camarero</h2>
          <p>Aprende a atender clientes en un restaurante.</p>
        </div>

        {/* Tarjeta para el módulo Recepcionista */}
        <div className="modulo-card" onClick={() => irAModulo('recepcionista')}>
          <img src={recepcionista} alt="Módulo de Recepcionista" />
          <h2>Recepcionista</h2>
          <p>Practica el idioma en recepción de hoteles.</p>
        </div>
      </div>
    </div>
  );
}
