import { useState, useEffect } from 'react';

export default function OrderSentences({ oracion, respuesta, setRespuesta }) {
  // Estado para almacenar el enunciado (parte antes de los vocablos a ordenar)
  const [enunciado, setEnunciado] = useState('');
  // Estado para almacenar las palabras que se mostrarán para ordenar
  const [palabras, setPalabras] = useState([]);

  useEffect(() => {
    if (!oracion) return;

    // Separa el enunciado y la parte con las palabras entre comillas
    const [intro, opcionesConComillas] = oracion.split(':');

    // Guarda el enunciado (texto antes de los vocablos)
    setEnunciado(intro.trim());

    if (!opcionesConComillas) {
      setPalabras([]);
      return;
    }

    // Expresión regular para extraer texto entre comillas
    const regex = /"(.*?)"/;
    const match = opcionesConComillas.match(regex);

    if (match && match[1]) {
      // Obtiene las palabras separadas por '/' y las mezcla aleatoriamente
      const palabrasArray = match[1]
        .split('/')
        .map(p => p.trim())
        .sort(() => Math.random() - 0.5);
      setPalabras(palabrasArray);
    } else {
      setPalabras([]);
    }

    // Resetea la respuesta cuando cambia la oración
    setRespuesta('');
  }, [oracion, setRespuesta]);

  // Función para agregar una palabra a la respuesta (orden construído)
  const agregarPalabra = (palabra) => {
    setRespuesta(prev => prev ? `${prev} ${palabra}` : palabra);
  };

  // Función para eliminar la última palabra agregada (como "deshacer")
  const eliminarUltimaPalabra = () => {
    if (!respuesta) return;
    const palabrasArray = respuesta.trim().split(' ');
    palabrasArray.pop(); // Quita la última palabra
    setRespuesta(palabrasArray.join(' '));
  };

  // Filtra las palabras disponibles para agregar (excluye las ya seleccionadas)
  const palabrasSeleccionables = palabras.filter(palabra => {
    const seleccionadas = respuesta ? respuesta.trim().split(' ') : [];
    return !seleccionadas.includes(palabra);
  });

  return (
    <div>
      {/* Muestra el enunciado */}
      <h3>{enunciado}</h3>
      <p>Ordena la oración:</p>

      {/* Botones con las palabras disponibles para seleccionar */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
        {palabrasSeleccionables.map((palabra, i) => (
          <button key={i} onClick={() => agregarPalabra(palabra)}>{palabra}</button>
        ))}
      </div>

      {/* Muestra la respuesta que el usuario está construyendo */}
      <p><strong>Tu respuesta:</strong> {respuesta}</p>

      {/* Botón para eliminar la última palabra agregada, deshabilitado si no hay respuesta */}
      <button onClick={eliminarUltimaPalabra} disabled={!respuesta}>Corregir palabra</button>
    </div>
  );
}
