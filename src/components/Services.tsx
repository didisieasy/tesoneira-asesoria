/** Datos dos servizos ofrecidos pola asesoría ficticia */
const services = [
  {
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
      </svg>
    ),
    title: "Orientación laboral personalizada",
    description:
      "Axuda para definir obxectivos profesionais, analizar competencias e crear unha folla de ruta.",
  },
  {
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    title: "Mellora do currículo e carta de presentación",
    description:
      "Revisión e creación de CV adaptado a ofertas reais de emprego.",
  },
  {
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
      </svg>
    ),
    title: "Preparación de entrevistas",
    description:
      "Simulación de entrevistas, consellos e mellora da comunicación profesional.",
  },
  {
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
    title: "Busca activa de emprego",
    description:
      "Uso de portais como LinkedIn, InfoJobs, EURES e servizos públicos de emprego.",
  },
  {
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Autoemprego e emprendemento",
    description:
      "Apoio básico para transformar unha idea nun pequeno proxecto viable.",
  },
  {
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824 2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
      </svg>
    ),
    title: "Empregabilidade para alumnado",
    description:
      "Recursos e acompañamento para estudantes de FP que queren incorporarse ao mercado laboral.",
  },
];

/**
 * Sección de servizos con cards informativas.
 */
export default function Services() {
  return (
    <section id="servizos" className="bg-surface py-16 sm:py-20 lg:py-24">
      <div className="section-container">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-accent">
            Que ofrecemos
          </span>
          <h2 className="section-title mt-2">Os nosos servizos</h2>
          <p className="section-subtitle mx-auto">
            Acompañamento integral para cada etapa do teu percorrido profesional, desde a
            orientación inicial ata o emprendemento.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article key={service.title} className="card-base group">
              <div className="mb-4 inline-flex rounded-xl bg-accent-soft p-3 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                {service.icon}
              </div>
              <h3 className="text-lg font-semibold text-primary">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
