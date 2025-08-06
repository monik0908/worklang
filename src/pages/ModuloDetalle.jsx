// src/pages/ModuloDetalle.jsx
// Componente que muestra el detalle de un módulo seleccionado (ej. camarero o recepcionista).
// Presenta los distintos sub-módulos o lecciones con sus ejercicios, 
// mostrando el progreso del usuario en cada uno y bloqueando los módulos
// que no estén desbloqueados (el anterior debe estar completado al 100%).
// Realiza peticiones a la API para obtener el progreso guardado del usuario.

import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import UserHeader from "../components/UserHeader"; // Header para usuarios autenticados (no usado en JSX pero importado)
import './ModuloDetalle.css';
import axios from 'axios';

export default function ModuloDetalle() {
  const { id } = useParams(); // 'camarero' o 'recepcionista'
  const [progreso, setProgreso] = useState({});

  // Mapea tipos legibles a claves usadas en la base de datos/progreso
  const mapTipo = {
    'Opción Múltiple': 'multiple',
    'Rellenar frases': 'rellenar',
    'Emparejar frases': 'emparejar',
    'Verdadero/Falso': 'test',
    'Ordenar frases': 'ordenar',
    'Seleccionar la palabra correcta': 'seleccionar',
    'Audio': 'audio'
  };

  // Datos estáticos de módulos, con nombre, descripción y rutas (lecciones con ejercicios)
  const modulosData = {
    camarero: {
      nombre: 'Camarero',
      descripcion: 'Aprende a comunicarte con clientes en restaurantes.',
      rutas: [
        { titulo: 'Módulo 1: Saludos al cliente', ejercicios: ['Opción Múltiple', 'Ordenar frases'] },
        { titulo: 'Módulo 2: Tomar la orden', ejercicios: ['Rellenar frases', 'Emparejar frases'] },
        { titulo: 'Módulo 3: Recomendar platos', ejercicios: ['Verdadero/Falso', 'Ordenar frases'] },
        { titulo: 'Módulo 4: Responder dudas de clientes', ejercicios: ['Opción Múltiple', 'Seleccionar la palabra correcta'] },
        { titulo: 'Módulo 5: Recibir el pago y despedida', ejercicios: ['Audio', 'Ordenar frases'] }
      ]
    },
    recepcionista: {
      nombre: 'Recepcionista',
      descripcion: 'Practica atención en hoteles y llamadas.',
      rutas: [
        { titulo: 'Módulo 1: Dar la bienvenida al huésped', ejercicios: ['Opción Múltiple', 'Ordenar frases'] },
        { titulo: 'Módulo 2: Verificar reserva', ejercicios: ['Rellenar frases', 'Emparejar frases'] },
        { titulo: 'Módulo 3: Explicar servicios del hotel', ejercicios: ['Opción Múltiple', 'Seleccionar la palabra correcta'] },
        { titulo: 'Módulo 4: Resolver quejas o problemas', ejercicios: ['Verdadero/Falso', 'Ordenar frases'] },
        { titulo: 'Módulo 5: Proceso de checkout', ejercicios: ['Audio', 'Ordenar frases'] }
      ]
    }
  };

  const modulo = modulosData[id];

  // Función que determina si una lección está desbloqueada (la anterior debe estar 100% completa)
  const estaDesbloqueado = idx => {
    if (idx === 0) return true;
    const prevProgreso = progreso[`leccion-${idx - 1}`];
    return prevProgreso?.__total === 100;
  };

  // Calcula el porcentaje total de progreso de la lección según los tipos completados
  // Cada tipo completado (>=100%) suma proporcionalmente al total
  const calcularProgresoLeccion = (progresoTipos, tiposEsperados) => {
    let completados = 0;
    tiposEsperados.forEach(tipo => {
      const tipoKey = mapTipo[tipo];
      if (progresoTipos?.[tipoKey] >= 100) {
        completados += 1;
      }
    });
    const porcentaje = Math.round((completados / tiposEsperados.length) * 100);
    return porcentaje;
  };

  // useEffect para cargar el progreso del usuario por cada lección del módulo
  useEffect(() => {
    const fetchProgreso = async () => {
      const usuario_id = localStorage.getItem('id_usuario');
      const nuevo = {};

      for (let i = 0; i < modulo.rutas.length; i++) {
        // El id de lección depende del módulo (offset 0 para camarero, 5 para recepcionista)
        const leccionId = (id === 'camarero' ? 0 : 5) + i + 1;

        try {
          // Petición POST para obtener el progreso del usuario en la lección actual
          const res = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/progreso.php`, {
            id_usuario: usuario_id,
            id_leccion: leccionId
          });

          console.log(`Lección ${leccionId} →`, res.data);

          const progresoTipos = res.data || {};
          // Se calcula el total de progreso de la lección con los tipos esperados
          const total = calcularProgresoLeccion(progresoTipos, modulo.rutas[i].ejercicios);
          progresoTipos.__total = total;
          nuevo[`leccion-${i}`] = progresoTipos;

        } catch (err) {
          console.error("Error al obtener progreso:", err);
        }
      }

      setProgreso(nuevo);
    };

    if (modulo) fetchProgreso();
  }, [id, modulo]);

  if (!modulo) {
    return <div style={{ padding: '2rem' }}><h2>Módulo no encontrado</h2></div>;
  }

  return (
    <>
      <div className="modulo-content">
        <h1>{modulo.nombre}</h1>
        <p className="descripcion">{modulo.descripcion}</p>

        {modulo.rutas.map((ruta, idx) => {
          const desbloqueado = estaDesbloqueado(idx);
          const leccionId = (id === 'camarero' ? 0 : 5) + idx + 1;
          const progresoTipos = progreso[`leccion-${idx}`] || {};
          const totalProgreso = progresoTipos.__total || 0;

          return (
            <div key={idx} className={`ruta-card ${desbloqueado ? '' : 'locked'}`}>
              <h2>{ruta.titulo} {!desbloqueado && '🔒'}</h2>

              {/* Botón para ver contenido general del módulo o redirigir a página en construcción */}
              <Link
                to={Number(leccionId) >= 6 ? "/moduloenconstruccion" : `/contenido/${leccionId}`}
                className={`ejercicio-btn ${!desbloqueado ? 'disabled' : ''}`}
                style={{ pointerEvents: desbloqueado ? 'auto' : 'none' }}
              >
                📘 Ver Contenido
              </Link>

              {/* Botones para cada tipo de ejercicio dentro del módulo */}
              <div className="ejercicios">
                {ruta.ejercicios.map((tipoStr, i) => {
                  const categoria = mapTipo[tipoStr];
                  const to = Number(leccionId) >= 6
                    ? "/moduloenconstruccion"
                    : `/ejercicio/${leccionId}/${categoria}`;
                  const hecho = progresoTipos?.[categoria] >= 100;

                  return (
                    <Link
                      key={i}
                      to={to}
                      className={`ejercicio-btn ${!desbloqueado ? 'disabled' : ''} ${hecho ? 'hecho' : ''}`}
                      style={{ pointerEvents: desbloqueado ? 'auto' : 'none' }}
                    >
                      {tipoStr} {hecho && '✅'}
                    </Link>
                  );
                })}
              </div>

              {/* Barra visual y texto con el progreso general en la lección */}
              <div className="progreso-barra">
                <div className="progreso-texto">Progreso: {totalProgreso}%</div>
                <div className="progreso-contenedor">
                  <div className="progreso" style={{ width: `${totalProgreso}%` }}></div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
