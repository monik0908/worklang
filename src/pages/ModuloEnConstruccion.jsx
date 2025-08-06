// src/pages/ModuloEnConstruccion.jsx
// Componente simple que muestra un mensaje visual y textual indicando que un módulo está en construcción.
// Se utiliza para rutas o módulos aún no disponibles, en este caso para el módulo "Recepcionista" (lecciones 6-10).

import React from 'react';
import construccion from "../assets/construccion.jpg";

export default function ModuloEnConstruccion() {
  return (
    <div style={{ textAlign: 'center', padding: '3rem' }}>
      <img
        src={construccion}
        alt="Módulo en construcción"
        style={{ width: '400px', height: '200px', marginBottom: '2rem' }}
      />
      <h2>🚧 ¡Este módulo está en construcción! 🚧</h2>
      <p>
        Lo sentimos, el módulo de Recepcionista (6-10) aún no está disponible en WorkLang.<br />
        Estamos trabajando para ofrecerte el mejor contenido pronto.
      </p>
    </div>
  );
}
