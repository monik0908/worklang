// src/pages/Ejercicio.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import UserHeader from "../components/UserHeader";
import './Ejercicio.css';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import { getEjercicio } from '../services/api'; // ajusta la ruta si es necesario
import MultipleChoice from '../components/ejercicios/MultipleChoice';
import FillInBlanks from '../components/ejercicios/FillInBlanks';
import MatchPhrases from '../components/ejercicios/MatchPhrases';
import TrueFalse from '../components/ejercicios/TrueFalse';
import OrderSentences from '../components/ejercicios/OrderSentences';
import SelectWord from '../components/ejercicios/SelectWord';
import AudioExercise from '../components/ejercicios/AudioExercise';

export default function Ejercicio() {
  // Obtener parámetros de la URL: id_leccion y tipo de ejercicio
  const { id: id_leccion, tipo } = useParams();
  // Estado para almacenar la lista de ejercicios recibidos desde el backend
  const [ejercicios, setEjercicios] = useState([]);
  // Estado para llevar la cuenta del índice del ejercicio actual
  const [indice, setIndice] = useState(0);
  // Estado para guardar la respuesta del usuario en el ejercicio actual
  const [respuesta, setRespuesta] = useState('');
  // Estado para mostrar mensajes de retroalimentación (correcto/incorrecto)
  const [feedback, setFeedback] = useState('');
  // Estado para indicar si el usuario terminó todos los ejercicios
  const [ejercicioTerminado, setEjercicioTerminado] = useState(false);
  // Estado para marcar si la respuesta actual fue correcta (true), incorrecta (false) o indefinida (null)
  const [respuestaCorrecta, setRespuestaCorrecta] = useState(null);

  // Hook para redireccionar a otras rutas
  const navigate = useNavigate();

  // useEffect para cargar los ejercicios al montar el componente o cambiar id_leccion o tipo
  useEffect(() => {
    // Función asincrónica que obtiene los ejercicios desde el backend
    const fetchEjercicios = async () => {
      try {
        console.log("Enviando a backend:", { id_leccion, tipo });

        // Llamada a la función getEjercicio para obtener los ejercicios desde API
        const res = await getEjercicio(id_leccion, tipo);

        // Manejo de error desde la respuesta del backend
        if (res.data?.error) {
          console.error("Error desde backend:", res.data.error);
        } else {
          // Guardar los ejercicios en el estado
          setEjercicios(res.data);
        }
      } catch (error) {
        // Captura errores en la llamada API
        console.error('Error al cargar ejercicios:', error);
      }
    };

    console.log("Enviando datos a backend:", { id_leccion, tipo });
    fetchEjercicios();
  }, [id_leccion, tipo]);

  // Función que se ejecuta al pulsar el botón "Siguiente" para validar la respuesta y avanzar
  const handleSiguiente = async () => {
    // Obtener ejercicio actual
    const actual = ejercicios[indice];
    let esCorrecta = false;

    // Validación para ejercicios tipo multiple choice
    if (tipo === 'multiple') {
      // Buscar la opción correcta dentro de las opciones
      const correcta = actual.opciones.find(op => op.es_correcta === 1);
      // Comparar la respuesta del usuario con la correcta (ignorando mayúsculas y espacios)
      esCorrecta = correcta?.texto_opcion.toLowerCase() === respuesta.trim().toLowerCase();
    } else {
      // Para otros tipos, comparar directamente con respuesta correcta
      esCorrecta = respuesta.trim().toLowerCase() === actual.respuesta_correcta?.toLowerCase();
    }

    // Si la respuesta es incorrecta:
    if (!esCorrecta) {
      setRespuestaCorrecta(false); // marcar incorrecto
      setFeedback('❌ Incorrecto. Intenta de nuevo.');
      // Limpiar mensaje y respuesta después de 1.5 segundos
      setTimeout(() => {
        setRespuestaCorrecta(null);
        setFeedback('');
        setRespuesta('');
      }, 1500);
      return; // salir para que el usuario intente otra vez
    }

    // Si la respuesta es correcta, enviar la respuesta al backend para guardar
    try {
      const res = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/guardar_respuesta.php`, {
        id_usuario: localStorage.getItem("id_usuario"),
        id_ejercicio: actual.id_ejercicio,
        respuesta_usuario: respuesta.trim()
      });
      console.log("Respuesta guardada:", res.data);
    } catch (err) {
      console.error("Error al guardar respuesta:", err);
    }

    // Marcar respuesta correcta y mostrar mensaje positivo
    setRespuestaCorrecta(true);
    setFeedback('✅ ¡Correcto!');
    // Después de 1.5 segundos limpiar y avanzar al siguiente ejercicio o marcar terminado
    setTimeout(() => {
      setRespuestaCorrecta(null);
      setFeedback('');
      setRespuesta('');

      if (indice < ejercicios.length - 1) {
        setIndice(indice + 1);
      } else {
        setEjercicioTerminado(true); // indicar que ya terminó todos los ejercicios
      }
    }, 1500);
  };

  // Mostrar mensaje mientras se cargan los ejercicios
  if (ejercicios.length === 0) return <p>Cargando ejercicios...</p>;

  // Obtener el ejercicio actual según índice
  const ejercicioActual = ejercicios[indice];

  // Función auxiliar para preparar los pares de preguntas y respuestas en ejercicios tipo "emparejar"
  const paresEmparejar = () => {
    if (tipo !== 'emparejar') return [];

    // Separar contenido en líneas y filtrar líneas vacías y que no empiecen con "Empareja"
    const lineas = ejercicioActual.contenido
      .split('\n')
      .filter((line) => line.trim() && !line.toLowerCase().startsWith('empareja'));

    // Extraer preguntas (líneas que comienzan con número + ".")
    const preguntas = lineas.filter(line => line.match(/^\d+\./));
    // Extraer respuestas (líneas que comienzan con letra mayúscula + ".")
    const respuestas = lineas.filter(line => line.match(/^[A-Z]\./));

    console.log('Preguntas:', preguntas);
    console.log('Respuestas:', respuestas);

    // Mapear preguntas con todas las opciones de respuestas posibles
    return preguntas.map((pregunta) => ({
      numero: pregunta.split('.')[0], // número de la pregunta
      textoPregunta: pregunta.slice(3).trim(), // texto de la pregunta
      opciones: respuestas.map(res => ({
        letra: res.split('.')[0], // letra identificadora de respuesta
        texto: res.slice(2).trim() // texto de la respuesta
      }))
    }));
  };

  console.log("Ejercicio actual:", ejercicioActual);
  console.log("Respuesta actual:", respuesta);

  // Función para renderizar el componente correspondiente según el tipo de ejercicio
  const renderTipoEjercicio = () => {
    switch (tipo) {
      case 'multiple':
        return (
          <MultipleChoice
            pregunta={ejercicioActual.contenido}
            opciones={ejercicioActual.opciones}
            respuesta={respuesta}
            setRespuesta={setRespuesta}
          />
        );
      case 'rellenar':
        return (
          <FillInBlanks
            contenido={ejercicioActual.contenido}
            respuesta={respuesta}
            setRespuesta={setRespuesta}
            estado={respuestaCorrecta}
          />
        );
      case 'emparejar':
        return (
          <MatchPhrases
            contenido={paresEmparejar()}
            respuesta={respuesta}
            setRespuesta={setRespuesta}
          />
        );
      case 'test':
        return (
          <TrueFalse
            contenido={ejercicioActual.contenido}
            respuesta={respuesta}
            setRespuesta={setRespuesta}
          />
        );
      case 'ordenar':
        return (
          <OrderSentences
            oracion={ejercicioActual.contenido}
            respuesta={respuesta}
            setRespuesta={setRespuesta}
          />
        );
      case 'seleccionar':
        return (
          <SelectWord
            contenido={ejercicioActual.contenido}
            respuesta={respuesta}
            setRespuesta={setRespuesta}
          />
        );
      case 'audio':
        return (
          <AudioExercise
            audioUrl={ejercicioActual.contenido}
            respuesta={respuesta}
            setRespuesta={setRespuesta}
          />
        );
      default:
        return <p>Tipo de ejercicio no soportado</p>;
    }
  };

  return (
    <>
      <div style={{ padding: '2rem', maxWidth: '600px', margin: '0 auto' }}>
        {/* Mostrar el número del ejercicio actual y total */}
        <h2>Ejercicio {indice + 1} de {ejercicios.length}</h2>
        <div style={{ margin: '20px 0' }}>
          {/* Renderizar componente del tipo de ejercicio actual */}
          {renderTipoEjercicio()}
        </div>
        {/* Mostrar feedback al usuario */}
        {feedback && <p className="feedback">{feedback}</p>}
        {/* Botón para enviar respuesta y pasar al siguiente ejercicio */}
        <button
          onClick={handleSiguiente}
          disabled={!respuesta}
          style={{ padding: '10px 20px', cursor: respuesta ? 'pointer' : 'not-allowed' }}
        >
          Enviar Respuesta
        </button>

        {/* Animación para mostrar mensaje de finalización de ejercicios */}
        <AnimatePresence>
          {ejercicioTerminado && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.4 }}
              style={{
                background: '#fff',
                padding: '2rem',
                borderRadius: '20px',
                boxShadow: '0 0 20px rgba(0,0,0,0.2)',
                position: 'fixed',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                zIndex: 999,
                textAlign: 'center',
                maxWidth: '90%',
              }}
            >
              <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>🎉 ¡Ejercicios completados!</h2>
              <p>Has terminado todos los ejercicios de este tipo.</p>
              <div style={{ marginTop: '1.5rem' }}>
                {/* Botón para volver al módulo (ruta fija o dinámica) */}
                <button
                  onClick={() => navigate('/modulo/camarero')} // o dinámico con /modulo/${localStorage.getItem('rol')}
                  style={{
                    padding: '10px 20px',
                    marginRight: '10px',
                    background: '#4CAF50',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '10px',
                    cursor: 'pointer'
                  }}
                >
                  Volver al módulo
                </button>
                {/* Botón para reiniciar los ejercicios desde el primero */}
                <button
                  onClick={() => {
                    setIndice(0);
                    setRespuesta('');
                    setEjercicioTerminado(false);
                  }}
                  style={{
                    padding: '10px 20px',
                    background: '#2196F3',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '10px',
                    cursor: 'pointer'
                  }}
                >
                  Repetir ejercicios
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  ); 
}
