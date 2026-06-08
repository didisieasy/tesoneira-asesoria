"use client";

import { useRef } from "react";
import GuidedBot from "@/components/GuidedBot";

/**
 * Sección do asistente Tesoneira con bot guiado integrado.
 * Chat simulado, totalmente local e gratuíto — sen backend.
 */
export default function ChatPreview() {
  const chatRef = useRef<HTMLDivElement>(null);

  const handleOpenChat = () => {
    chatRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section id="asistente" className="py-16 sm:py-20 lg:py-24">
      <div className="section-container">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-primary-dark shadow-soft">
          <div className="grid lg:grid-cols-2">
            {/* Texto informativo */}
            <div className="p-8 sm:p-10 lg:p-12">
              <span className="text-sm font-semibold uppercase tracking-wider text-accent-light">
                Asistente virtual
              </span>
              <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                Asistente Tesoneira
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/80">
                Tes dúbidas sobre o teu CV, unha entrevista ou unha oferta de emprego? O noso
                asistente pode orientarte no primeiro paso.
              </p>

              <button type="button" onClick={handleOpenChat} className="btn-accent mt-8">
                Falar co asistente
              </button>

              <p className="mt-4 text-sm text-white/60">
                Orientación guiada · Simulación académica · Sen custo
              </p>
            </div>

            {/* Bot guiado integrado */}
            <div ref={chatRef} className="bg-white/5 p-6 sm:p-8 lg:p-10">
              <div className="rounded-2xl bg-white p-5 shadow-card sm:p-6">
                <GuidedBot />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
