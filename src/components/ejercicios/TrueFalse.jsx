export default function TrueFalse({ contenido, respuesta, setRespuesta }) {
  // Componente para pregunta de verdadero o falso

  return (
    <div>
      {/* Muestra el enunciado o contenido de la pregunta */}
      <h3>{contenido}</h3>

      {/* Opción Verdadero */}
      <label style={{ display: 'block', marginBottom: '8px' }}>
        <input
          type="radio"
          value="true"                     // Valor enviado si se selecciona Verdadero
          checked={respuesta === 'true'}  // Marca si la respuesta es 'true'
          onChange={() => setRespuesta('true')} // Actualiza la respuesta al seleccionar
        /> Verdadero
      </label>

      {/* Opción Falso */}
      <label>
        <input
          type="radio"
          value="false"                    // Valor enviado si se selecciona Falso
          checked={respuesta === 'false'} // Marca si la respuesta es 'false'
          onChange={() => setRespuesta('false')} // Actualiza la respuesta al seleccionar
        /> Falso
      </label>
    </div>
  );
}
