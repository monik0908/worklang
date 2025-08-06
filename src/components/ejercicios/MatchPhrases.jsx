import { useState, useEffect, useRef } from 'react';

export default function MatchPhrases({ contenido, setRespuesta }) {
  // Estado para guardar las selecciones actuales del usuario,
  // donde la clave es el número de la pregunta y el valor la letra seleccionada
  const [selecciones, setSelecciones] = useState({});

  // Ref para guardar el contenido anterior y comparar cambios
  const prevContenidoRef = useRef('');

  // Cuando cambia el contenido, se compara con el anterior para resetear selecciones si es diferente
  useEffect(() => {
    const stringContenido = JSON.stringify(contenido); // convierte el contenido a string
    if (prevContenidoRef.current !== stringContenido) {
      setSelecciones({}); // resetea selecciones
      prevContenidoRef.current = stringContenido;
    }
  }, [contenido]);

  // Construye y actualiza la respuesta en formato "1-B,2-A", 
  // solo si todas las preguntas tienen respuesta seleccionada
  useEffect(() => {
    if (!contenido || contenido.length === 0) {
      setRespuesta('');
      return;
    }

    // Verifica que todas las preguntas tengan una respuesta seleccionada (no vacía)
    const todasRespondidas = contenido.every(
      item => selecciones[item.numero] && selecciones[item.numero] !== ''
    );
    if (!todasRespondidas) {
      setRespuesta('');
      return;
    }

    // Genera la cadena de respuesta en el formato esperado
    const respuestaFormateada = Object.entries(selecciones)
      .map(([numero, letra]) => `${numero}-${letra}`)
      .join(',');

    setRespuesta(respuestaFormateada);
  }, [selecciones, contenido, setRespuesta]);

  // Si no hay contenido, muestra mensaje informativo
  if (!contenido || contenido.length === 0) {
    return <p>No hay contenido para emparejar.</p>;
  }

  return (
    <div>
      {/* Renderiza cada pregunta con su selector de opciones */}
      {contenido.map((item) => (
        <div key={item.numero} style={{ marginBottom: '10px' }}>
          <strong>{item.numero}. {item.textoPregunta}</strong>
          <select
            value={selecciones[item.numero] || ''}
            onChange={(e) =>
              setSelecciones((prev) => ({
                ...prev,
                [item.numero]: e.target.value,
              }))
            }
            style={{ marginLeft: '10px' }}
          >
            <option value="">Selecciona una respuesta</option>
            {/* Muestra las opciones disponibles para la pregunta */}
            {item.opciones.map((op) => (
              <option key={op.letra} value={op.letra}>
                {op.letra}. {op.texto}
              </option>
            ))}
          </select>
        </div>
      ))}
    </div>
  );
}
