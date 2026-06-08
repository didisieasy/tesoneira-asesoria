/** Bloques visuais da sección de empregabilidade */
const blocks = [
  {
    icon: "💼",
    title: "Competencias profesionais",
    description: "Identifica e potencia as túas habilidades máis valoradas no mercado laboral.",
  },
  {
    icon: "💻",
    title: "Competencia dixital",
    description: "Ferramentas e recursos para adaptarte á transformación dixital do traballo.",
  },
  {
    icon: "⚖️",
    title: "Igualdade de oportunidades",
    description: "Acceso equitativo á orientación e á formación para todas as persoas.",
  },
  {
    icon: "📚",
    title: "Aprendizaxe permanente",
    description: "Formación continua para manterte actualizado/a ao longo da túa carreira.",
  },
  {
    icon: "🌍",
    title: "Mobilidade laboral na UE",
    description: "Información sobre oportunidades de traballo e mobilidade en Europa.",
  },
];

/**
 * Sección sobre empregabilidade con texto principal e bloques visuais.
 */
export default function Employability() {
  return (
    <section id="empregabilidade" className="py-16 sm:py-20 lg:py-24">
      <div className="section-container">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Texto principal */}
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-accent">
              Empregabilidade
            </span>
            <h2 className="section-title mt-2">Máis que buscar traballo</h2>
            <p className="mt-6 text-base leading-relaxed text-gray-600 sm:text-lg">
              A empregabilidade non é só atopar traballo. É coñecer as túas fortalezas, mellorar
              as túas competencias, adaptarte aos cambios do mercado laboral e saber comunicar o
              teu valor profesional.
            </p>

            <div className="mt-8 rounded-2xl border border-accent/20 bg-accent-soft p-6">
              <p className="text-sm font-medium text-primary">
                En Vimianzo e na Costa da Morte, traballamos para conectar o talento local coas
                oportunidades do presente e do futuro.
              </p>
            </div>
          </div>

          {/* Bloques visuais */}
          <div className="grid gap-4 sm:grid-cols-2">
            {blocks.map((block, index) => (
              <div
                key={block.title}
                className={`card-base ${index === blocks.length - 1 && blocks.length % 2 !== 0 ? "sm:col-span-2 lg:col-span-1" : ""}`}
              >
                <span className="text-2xl" aria-hidden="true">
                  {block.icon}
                </span>
                <h3 className="mt-3 font-semibold text-primary">{block.title}</h3>
                <p className="mt-1 text-sm text-gray-600">{block.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
