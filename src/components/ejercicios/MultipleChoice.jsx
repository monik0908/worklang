export default function MultipleChoice({ pregunta, opciones, respuesta, setRespuesta }) {
  return (
    <div className="opciones-multiple">
      {/* Título de la pregunta */}
      <h3>{pregunta}</h3>

      {/* Mapeo de las opciones disponibles */}
      {opciones.map(opcion => (
        <label key={opcion.id_opcion} style={{ display: 'block', margin: '8px 0' }}>
          {/* Input tipo radio para seleccionar una única opción */}
          <input
            type="radio"
            name="opcion" // Agrupa las opciones para que solo una pueda ser seleccionada
            value={opcion.texto_opcion} // Valor que representa la opción
            checked={respuesta === opcion.texto_opcion} // Marca si esta opción es la seleccionada
            onChange={(e) => setRespuesta(e.target.value)} // Actualiza la respuesta cuando cambia la selección
          />
          {' '}{opcion.texto_opcion} {/* Texto visible de la opción */}
        </label>
      ))}
    </div>
  );
}
