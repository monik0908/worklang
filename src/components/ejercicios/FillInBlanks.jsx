export default function FillInBlanks({ contenido, respuesta, setRespuesta, estado }) {
  // Divide el contenido en dos partes separadas por el marcador [BLANK]
  const partes = contenido.split('[BLANK]');

  // Define el color de fondo según el estado:
  // true  = verde claro (respuesta correcta)
  // false = rojo claro (respuesta incorrecta)
  // null/undefined = blanco (sin estado)
  const color = estado === true
    ? '#d4edda'
    : estado === false
      ? '#f8d7da'
      : 'white';

  // Define el color del borde según el estado:
  // true  = verde oscuro
  // false = rojo oscuro
  // null/undefined = gris claro
  const borderColor = estado === true
    ? '#28a745'
    : estado === false
      ? '#dc3545'
      : '#ccc';

  return (
    <div style={{ lineHeight: '2em' }}>
      {/* Muestra la primera parte del texto antes del [BLANK] */}
      {partes[0]}
      {/* Campo input para que el usuario escriba la respuesta */}
      <input
        type="text"
        value={respuesta} // valor controlado desde el estado padre
        onChange={(e) => setRespuesta(e.target.value)} // actualiza la respuesta al cambiar
        style={{
          width: '120px',
          padding: '5px',
          margin: '0 5px',
          border: `2px solid ${borderColor}`, // color del borde dinámico
          borderRadius: '5px',
          backgroundColor: color, // color de fondo dinámico
          transition: 'all 0.3s ease' // animación suave al cambiar estilos
        }}
      />
      {/* Muestra la segunda parte del texto después del [BLANK] */}
      {partes[1]}
    </div>
  );
}
