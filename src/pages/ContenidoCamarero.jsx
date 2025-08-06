import React, { useRef, useEffect } from 'react';
import UserHeader from "../components/UserHeader";
import { useParams } from 'react-router-dom';
import './ContenidoCamarero.css';
import modulo1 from "../assets/modulo1.jpg";
import modulo2 from "../assets/modulo2.jpg";
import modulo3 from "../assets/modulo3.jpg";
import modulo4 from "../assets/modulo4.jpg";
import modulo5 from "../assets/modulo5.jpg";
import tips from "../assets/tips.jpg";

//// Componente principal que muestra contenido teórico para camareros
export default function ContenidoCamarero() {
  //  // useParams obtiene el parámetro "leccionId" desde la URL
  const { leccionId } = useParams();
// Referencias para cada sección de contenido, usadas para el scroll suave
  const sections = {
    Introducción: useRef(null),
    Tiempos: useRef(null),
    vocabularioHosteleria: useRef(null),
    vocabularioComida: useRef(null),
    modulo1: useRef(null),
    modulo2: useRef(null),
    modulo3: useRef(null),
    modulo4: useRef(null),
    modulo5: useRef(null),
    tips: useRef(null),
  };

  // Función que hace scroll suave a la sección indicada
  const scrollTo = (ref) => {
    ref.current?.scrollIntoView({ behavior: 'smooth' });
  };

   // Hook que, al cambiar leccionId, hace scroll a la sección del módulo correspondiente
   useEffect(() => {
    if (leccionId) {
      const key = `modulo${leccionId}`;
      if (sections[key]) {
        scrollTo(sections[key]);
      }
    }
  }, [leccionId]);

  // Función que usa la API de SpeechSynthesis para leer texto en inglés
  const speakText = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    speechSynthesis.speak(utterance);
  };

  //  // Diccionario que asigna número de módulo a imagen correspondiente
  const moduloImages = {
    1: modulo1,
    2: modulo2,
    3: modulo3,
    4: modulo4,
    5: modulo5,
  };

  //// Datos de los módulos, cada uno con título, importancia y frases en español e inglés
   const modulos = {
    1: {
      titulo: "Saludos al cliente",
      importancia: "Saludar correctamente crea una primera impresión positiva y da la bienvenida al cliente.",
      frases: [
        { "es": "Hola / Buenos días / Buenas tardes / Buenas noches", "en": "Hello / Good morning / Good afternoon / Good evening" },
        { "es": "Bienvenido(a) a nuestro restaurante", "en": "Welcome to our restaurant" },
        { "es": "Mi nombre es John, seré su mesero", "en": "My name is John, I will be your waiter" },
        { "es": "¿Cómo está hoy?", "en": "How are you today?" },
        { "es": "Es un placer atenderle", "en": "It's a pleasure to serve you" },
        { "es": "Permítame mostrarle su mesa", "en": "Let me show you to your table" },
        { "es": "¿Tiene una reservación?", "en": "Do you have a reservation?" },
        { "es": "Nos alegra tenerle aquí", "en": "We’re happy to have you here" },
        { "es": "Por favor, siéntase cómodo", "en": "Please, make yourself comfortable" },
        { "es": "Espero que esté disfrutando su día", "en": "I hope you're enjoying your day" }
      ]
    },
    2: {
      titulo: "Tomar la orden",
      importancia: "Tomar la orden de manera clara y amable evita errores y mejora la eficiencia.",
      frases: [
        { "es": "¿Está listo para ordenar?", "en": "Are you ready to order?" },
        { "es": "¿Qué le gustaría pedir?", "en": "What would you like to have?" },
        { "es": "¿Le gustaría una entrada?", "en": "Would you like a starter?" },
        { "es": "¿Puedo tomar su orden?", "en": "May I take your order?" },
        { "es": "¿Necesita unos minutos más?", "en": "Do you need a few more minutes?" },
        { "es": "¿Desea algo de beber?", "en": "Would you like something to drink?" },
        { "es": "¿Cómo le gustaría el término de la carne?", "en": "How would you like your steak cooked?" },
        { "es": "¿Tiene alguna alergia?", "en": "Do you have any allergies?" },
        { "es": "¿Desea pan mientras espera?", "en": "Would you like bread while you wait?" },
        { "es": "¿Todo está claro en el menú?", "en": "Is everything clear from the menu?" }
      ]
    },
    3: {
      titulo: "Recomendar platos",
      importancia: "Recomendar platos ayuda a los clientes a elegir y puede aumentar las ventas.",
      frases: [
        { "es": "Le recomiendo el salmón a la parrilla", "en": "I recommend the grilled salmon" },
        { "es": "Nuestra especialidad de la casa es la paella", "en": "Our house specialty is the paella" },
        { "es": "¿Le gustaría probar el especial del día?", "en": "Would you like to try today’s special?" },
        { "es": "¿Puedo recomendarle la especialidad del chef?", "en": "May I recommend the chef's special?" },
        { "es": "¿Le gustaría probar nuestra sopa del día?", "en": "Would you like to try our soup of the day?" },
        { "es": "Este plato es muy popular entre nuestros clientes", "en": "This dish is very popular among our guests" },
        { "es": "Es uno de nuestros platillos más pedidos", "en": "It's one of our most requested meals" },
        { "es": "Si le gusta el marisco, esta es una excelente opción", "en": "If you like seafood, this is an excellent choice" },
        { "es": "Combina muy bien con un vino blanco", "en": "It pairs very well with a white wine" },
        { "es": "¿Le gustaría una opción vegetariana?", "en": "Would you like a vegetarian option?" }

      ]
    },
    4: {
      titulo: "Responder dudas de clientes",
      importancia: "Responder preguntas transmite seguridad y atención al cliente.",
      frases: [
        { "es": "Sí, ese plato es vegetariano", "en": "Yes, that dish is vegetarian" },
        { "es": "Contiene nueces. ¿Desea otra opción?", "en": "It contains nuts. Would you like a different option?" },
        { "es": "Le preguntaré al chef y le informaré", "en": "I will ask the chef and let you know" },
        { "es": "Permítame verificar con la cocina", "en": "Let me check with the kitchen" },
        { "es": "Ese plato no contiene gluten", "en": "That dish is gluten-free" },
        { "es": "Le traeré el menú de alérgenos", "en": "I’ll bring you the allergen menu" },
        { "es": "Es ligeramente picante, ¿prefiere algo más suave?", "en": "It’s mildly spicy, would you like something milder?" },
        { "es": "Con gusto le ayudo con sus preguntas", "en": "I’m happy to help with your questions" },
        { "es": "¿Desea que le explique los ingredientes?", "en": "Would you like me to explain the ingredients?" },
        { "es": "Puede cambiar la guarnición si lo desea", "en": "You can change the side dish if you prefer" }
      ]
    },
    5: {
      titulo: "Recibir el pago y despedida",
      importancia: "Cerrar la experiencia con amabilidad deja una buena impresión y fomenta que vuelvan.",
      frases: [
        { "es": "Aquí está su cuenta", "en": "Here is your bill" },
        { "es": "¡Gracias por venir!", "en": "Thank you for coming!" },
        { "es": "¡Que tenga un excelente día!", "en": "Have a great day!" },
        { "es": "¿Desea pagar con tarjeta o efectivo?", "en": "Would you like to pay by card or cash?" },
        { "es": "Gracias, que tenga un buen día", "en": "Thank you, have a nice day" },
        { "es": "¡Esperamos verle pronto nuevamente!", "en": "We hope to see you again soon!" },
        { "es": "¿Todo estuvo a su gusto?", "en": "Did everything meet your expectations?" },
        { "es": "¡Buen viaje!", "en": "Have a safe trip!" },
        { "es": "Gracias por su visita, ¡vuelva pronto!", "en": "Thanks for your visit, come back anytime!" },
        { "es": "Enseguida le traigo su cambio", "en": "I’ll bring your change right away" }
      ]
    }
  };


  return (
    <>
      <div className="contenido">
        <h1 className="titulo-principal">Contenido Teórico para Camarero</h1>

        <div className="botonera">
          {Object.entries(sections).map(([key, ref]) => (
            <button
              key={key}
              onClick={() => scrollTo(ref)}
              className={`boton-${key} boton-general`}
            >
              {key.replace(/modulo/, 'Módulo ').replace(/([a-z])([A-Z])/g, '$1 $2')}
            </button>
          ))}
        </div>

        <section ref={sections.Introducción} className="mb-10">
          <h2 className="text-xl font-semibold">🟢 Introducción</h2>
          <p className="mt-2">En España, saber inglés es vital para cualquier camarero que quiera avanzar. Millones de turistas angloparlantes visitan el país, y poder comunicarte con ellos en su idioma trae grandes beneficios</p>
          <ul className="list-disc ml-6 mt-2">
            <li>Mejor Experiencia del Cliente: Entiendes pedidos, resuelves dudas y ofreces un servicio más personalizado.</li>
            <li>Más Oportunidades Laborales: Hoteles y restaurantes importantes priorizan a camareros bilingües, abriendo puertas a mejores puestos y salarios.</li>
            <li>Desarrollo Profesional: Es clave para roles de mayor responsabilidad (jefe de sala, encargado).</li>
            <li>Crecimiento Personal: Permite conectar con otras culturas y ampliar horizontes.</li>
          </ul>
          <p className="mt-2">En resumen, el inglés no es un extra, es una herramienta esencial que impulsa tu carrera en la hostelería española.</p>
        </section>

        <section ref={sections.Tiempos} className="mb-10">
          <h2 className="text-xl font-semibold">🟢 Tiempos verbales en inglés</h2>
          <p className="mb-2">En inglés, los **Tiempos verbales** nos ayudan a expresar cuándo ocurre una acción: en el presente, pasado o futuro. Aquí tienes los tres más básicos:</p>
          <ul className="list-disc ml-6 space-y-2">
            <li>
              <strong>Presente simple</strong> – Se usa para hablar de acciones habituales o hechos generales.<br />
              <span className="italic">Ejemplo:</span> <strong>I serve food.</strong> – Sirvo comida / Yo sirvo comida.
            </li>
            <li>
              <strong>Pasado simple</strong> – Se usa para acciones que ya ocurrieron en el pasado.<br />
              <span className="italic">Ejemplo:</span> <strong>I served the drinks.</strong> – Serví las bebidas.
            </li>
            <li>
              <strong>Futuro con “will”</strong> – Se usa para decir lo que harás más adelante.<br />
              <span className="italic">Ejemplo:</span> <strong>I will take your order.</strong> – Tomaré su pedido.
            </li>
          </ul>
          <p className="mt-4">👉 Estos tres Tiempos son clave para comunicarte en situaciones comunes como en restaurantes, tiendas o al presentarte. ¡Practícalos mucho!</p>
        </section>


        <section ref={sections.vocabularioHosteleria} className="mb-10">
          <h2 className="text-xl font-semibold">🟢 Vocabulario básico para hostelería</h2>
          <table className="table-auto w-full mt-2 border">
            <thead><tr><th>Español</th><th>Inglés</th><th>Pronunciación</th></tr></thead>
            <tbody>
              <tr><td>Cuchara</td><td>Spoon</td><td>/spu:n/</td></tr>
              <tr><td>Tenedor</td><td>Fork</td><td>/fɔ:rk/</td></tr>
              <tr><td>Plato</td><td>Plate</td><td>/pleɪt/</td></tr>
              <tr><td>Mesero / Camarero</td><td>Waiter / Waitress</td><td>/ˈweɪtər/ / /ˈweɪtrəs/</td></tr>
              <tr><td>Servicio</td><td>Service</td><td>/ˈsɜːrvɪs/</td></tr>
              <tr><td>Propina</td><td>Tip</td><td>/tɪp/</td></tr>
              <tr><td>Menú</td><td>Menu</td><td>/ˈmenjuː/</td></tr>
              <tr><td>Orden / Pedido</td><td>Order</td><td>/ˈɔːrdər/</td></tr>
              <tr><td>Cuenta</td><td>Bill / Check</td><td>/bɪl/ / /tʃek/</td></tr>
              <tr><td>Reservación</td><td>Reservation</td><td>/ˌrezərˈveɪʃən/</td></tr>
              <tr><td>Cliente</td><td>Customer</td><td>/ˈkʌstəmər/</td></tr>
              <tr><td>Comensal</td><td>Diner / Guest</td><td>/ˈdaɪnər/ / /ɡest/</td></tr>
              <tr><td>Mesa</td><td>Table</td><td>/ˈteɪbl/</td></tr>
              <tr><td>Silla</td><td>Chair</td><td>/tʃer/</td></tr>
              <tr><td>Servilleta</td><td>Napkin</td><td>/ˈnæpkɪn/</td></tr>
              <tr><td>Salón</td><td>Dining room / Hall</td><td>/ˈdaɪnɪŋ ruːm/ / /hɔːl/</td></tr>
              <tr><td>Barra (de bar)</td><td>Bar counter</td><td>/bɑːr ˈkaʊntər/</td></tr>
              <tr><td>Cubiertos</td><td>Cutlery / Silverware</td><td>/ˈkʌtləri/ / /ˈsɪlvərwer/</td></tr>
              <tr><td>Servicio de mesa</td><td>Table service</td><td>/ˈteɪbl ˈsɜːrvɪs/</td></tr>
              <tr><td>Servir</td><td>To serve</td><td>/tuː sɜːrv/</td></tr>
              <tr><td>Atender</td><td>To attend / To assist</td><td>/tuː əˈtend/ / /tuː əˈsɪst/</td></tr>
              <tr><td>Limpieza</td><td>Cleaning</td><td>/ˈkliːnɪŋ/</td></tr>
              <tr><td>Recepción</td><td>Reception</td><td>/rɪˈsepʃən/</td></tr>
              <tr><td>Turno</td><td>Shift</td><td>/ʃɪft/</td></tr>
              <tr><td>Uniforme</td><td>Uniform</td><td>/ˈjuːnɪfɔːrm/</td></tr>
              <tr><td>Ticket</td><td>Ticket / Receipt</td><td>/ˈtɪkɪt/ / /rɪˈsiːt/</td></tr>
              <tr><td>Propina</td><td>Tip</td><td>/tɪp/</td></tr>
              <tr><td>Vajilla</td><td>Tableware</td><td>/ˈteɪblwer/</td></tr>
              <tr><td>Carrito de servicio</td><td>Service cart</td><td>/ˈsɜːrvɪs kɑːrt/</td></tr>
              <tr><td>Servilleta de papel</td><td>Paper napkin</td><td>/ˈpeɪpər ˈnæpkɪn/</td></tr>
              <tr><td>Agua potable</td><td>Drinking water</td><td>/ˈdrɪŋkɪŋ ˈwɔːtər/</td></tr>
              <tr><td>Sal</td><td>Salt</td><td>/sɒlt/</td></tr>
              <tr><td>Pimienta</td><td>Pepper</td><td>/ˈpepər/</td></tr>
              <tr><td>Jarra</td><td>Pitcher / Jug</td><td>/ˈpɪtʃər/ / /dʒʌɡ/</td></tr>
              <tr><td>Botella</td><td>Bottle</td><td>/ˈbɒtl/</td></tr>
              <tr><td>Vaso</td><td>Glass</td><td>/ɡlæs/</td></tr>
              <tr><td>Servicio rápido</td><td>Fast service</td><td>/fæst ˈsɜːrvɪs/</td></tr>
              <tr><td>Recepcionista</td><td>Receptionist</td><td>/rɪˈsepʃənɪst/</td></tr>
              <tr><td>Atención al cliente</td><td>Customer service</td><td>/ˈkʌstəmər ˈsɜːrvɪs/</td></tr>
              <tr><td>Recomendar</td><td>To recommend</td><td>/tuː ˌrekəˈmend/</td></tr>
              <tr><td>Limpiar la mesa</td><td>To clear the table</td><td>/tuː klɪər ðə ˈteɪbl/</td></tr>
              <tr><td>Preparar la mesa</td><td>To set the table</td><td>/tuː set ðə ˈteɪbl/</td></tr>
              <tr><td>Servicio de bebidas</td><td>Beverage service</td><td>/ˈbevərɪdʒ ˈsɜːrvɪs/</td></tr>
              <tr><td>Mostrador</td><td>Counter</td><td>/ˈkaʊntər/</td></tr>
            </tbody>
          </table>
        </section>

        <section ref={sections.vocabularioComida} className="mb-10">
          <h2 className="text-xl font-semibold">🟢 Vocabulario relacionado con la comida</h2>
          <table className="table-auto w-full mt-2 border">
            <thead><tr><th>Español</th><th>Inglés</th><th>Pronunciación</th></tr></thead>
            <tbody>
              <tr><td>Pollo</td><td>Chicken</td><td>/ˈʧɪk.ən/</td></tr>
              <tr><td>Ensalada</td><td>Salad</td><td>/ˈsæl.əd/</td></tr>
              <tr><td>Pescado</td><td>Fish</td><td>/fɪʃ/</td></tr>
              <tr><td>Carne</td><td>Meat</td><td>/miːt/</td></tr>
              <tr><td>Arroz</td><td>Rice</td><td>/raɪs/</td></tr>
              <tr><td>Pasta</td><td>Pasta</td><td>/ˈpæstə/</td></tr>
              <tr><td>Sopa</td><td>Soup</td><td>/suːp/</td></tr>
              <tr><td>Verduras</td><td>Vegetables</td><td>/ˈvedʒtəblz/</td></tr>
              <tr><td>Frutas</td><td>Fruits</td><td>/fruːts/</td></tr>
              <tr><td>Queso</td><td>Cheese</td><td>/tʃiːz/</td></tr>
              <tr><td>Pan</td><td>Bread</td><td>/bred/</td></tr>
              <tr><td>Postre</td><td>Dessert</td><td>/dɪˈzɜːrt/</td></tr>
              <tr><td>Huevos</td><td>Eggs</td><td>/ɛɡz/</td></tr>
              <tr><td>Mariscos</td><td>Seafood</td><td>/ˈsiːfuːd/</td></tr>
              <tr><td>Carne de res</td><td>Beef</td><td>/biːf/</td></tr>
              <tr><td>Cordero</td><td>Lamb</td><td>/læm/</td></tr>
              <tr><td>Cerdo</td><td>Pork</td><td>/pɔːrk/</td></tr>
              <tr><td>Pollo asado</td><td>Roast chicken</td><td>/roʊst ˈʧɪk.ən/</td></tr>
              <tr><td>Ensalada César</td><td>Caesar salad</td><td>/ˈsiːzər ˈsæl.əd/</td></tr>
              <tr><td>Filete</td><td>Steak / Fillet</td><td>/steɪk/ / /ˈfɪlɪt/</td></tr>
              <tr><td>Patatas fritas</td><td>French fries</td><td>/frɛnʧ fraɪz/</td></tr>
              <tr><td>Pizza</td><td>Pizza</td><td>/ˈpiːtsə/</td></tr>
              <tr><td>Hamburguesa</td><td>Burger</td><td>/ˈbɜːrɡər/</td></tr>
              <tr><td>Ensalada verde</td><td>Green salad</td><td>/ɡriːn ˈsæl.əd/</td></tr>
              <tr><td>Gazpacho</td><td>Gazpacho</td><td>/ɡæzˈpɑːtʃoʊ/</td></tr>
              <tr><td>Caldo</td><td>Broth</td><td>/brɔːθ/</td></tr>
              <tr><td>Marisco</td><td>Shellfish</td><td>/ˈʃɛlfɪʃ/</td></tr>
              <tr><td>Camarón / Gamba</td><td>Shrimp / Prawn</td><td>/ʃrɪmp/ / /prɔn/</td></tr>
              <tr><td>Carne picada</td><td>Minced meat / Ground meat</td><td>/mɪnst miːt/ / /ɡraʊnd miːt/</td></tr>
              <tr><td>Vegetariano</td><td>Vegetarian</td><td>/ˌvɛdʒəˈtɛriən/</td></tr>
              <tr><td>Vegano</td><td>Vegan</td><td>/ˈviːɡən/</td></tr>
              <tr><td>Especias</td><td>Spices</td><td>/ˈspaɪsɪz/</td></tr>
              <tr><td>Salsa</td><td>Sauce</td><td>/sɔːs/</td></tr>
              <tr><td>Aderezo</td><td>Dressing</td><td>/ˈdrɛsɪŋ/</td></tr>
              <tr><td>Postre de chocolate</td><td>Chocolate dessert</td><td>/ˈʧɒklət dɪˈzɜːrt/</td></tr>
              <tr><td>Helado</td><td>Ice cream</td><td>/ˈaɪs kriːm/</td></tr>
              <tr><td>Fruta fresca</td><td>Fresh fruit</td><td>/frɛʃ fruːt/</td></tr>
            </tbody>
          </table>
        </section>
        {[1, 2, 3, 4, 5].map(num => (
          <section ref={sections[`modulo${num}`]} key={num} className="mb-10">
            <h2 className="text-xl font-semibold">🟢 Módulo {num}: {modulos[num].titulo}</h2>

            <img src={moduloImages[num]} alt={`Módulo ${num}`} className="w-64 my-3" />

            <p><strong>Importancia:</strong> {modulos[num].importancia}</p>
            <p><strong>Opciones y frases útiles:</strong></p>
            <ul className="list-disc ml-6">
              {modulos[num].frases.map((frase, idx) => (
                <li key={idx}>
                  <span className="block"><strong>ES:</strong> {frase.es}</span><br />
                  <span className="block"><strong>   EN:</strong> {frase.en}</span>
                  <button onClick={() => speakText(frase.en)} className="btn-audio">🔊</button>
                </li>

              ))}
            </ul>


            <p className="mt-2"><strong>Ejemplo de conversación:</strong></p>
            <blockquote className="border-l-4 border-orange-300 pl-4 italic">
              {num === 1 && "Hello! Welcome to our restaurant. My name is Anna. May I take your order?"}
              {num === 2 && "Yes, I’ll have the grilled chicken and a glass of water, please."}
              {num === 3 && "May I recommend the grilled salmon? It’s our most popular dish."}
              {num === 4 && "What’s in the Caesar salad? – It contains lettuce, croutons, parmesan, and dressing."}
              {num === 5 && "Would you like to pay with card or cash? – I’ll pay with card. Thank you!"}
            </blockquote>
            <button className="mt-2 underline text-blue-600" onClick={() => speakText([
              'Hello! Welcome to our restaurant. My name is Anna. May I take your order?',
              'Yes, I’ll have the grilled chicken and a glass of water, please.',
              'May I recommend the grilled salmon? It’s our most popular dish.',
              'What’s in the Caesar salad? It contains lettuce, croutons, parmesan, and dressing.',
              'Would you like to pay with card or cash? I’ll pay with card. Thank you!'][num - 1])}>
              🔊 Reproducir conversación
            </button>
          </section>
        ))}

        <section ref={sections.tips} className="mb-10">
          <h2 className="text-xl font-semibold">🟢 Tips / Consejos</h2>
          <img src={tips} alt="Tips" className="w-48 my-3" />
          <ul className="list-disc ml-6 space-y-2">
            {/* Cortesía y respeto */}
            <li>Utiliza "Sir" y "Madam" para mostrar respeto.</li>
            <li>Usa siempre expresiones de cortesía como <strong>"Please"</strong>, <strong>"Thank you"</strong> o <strong>"You're welcome"</strong>.</li>
            <li>Pregunta si todo está bien: <em>"Is everything fine?"</em></li>

            {/* Comunicación y atención */}
            <li>Habla despacio y con claridad, pero de forma natural.</li>
            <li>Si no entiendes algo, puedes decir: <em>"I'm sorry, I didn't understand"</em> o <em>"Could you repeat that, please?"</em></li>
            <li>Repite la orden para confirmar: <em>"So, just to confirm, you would like the chicken with rice?"</em></li>
            <li>Evita decir “No sé”; mejor usa: <em>"Let me check that for you"</em>.</li>

            {/* Servicio y profesionalismo */}
            <li>Conoce bien los ingredientes de los platos del menú.</li>
            <li>Escucha con atención antes de responder.</li>
            <li>Sonríe al hablar: transmite amabilidad incluso si no dominas el idioma.</li>
            <li>Utiliza gestos (con respeto) para apoyar lo que dices si es necesario.</li>

            {/* Manejo de situaciones */}
            <li>Si hay un retraso, puedes decir: <em>"We had a small delay, thank you for your patience"</em>.</li>
            <li>Si necesitas ayuda, di: <em>"Let me ask the manager"</em> o <em>"Let me check with the kitchen"</em>.</li>
            <li>Ante un error, sé amable: <em>"I’ll take care of this right away"</em>.</li>

            {/* Cultura y práctica */}
            <li>Evita hablar de religión, política o temas personales con los clientes.</li>
            <li>Algunos clientes extranjeros suelen dejar propina; agradécelo con: <em>"Thank you very much!"</em></li>
            <li>Practica escuchando inglés de restaurantes en YouTube o películas.</li>
            <li>Graba tu voz y escucha cómo suenas al hablar en inglés para mejorar tu pronunciación.</li>
          </ul>
        </section>
      </div>
    </>

  );
}
