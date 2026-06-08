"use client";

import { useState } from "react";

/** Recursos gratuítos dispoñibles (simulados) */
const resources = [
  {
    title: "Guía para facer un bo CV",
    description: "Consellos prácticos para estruturar e redactar un currículo efectivo.",
    type: "Guía",
  },
  {
    title: "Checklist para preparar unha entrevista",
    description: "Lista de verificación para chegar preparado/a á túa próxima entrevista.",
    type: "Checklist",
  },
  {
    title: "Portais de emprego recomendados",
    description: "Selección de webs e plataformas útiles para a busca de emprego en Galicia.",
    type: "Directorio",
  },
  {
    title: "Recursos para buscar traballo en Europa",
    description: "Información sobre EURES, mobilidade e oportunidades laborais na UE.",
    type: "Guía",
  },
  {
    title: "Primeiros pasos para emprender",
    description: "Orientación básica para dar os primeiros pasos no teu proxecto empresarial.",
    type: "Guía",
  },
];

/**
 * Sección de recursos gratuítos con botóns simulados.
 */
export default function Resources() {
  const [activeResource, setActiveResource] = useState<string | null>(null);

  const handleViewResource = (title: string) => {
    setActiveResource(title);
    // Simulación: mostrar feedback visual sen descargar ficheiros reais
    setTimeout(() => setActiveResource(null), 2500);
  };

  return (
    <section id="recursos" className="bg-surface py-16 sm:py-20 lg:py-24">
      <div className="section-container">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-accent">
            Recursos gratuítos
          </span>
          <h2 className="section-title mt-2">Material de apoio</h2>
          <p className="section-subtitle mx-auto">
            Ferramentas e guías para avanzar de forma autónoma no teu proceso de busca de emprego
            ou emprendemento.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {resources.map((resource) => (
            <article key={resource.title} className="card-base flex flex-col">
              <span className="inline-flex w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                {resource.type}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-primary">{resource.title}</h3>
              <p className="mt-2 flex-grow text-sm text-gray-600">{resource.description}</p>

              <button
                type="button"
                onClick={() => handleViewResource(resource.title)}
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-accent-light"
              >
                {activeResource === resource.title ? (
                  <>
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Recurso simulado
                  </>
                ) : (
                  <>
                    Ver recurso
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </>
                )}
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
