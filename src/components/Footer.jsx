import React from 'react';

/**
 * Componente Footer para mostrar el pie de página del sitio.
 * 
 * - Utiliza un fondo verde (#00B894).
 * - Texto en gris oscuro con padding vertical y centrado.
 * - Muestra el año actual dinámicamente.
 * - Incluye información de contacto.
 */
export default function Footer() {
  return (
    <footer 
      style={{ backgroundColor: '#00B894' }} // Color de fondo verde
      className="text-gray-800 py-6 mt-12 text-center text-sm" // Estilos Tailwind para texto, padding, margen, centrado y tamaño de fuente
    >
      <div className="container mx-auto px-4">
        {/* Año actual dinámico y nombre de la app */}
        <p>© {new Date().getFullYear()} WorkLang. Todos los derechos reservados.</p>

        {/* Información de contacto */}
        <p className="mt-2">Contacto: worklang2025@gmail.com</p>
      </div>
    </footer>
  );
}
