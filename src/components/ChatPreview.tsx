"use client";

import { useState } from "react";

/** Mensaxes simuladas do chatbot */
const simulatedMessages = [
  {
    role: "user" as const,
    text: "Como podo mellorar o meu currículo?",
  },
  {
    role: "assistant" as const,
    text: "Podemos revisar a estrutura, destacar competencias e adaptalo á oferta que che interesa.",
  },
];

/**
 * Vista previa do asistente Tesoneira (chatbot simulado).
 * Preparado para futura integración con API — sen conexión real.
 */
export default function ChatPreview() {
  const [chatOpen, setChatOpen] = useState(false);

  const handleOpenChat = () => {
    setChatOpen(true);
    // Futuro: aquí conectaríase co endpoint da API do chatbot
    // Exemplo: await fetch('/api/chat', { method: 'POST', body: ... })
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

              <button
                type="button"
                onClick={handleOpenChat}
                className="btn-accent mt-8"
              >
                Falar co asistente
              </button>

              {chatOpen && (
                <p className="mt-4 text-sm text-accent-light">
                  ✓ Asistente activado (modo simulación académica)
                </p>
              )}
            </div>

            {/* Caixa de chat simulada */}
            <div className="bg-white/5 p-6 sm:p-8 lg:p-10">
              <div className="rounded-2xl bg-white p-5 shadow-card sm:p-6">
                {/* Cabeceira do chat */}
                <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-white">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-primary">Asistente Tesoneira</p>
                    <p className="text-xs text-accent">En liña · Modo demostración</p>
                  </div>
                </div>

                {/* Mensaxes */}
                <div className="mt-4 space-y-4">
                  {simulatedMessages.map((msg, index) => (
                    <div
                      key={index}
                      className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${
                          msg.role === "user"
                            ? "rounded-br-md bg-primary text-white"
                            : "rounded-bl-md bg-surface-muted text-gray-700"
                        }`}
                      >
                        <span className="mb-1 block text-xs font-semibold opacity-70">
                          {msg.role === "user" ? "Ti" : "Asistente"}
                        </span>
                        {msg.text}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Input simulado */}
                <div className="mt-4 flex gap-2 border-t border-gray-100 pt-4">
                  <input
                    type="text"
                    placeholder="Escribe a túa pregunta..."
                    disabled
                    className="flex-1 rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-400"
                    aria-label="Campo de mensaxe (simulado)"
                  />
                  <button
                    type="button"
                    disabled
                    className="rounded-xl bg-gray-200 px-4 py-2.5 text-gray-400"
                    aria-label="Enviar mensaxe (simulado)"
                  >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
