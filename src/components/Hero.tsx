/**
 * Sección hero principal con título, subtítulo, claim e CTAs.
 */
export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-gradient-to-br from-primary via-primary-dark to-primary pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-28"
    >
      {/* Decoración de fondo — ondas suaves */}
      <div className="pointer-events-none absolute inset-0 opacity-10">
        <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-accent" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-accent-light" />
      </div>

      <div className="section-container relative">
        {/* Claim visible */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 backdrop-blur-sm">
          <span className="h-2 w-2 rounded-full bg-accent-light" />
          <span className="text-sm font-medium text-white/90">
            Orientación e empregabilidade en Vimianzo
          </span>
        </div>

        <div className="max-w-3xl">
          <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl xl:text-6xl">
            Constrúe o teu futuro profesional con confianza
          </h1>

          <p className="mt-6 text-base leading-relaxed text-white/85 sm:text-lg lg:text-xl">
            Orientación laboral, empregabilidade, formación e asesoramento personalizado para
            alumnado, persoas desempregadas, traballadores/as e emprendedores/as de Vimianzo e da
            Costa da Morte.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <a href="#contacto" className="btn-accent text-center">
              Comezar agora
            </a>
            <a
              href="#servizos"
              className="inline-flex items-center justify-center rounded-xl border-2 border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:bg-white hover:text-primary"
            >
              Ver servizos
            </a>
          </div>
        </div>

        {/* Tarxetas informativas rápidas */}
        <div className="mt-12 grid gap-4 sm:grid-cols-3 lg:mt-16">
          {[
            { icon: "🎯", text: "Orientación personalizada" },
            { icon: "📋", text: "CV e entrevistas" },
            { icon: "🚀", text: "Emprendemento local" },
          ].map((item) => (
            <div
              key={item.text}
              className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-sm"
            >
              <span className="text-xl" aria-hidden="true">
                {item.icon}
              </span>
              <span className="text-sm font-medium text-white/90">{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
