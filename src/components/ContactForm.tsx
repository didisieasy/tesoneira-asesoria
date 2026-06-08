"use client";

import { FormEvent, useState } from "react";

/** Opcións do select de motivo da consulta */
const motivos = [
  "Orientación laboral",
  "Mellora de CV",
  "Preparación de entrevista",
  "Busca de emprego",
  "Emprendemento",
  "Outro",
];

/**
 * Formulario de contacto simulado — non envía datos reais.
 */
export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Simulación: non hai envío real de datos
    setSubmitted(true);
  };

  return (
    <section id="contacto" className="bg-surface py-16 sm:py-20 lg:py-24">
      <div className="section-container">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Información de contacto */}
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-accent">
              Contacto
            </span>
            <h2 className="section-title mt-2">Solicita o teu asesoramento</h2>
            <p className="section-subtitle">
              Estamos aquí para axudarche no teu camiño profesional. Enche o formulario e
              contactaremos contigo.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-accent-soft p-2 text-accent">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-primary">Email</p>
                  <p className="text-sm text-gray-600">contacto@tesoneiraasesoria.gal</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-accent-soft p-2 text-accent">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-primary">Ubicación</p>
                  <p className="text-sm text-gray-600">Vimianzo, Galicia</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-accent-soft p-2 text-accent">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-primary">Modalidade</p>
                  <p className="text-sm text-gray-600">Atención online</p>
                </div>
              </div>
            </div>
          </div>

          {/* Formulario */}
          <div className="card-base">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent-soft text-accent">
                  <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-primary">Consulta simulada enviada</h3>
                <p className="mt-2 text-sm text-gray-600">
                  Grazas pola túa mensaxe. Este formulario é parte dunha simulación académica e
                  non envía datos reais.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-sm font-semibold text-accent hover:text-accent-light"
                >
                  Enviar outra consulta
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="nome" className="block text-sm font-medium text-primary">
                    Nome
                  </label>
                  <input
                    type="text"
                    id="nome"
                    name="nome"
                    required
                    className="mt-1.5 w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                    placeholder="O teu nome completo"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-primary">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="mt-1.5 w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                    placeholder="o.teu@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="motivo" className="block text-sm font-medium text-primary">
                    Motivo da consulta
                  </label>
                  <select
                    id="motivo"
                    name="motivo"
                    required
                    className="mt-1.5 w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Selecciona un motivo
                    </option>
                    {motivos.map((motivo) => (
                      <option key={motivo} value={motivo}>
                        {motivo}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="mensaxe" className="block text-sm font-medium text-primary">
                    Mensaxe
                  </label>
                  <textarea
                    id="mensaxe"
                    name="mensaxe"
                    required
                    rows={4}
                    className="mt-1.5 w-full resize-none rounded-xl border border-gray-200 px-4 py-2.5 text-sm transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                    placeholder="Contanos en que podemos axudarche..."
                  />
                </div>

                <p className="text-xs text-gray-500">
                  Este formulario forma parte dunha simulación académica e non envía datos reais.
                </p>

                <button type="submit" className="btn-primary w-full">
                  Enviar consulta
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
