"use client";

import { useEffect, useRef, useState } from "react";

type MessageRole = "assistant" | "user";

interface ChatMessage {
  id: number;
  role: MessageRole;
  text: string;
}

/** Opcións guiadas do asistente — respostas predefinidas, sen API */
const GUIDED_OPTIONS = [
  {
    label: "Mellorar o meu CV",
    response:
      "Para mellorar o teu CV, comeza por adaptalo a cada oferta: destaca competencias relevantes, usa verbos de acción e mantén un formato claro dunha ou dúas páxinas. Revisa a ortografía e inclúe datos de contacto actualizados. Se queres, podemos revisar a estrutura xunto nunha sesión de orientación.",
  },
  {
    label: "Preparar unha entrevista",
    response:
      "A preparación dunha entrevista inclúe investigar a empresa, practicar respostas a preguntas frecuentes (fortalezas, experiencia, motivación) e preparar exemplos concretos do teu percorrido. Veste axeitadamente, chega con tempo e prepara dúas ou tres preguntas para o entrevistador. A confianza créase coa práctica.",
  },
  {
    label: "Buscar emprego",
    response:
      "Para buscar emprego de forma efectiva, define o teu perfil e sector obxectivo, actualiza LinkedIn e portais como InfoJobs ou EmpregoGal, e activa a túa rede de contactos. Envía candidaturas personalizadas e fai seguimento. A constancia e a adaptación da candidatura marcan a diferenza.",
  },
  {
    label: "Emprender",
    response:
      "Se queres emprender, comeza por validar a túa idea: identifica o problema que resolves, analiza a competencia e define un modelo de negocio inicial. Informate sobre trámites (autónomo, sociedade), busca axudas para emprendedores en Galicia e elabora un plan financeiro básico. O primeiro paso é o máis importante.",
  },
  {
    label: "Traballar en Europa",
    response:
      "Para traballar en Europa, consulta o portal EURES para ofertas e información por país, prepara un CV no formato Europass e valora certificacións de idiomas (inglés, alemán ou francés segundo o destino). Infórmate sobre recoñecemento de titulacións e requisitos de visado ou permiso de traballo no país elixido.",
  },
] as const;

const WELCOME_MESSAGE =
  "Ola! Son o asistente de Tesoneira Asesoría. Escolle unha opción para recibir orientación sobre o teu camiño profesional:";

let messageIdCounter = 0;

function nextMessageId(): number {
  messageIdCounter += 1;
  return messageIdCounter;
}

interface GuidedBotProps {
  /** Se true, mostra as opcións ao montar o compoñente */
  autoStart?: boolean;
}

/**
 * Bot guiado gratuito — chat simulado con respostas predefinidas.
 * Totalmente local, sen backend nin APIs de pago.
 */
export default function GuidedBot({ autoStart = false }: GuidedBotProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [showOptions, setShowOptions] = useState(false);
  const [started, setStarted] = useState(autoStart);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, showOptions]);

  useEffect(() => {
    if (autoStart && messages.length === 0) {
      setMessages([{ id: nextMessageId(), role: "assistant", text: WELCOME_MESSAGE }]);
      setShowOptions(true);
      setStarted(true);
    }
  }, [autoStart, messages.length]);

  const handleStart = () => {
    if (started) return;
    setStarted(true);
    setMessages([{ id: nextMessageId(), role: "assistant", text: WELCOME_MESSAGE }]);
    setShowOptions(true);
  };

  const handleOptionSelect = (label: string, response: string) => {
    setShowOptions(false);
    setMessages((prev) => [
      ...prev,
      { id: nextMessageId(), role: "user", text: label },
      { id: nextMessageId(), role: "assistant", text: response },
    ]);
    setTimeout(() => setShowOptions(true), 600);
  };

  const handleReset = () => {
    setMessages([{ id: nextMessageId(), role: "assistant", text: WELCOME_MESSAGE }]);
    setShowOptions(true);
    setStarted(true);
  };

  return (
    <div className="flex h-full min-h-[320px] flex-col">
      {/* Cabeceira do chat */}
      <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-white">
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
            />
          </svg>
        </div>
        <div>
          <p className="text-sm font-semibold text-primary">Asistente Tesoneira</p>
          <p className="text-xs text-accent">En liña · Orientación guiada</p>
        </div>
      </div>

      {/* Área de mensaxes */}
      <div className="mt-4 flex-1 space-y-4 overflow-y-auto pr-1" style={{ maxHeight: "360px" }}>
        {!started ? (
          <div className="flex h-full flex-col items-center justify-center py-8 text-center">
            <p className="text-sm text-gray-500">
              Preme o botón para comezar a conversa co asistente.
            </p>
          </div>
        ) : (
          <>
            {messages.map((msg) => (
              <div
                key={msg.id}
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

            {showOptions && (
              <div className="flex flex-wrap gap-2 pt-2">
                {GUIDED_OPTIONS.map((option) => (
                  <button
                    key={option.label}
                    type="button"
                    onClick={() => handleOptionSelect(option.label, option.response)}
                    className="rounded-full border border-accent/30 bg-accent-soft px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:border-accent hover:bg-accent/10"
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            )}

            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      {/* Pe de chat */}
      <div className="mt-4 border-t border-gray-100 pt-4">
        {!started ? (
          <button type="button" onClick={handleStart} className="btn-accent w-full text-sm">
            Iniciar conversa
          </button>
        ) : (
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs text-gray-400">
              Simulación académica · Sen almacenamento de datos
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="shrink-0 text-xs font-semibold text-accent hover:text-accent-light"
            >
              Reiniciar
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
