import React from 'react';

// Componente que recibe:
// - audioUrl: el texto a reproducir con voz (puede ser una oración).
// - respuesta: lo que el usuario escribe como respuesta.
// - setRespuesta: función para actualizar la respuesta.
export default function AudioExercise({ audioUrl, respuesta, setRespuesta }) {
//verifica si SpeechSynthesis esta disponible en el navegador 
  const isSpeechSupported = 'speechSynthesis' in window;
  

  // Función que reproduce el texto usando la Web Speech API
  const speak = () => {
    if (!audioUrl) return; // Si no hay texto, no hacer nada.

    // Crea una nueva instancia del objeto de síntesis de voz
    const utterance = new SpeechSynthesisUtterance(audioUrl);

    // Define el idioma y la voz (en este caso, inglés de EE.UU.)
    utterance.lang = 'en-US';

    // Reproduce el texto por voz en el navegador
    speechSynthesis.speak(utterance);
  };

  // Interfaz del usuario
  return (
    <div>
      <h3>Escucha y escribe tu respuesta:</h3>

      {/* Botón para reproducir el texto con voz */}
      <button onClick={speak}  disabled={!isSpeechSupported} style={{ marginBottom: '10px' }}>
        🔊 Reproducir
      </button>

      {/* Campo de entrada para que el usuario escriba su respuesta */}
      <div>
        <input
          type="text"
          value={respuesta}
          onChange={(e) => setRespuesta(e.target.value)}
          placeholder="Escribe tu respuesta aquí"
          style={{
            padding: '8px',
            width: '100%',
            maxWidth: '300px',
            fontSize: '16px',
          }}
        />
      </div>
    </div>
  );
}
