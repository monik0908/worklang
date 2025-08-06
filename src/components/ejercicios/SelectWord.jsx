import { useState, useEffect } from 'react';

export default function SelectWord({ contenido, respuesta, setRespuesta }) {
  // Estado para almacenar la oración que se mostrará
  const [oracion, setOracion] = useState('');
  // Estado para almacenar las opciones de palabras para seleccionar
  const [opciones, setOpciones] = useState([]);

  useEffect(() => {
    try {
      // Intenta parsear el contenido JSON que contiene la oración y opciones
      const data = JSON.parse(contenido);
      setOracion(data.oracion);    // Guarda la oración
      setOpciones(data.opciones);  // Guarda las opciones para elegir
    } catch (error) {
      // En caso de error al parsear, limpiar estados y mostrar error en consola
      console.error('Error parseando contenido SelectWord:', error);
      setOracion('');
      setOpciones([]);
    }
    setRespuesta(''); // Limpia la respuesta cada vez que cambia el contenido
  }, [contenido, setRespuesta]);

  return (
    <div>
      {/* Muestra la oración */}
      <p>{oracion}</p>

      {/* Botones para cada opción disponible */}
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        {opciones.map((op, i) => (
          <button
            key={i}
            onClick={() => setRespuesta(op)}  // Al hacer click, guarda la opción seleccionada
            style={{
              backgroundColor: respuesta === op ? '#4CAF50' : '#eee', // Cambia color si está seleccionada
              color: respuesta === op ? 'white' : 'black',
              border: 'none',
              padding: '10px 15px',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            {op}
          </button>
        ))}
      </div>

      {/* Muestra la opción seleccionada, si existe */}
      {respuesta && <p><strong>Seleccionaste:</strong> {respuesta}</p>}
    </div>
  );
}
