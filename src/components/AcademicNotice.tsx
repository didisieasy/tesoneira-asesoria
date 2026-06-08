/**
 * Aviso académico informativo sobre a natureza ficticia do proxecto.
 */
export default function AcademicNotice() {
  return (
    <section id="aviso-academico" className="border-t border-gray-100 py-12 sm:py-16">
      <div className="section-container">
        <div className="mx-auto max-w-4xl rounded-2xl border border-amber-200 bg-amber-50 p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 rounded-lg bg-amber-100 p-2 text-amber-700">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-amber-900 sm:text-xl">
                Aviso académico
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-amber-800 sm:text-base">
                Tesoneira Asesoría é unha proposta ficticia creada con fins educativos no marco
                dun Traballo Fin de Máster. O seu obxectivo é mostrar unha posible solución
                dixital para traballar a orientación laboral, a empregabilidade e o asesoramento
                profesional.
              </p>
              <p className="mt-3 text-sm text-amber-700">
                Ningún servizo, formulario ou asistente desta web está conectado a sistemas
                reais. Todo o contido ten carácter demostrativo.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
