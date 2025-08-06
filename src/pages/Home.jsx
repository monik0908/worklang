// src/pages/Home.jsx
// Componente principal de la página de inicio (Home) de la aplicación.
// Presenta un carrusel introductorio, una sección de bienvenida con llamada a la acción,
// y una sección destacando las ventajas de la plataforma mediante tarjetas informativas.

import React from "react";
import Header from "../components/Header"; // (No se usa en este componente actualmente)
import VentajaCard from "../components/VentajaCard"; // Tarjetas que muestran ventajas o características de la plataforma
import ilustracion from "../assets/ilustracion.svg"; // Imagen ilustrativa para la sección de bienvenida
import Carrusel from "../components/Carrusel"; // Componente que muestra un carrusel de imágenes o mensajes
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div
      style={{
        backgroundColor: "#F4F9FF", // Fondo azul claro para toda la página
        minHeight: "100vh",
        width: "100%",
      }}
    >
      {/* Carrusel introductorio con mensajes o imágenes */}
      <Carrusel />

      {/* Sección principal con título, descripción, botón y una ilustración */}
      <section
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-around",
          flexWrap: "wrap", // Para que en pantallas pequeñas los elementos se acomoden verticalmente
          padding: "4rem 2rem",
          backgroundColor: "#E8F8F5", // Fondo verde claro para diferenciar la sección
        }}
      >
        <div
          style={{
            maxWidth: "500px",
            textAlign: "left",
            marginBottom: "2rem",
          }}
        >
          <h1
            style={{
              fontSize: "2.5rem",
              color: "#2C3E50",
              marginBottom: "1rem",
            }}
          >
            Aprende inglés útil para tu trabajo
          </h1>
          <p
            style={{
              color: "#2C3E50",
              fontSize: "1.3rem",
              lineHeight: "1.5",
            }}
          >
            Solo lo que necesitás para trabajar: <br />
            frases reales, tips útiles y lecciones directas.
          </p>
          {/* Botón que redirige a la página de login para comenzar */}
          <Link to="/login">
            <button
              style={{
                backgroundColor: "#00B894",
                color: "#fff",
                padding: "0.9rem 2rem",
                border: "none",
                borderRadius: "8px",
                fontSize: "1rem",
                marginTop: "1.5rem",
                cursor: "pointer",
                boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
              }}
            >
              Comenzar ahora
            </button>
          </Link>
        </div>

        {/* Imagen ilustrativa que acompaña el texto */}
        <img
          src={ilustracion}
          alt="Ilustración"
          style={{ width: "350px", maxWidth: "90%" }}
        />
      </section>

      {/* Sección de ventajas, mostrando características principales con iconos y textos */}
      <section
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          padding: "3rem 1rem",
          gap: "2rem",
          backgroundColor: "#ffffff", // Fondo blanco para esta sección
        }}
      >
        {/* Cada VentajaCard recibe icono, título y texto descriptivo */}
        <VentajaCard
          icono="🧠"
          titulo="Enfoque Real"
          texto="Aprendé frases útiles para tu trabajo, sin rodeos."
        />
        <VentajaCard
          icono="🎧"
          titulo="Audio y Voz"
          texto="Escuchá, repetí y mejorá con reconocimiento de voz."
        />
        <VentajaCard
          icono="📈"
          titulo="Progreso Guardado"
          texto="Seguimos tu avance en cada lección."
        />
        <VentajaCard
          icono="🏆"
          titulo="Ranking y Tests"
          texto="Competí y medí tu nivel con mini-evaluaciones."
        />
      </section>
    </div>
  );
}
