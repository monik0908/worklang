import React from 'react';
import logo from '../assets/logo.png'; // Ajusta la ruta si es necesario
import './QuienesSomos.css';

export default function QuienesSomos() {
  return (
    <div className="quienes-container">
      <header className="quienes-header">
        <img src={logo} alt="Logo WorkLang" className="quienes-logo" />
        <h1>Quiénes Somos</h1>
      </header>

      <section className="quienes-section">
        <h2>WorkLang</h2>
        <p>
          WorkLang es una plataforma web para la enseñanza del idioma inglés con enfoque en vocabulario estrictamente laboral de un sector predeterminado,
          ofreciendo el lenguaje necesario o básico para que un demandante de empleo pueda obtener de forma fácil y divertida las frases y vocabulario que le permitan acceder a una oferta laboral.
        </p>
      </section>

      <section className="quienes-section">
        <h2>Historia de la empresa</h2>
        <p>
          La creación de esta plataforma web nació en 2024 como idea de negocio dentro del curso de Empresa e iniciativa emprendedora de la formación Técnica Superior de Desarrollo de Aplicaciones Web,
          igualmente tomando presente la ciudad de Málaga como referente económico y de demanda laboral. Málaga es una ciudad que tiene como principal fuente de ingresos el turismo,
          por ende el sector de servicios, principalmente hostelería, genera una gran demanda laboral donde uno de sus principales requisitos es conocer una lengua extranjera como el inglés,
          permitiendo acceder a las ofertas con el conocimiento del lenguaje básico para el trabajo requerido, como lo podría ser el servicio de camareros.
          De ahí hemos desarrollado este módulo inicial y con el que se planea mejorar y desarrollar nuevos módulos que sean de gran utilidad para obtener una oferta laboral.
        </p>
      </section>

      <section className="quienes-section">
        <h2>Misión</h2>
        <p>Facilitar el aprendizaje de idiomas para potenciar las oportunidades laborales en un mundo globalizado.</p>

        <h2>Visión</h2>
        <p>Ser la plataforma líder en aprendizaje de idiomas en diferentes áreas profesionales, empoderando a las personas para alcanzar sus metas en un entorno laboral internacional.</p>
      </section>

      <section className="quienes-section">
        <h2>Propuesta única de valor</h2>
        <p>
          En el mercado actualmente existen un sin número de aplicaciones para enseñanza de idiomas con diferentes características o propiedades para distinguirse ante la competencia,
          ya sea por precio, calidad, fácil manejo, mayor o menor contenido, etc. Como experiencia personal he usado muchas de esas aplicaciones intentando mejorar mi nivel de inglés,
          pero el avance o el beneficio que he encontrado en ellas es muy similar o casi nulo.
          Debido a esto, mi propuesta de negocio plantea darle a mi software un enfoque en vocabulario estrictamente laboral de un sector predeterminado.
          Inicialmente se desarrollará el programa con el lenguaje necesario o básico para que un demandante de empleo a camarero pueda obtener de forma fácil y divertida
          las frases y vocabulario que le permitan acceder a una oferta laboral.
        </p>
        <p>
          Además, se conoce que demandantes de empleo dentro de la ciudad hay muchos y que las ofertas laborales en este sector igualmente son altas.
          Sé que esta aplicación será de gran utilidad para muchas personas, especialmente aquellos latinoamericanos que les es difícil acceder a una institución de enseñanza privada,
          y además vienen con un nivel educativo más bajo que el de Europa, donde el aprendizaje de un idioma extranjero es casi inexistente o de mala calidad.
        </p>
      </section>

      <section className="quienes-section">
        <h2>Contacto</h2>
        <p>
          Te invitamos a que aproveches la oportunidad de aprender un poco de inglés para que tengas más oportunidades en el mundo laboral.
          Cualquier duda o sugerencia estaremos atentos a escucharte y mejorar para ti,
          comunícate con nosotros a través de <a href="mailto:worklang2025@gmail.com">worklang2025@gmail.com</a>.
        </p>
      </section>
    </div>
  );
}
