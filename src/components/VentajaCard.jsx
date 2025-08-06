import React from "react";

/**
 * Componente VentajaCard
 * 
 * Representa una tarjeta visual para mostrar una ventaja o beneficio.
 * 
 * Props:
 * - icono: Elemento JSX que representa el ícono o imagen de la ventaja.
 * - titulo: Texto que representa el título o nombre de la ventaja.
 * - texto: Descripción o explicación breve de la ventaja.
 * 
 * Estilos aplicados:
 * - Fondo color azul claro con bordes y sombra para destacar la tarjeta.
 * - Contenido centrado con un tamaño fijo para consistencia visual.
 * 
 * @param {Object} props
 * @param {JSX.Element} props.icono - Icono o elemento gráfico a mostrar.
 * @param {string} props.titulo - Título de la ventaja.
 * @param {string} props.texto - Texto descriptivo de la ventaja.
 * @returns JSX.Element
 */
export default function VentajaCard({ icono, titulo, texto }) {
    return (
        <div style={{
            backgroundColor:"rgb(199, 211, 238)",
            border: "1px solid rgb(119, 202, 142)",  // corregido: espacio entre 'solid' y color
            borderRadius: "12px",
            padding: "1rem",
            width: "220px",
            textAlign: "center",
            boxShadow: "0 0px 10px rgba(31, 43, 214, 0.9)"
        }}>
            <div style={{ fontSize: "2rem" }}>{icono}</div>
            <h3 style={{ color: "#2C3E50" }}>{titulo}</h3>
            <p style={{ color: "#2C3E50" }}>{texto}</p>
        </div>
    );
}
