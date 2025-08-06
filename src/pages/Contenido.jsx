import React, { useRef, useEffect } from 'react';
import { useParams } from 'react-router-dom';

/**
 * Componente ContenidoCamarero
 * 
 * Muestra contenido teórico para camareros dividido en secciones/módulos, con navegación interna y
 * reproducción de texto hablado para ejemplos de conversación.
 * 
 * Funcionalidades:
 * - Usa referencias (refs) para cada sección para permitir scroll suave al hacer click en botones.
 * - Detecta parámetro `leccionId` en la URL para hacer scroll automático al módulo correspondiente.
 * - Botones para navegar entre secciones.
 * - Ejemplos de conversación con síntesis de voz (speechSynthesis).
 * 
 * Uso:
 * Renderiza la información teórica y práctica para camareros en un formato didáctico.
 * 
 * @returns {JSX.Element}
 */
export default function ContenidoCamarero() {
  // Extrae parámetro dinámico leccionId de la URL para navegación automática
  const { leccionId } = useParams();

  // Refs para cada sección que permiten hacer scroll a ellas
  const sections = {
    introduccion: useRef(null),
    tiempos: useRef(null),
    vocabHosteleria: useRef(null),
    vocabComida: useRef(null),
    modulo1: useRef(null),
    modulo2: useRef(null),
    modulo3: useRef(null),
    modulo4: useRef(null),
    modulo5: useRef(null),
    tips: useRef(null),
  };

  // Función para hacer scroll suave a la sección referenciada
  const scrollTo = (ref) => {
    ref.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Efecto que escucha cambios en leccionId y navega automáticamente al módulo indicado
  useEffect(() => {
    if (leccionId) {
      const key = `modulo${leccionId}`;
      if (sections[key]) {
        scrollTo(sections[key]);
      }
    }
  }, [leccionId]);

  // Función para reproducir texto con síntesis de voz en inglés (en-US)
  const speakText = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    speechSynthesis.speak(utterance);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Contenido Teórico para Camarero</h1>

      {/* Botones para navegación rápida entre secciones */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {Object.entries(sections).map(([key, ref]) => (
          <button
            key={key}
            onClick={() => scrollTo(ref)}
            className="bg-orange-300 p-3 rounded shadow hover:bg-orange-400 text-left"
          >
            {/* Formatea el texto del botón: 'modulo1' -> 'Módulo 1', camelCase a espacios */}
            {key.replace(/modulo/, 'Módulo ').replace(/([a-z])([A-Z])/g, '$1 $2')}
          </button>
        ))}
      </div>

      {/* Secciones con contenido teórico, vocabulario y módulos prácticos */}
      <section ref={sections.introduccion} className="mb-10">
        <h2 className="text-xl font-semibold">🟠 Introducción</h2>
        <p className="mt-2">
          Aprender inglés es fundamental para camareros. Permite una mejor comunicación con clientes extranjeros, mejora las oportunidades laborales, y ayuda al desarrollo profesional continuo.
        </p>
        <ul className="list-disc ml-6 mt-2">
          <li>Oportunidades laborales incrementadas</li>
          <li>Desarrollo profesional y formación continua</li>
          <li>Mejor atención al cliente</li>
        </ul>
      </section>

      <section ref={sections.tiempos} className="mb-10">
        <h2 className="text-xl font-semibold">🟠 Tiempos verbales</h2>
        <p>Resumen:</p>
        <ul className="list-disc ml-6">
          <li><strong>Presente simple:</strong> I serve food. (Sirvo comida)</li>
          <li><strong>Pasado simple:</strong> I served the drinks. (Serví las bebidas)</li>
          <li><strong>Futuro:</strong> I will take your order. (Tomaré su pedido)</li>
        </ul>
      </section>

      <section ref={sections.vocabHosteleria} className="mb-10">
        <h2 className="text-xl font-semibold">🟠 Vocabulario básico para hostelería</h2>
        <table className="table-auto w-full mt-2 border">
          <thead><tr><th>Español</th><th>Inglés</th><th>Pronunciación</th></tr></thead>
          <tbody>
            <tr><td>Cuchara</td><td>Spoon</td><td>/spu:n/</td></tr>
            <tr><td>Tenedor</td><td>Fork</td><td>/fɔ:rk/</td></tr>
            <tr><td>Plato</td><td>Plate</td><td>/pleɪt/</td></tr>
          </tbody>
        </table>
      </section>

      <section ref={sections.vocabComida} className="mb-10">
        <h2 className="text-xl font-semibold">🟠 Vocabulario relacionado con la comida</h2>
        <table className="table-auto w-full mt-2 border">
          <thead><tr><th>Español</th><th>Inglés</th><th>Pronunciación</th></tr></thead>
          <tbody>
            <tr><td>Pollo</td><td>Chicken</td><td>/ˈʧɪk.ən/</td></tr>
            <tr><td>Ensalada</td><td>Salad</td><td>/ˈsæl.əd/</td></tr>
            <tr><td>Pescado</td><td>Fish</td><td>/fɪʃ/</td></tr>
          </tbody>
        </table>
      </section>

      {/* Módulos prácticos con frases útiles y ejemplos */}
      {[1, 2, 3, 4, 5].map(num => (
        <section ref={sections[`modulo${num}`]} key={num} className="mb-10">
          <h2 className="text-xl font-semibold">🟠 Módulo {num}: {[
            'Saludos al cliente',
            'Tomar la orden',
            'Recomendar platos',
            'Responder dudas de clientes',
            'Recibir el pago y despedida'][num - 1]}</h2>

          <img src={`modulo${num}.jpg`} alt={`Módulo ${num}`} className="w-64 my-3" />

          <p><strong>Importancia:</strong> Comunicarse adecuadamente en esta etapa mejora la experiencia del cliente.</p>
          <p><strong>Opciones y frases útiles:</strong></p>
          <ul className="list-disc ml-6">
            {num === 1 && (
              <>
                <li>Hello / Good morning / Good afternoon / Good evening</li>
                <li>Welcome to our restaurant</li>
                <li>My name is John, I will be your waiter</li>
              </>
            )}
            {num === 2 && (
              <>
                <li>Are you ready to order?</li>
                <li>What would you like to have?</li>
              </>
            )}
            {num === 3 && (
              <>
                <li>May I recommend the chef's special?</li>
                <li>Would you like to try our soup of the day?</li>
              </>
            )}
            {num === 4 && (
              <>
                <li>Do you have any questions about the menu?</li>
                <li>This dish contains nuts</li>
              </>
            )}
            {num === 5 && (
              <>
                <li>Would you like to pay by card or cash?</li>
                <li>Thank you, have a nice day!</li>
              </>
            )}
          </ul>

          <p className="mt-2"><strong>Ejemplo de conversación:</strong></p>
          <blockquote className="border-l-4 border-orange-300 pl-4 italic">
            {num === 1 && "Hello! Welcome to our restaurant. My name is Anna. May I take your order?"}
            {num === 2 && "Yes, I’ll have the grilled chicken and a glass of water, please."}
            {num === 3 && "May I recommend the grilled salmon? It’s our most popular dish."}
            {num === 4 && "What’s in the Caesar salad? – It contains lettuce, croutons, parmesan, and dressing."}
            {num === 5 && "Would you like to pay with card or cash? – I’ll pay with card. Thank you!"}
          </blockquote>

          {/* Botón para reproducir por voz el texto de la conversación */}
          <button
            className="mt-2 underline text-blue-600"
            onClick={() => speakText([
              'Hello! Welcome to our restaurant. My name is Anna. May I take your order?',
              'Yes, I’ll have the grilled chicken and a glass of water, please.',
              'May I recommend the grilled salmon? It’s our most popular dish.',
              'What’s in the Caesar salad? It contains lettuce, croutons, parmesan, and dressing.',
              'Would you like to pay with card or cash? I’ll pay with card. Thank you!'][num - 1])}
          >
            🔊 Reproducir conversación
          </button>
        </section>
      ))}

      {/* Sección con consejos prácticos */}
      <section ref={sections.tips} className="mb-10">
        <h2 className="text-xl font-semibold">🟠 Tips / Consejos</h2>
        <img src="tips.jpg" alt="Tips" className="w-48 my-3" />
        <ul className="list-disc ml-6">
          <li>Utiliza "Sir" y "Madam" para mostrar respeto.</li>
          <li>Conoce bien los ingredientes de los platos del menú.</li>
          <li>Usa siempre expresiones de cortesía como "Thank you" o "Many thanks".</li>
          <li>Pregunta si todo está bien: "Is everything fine?"</li>
        </ul>
      </section>
    </div>
  );
}
