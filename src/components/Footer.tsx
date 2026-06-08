/** Enlaces rápidos do footer */
const quickLinks = [
  { href: "#inicio", label: "Inicio" },
  { href: "#servizos", label: "Servizos" },
  { href: "#empregabilidade", label: "Empregabilidade" },
  { href: "#recursos", label: "Recursos" },
  { href: "#contacto", label: "Contacto" },
];

const legalLinks = [
  { href: "#aviso-academico", label: "Aviso legal" },
  { href: "#aviso-academico", label: "Política de privacidade" },
  { href: "#contacto", label: "Contacto" },
];

/**
 * Pe de páxina con enlaces, aviso académico e información da asesoría ficticia.
 */
export default function Footer() {
  return (
    <footer className="bg-primary-dark text-white">
      <div className="section-container py-12 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Marca */}
          <div className="lg:col-span-1">
            <h3 className="text-lg font-bold">Tesoneira Asesoría</h3>
            <p className="mt-2 text-sm text-white/70">
              Orientación e empregabilidade en Vimianzo
            </p>
            <p className="mt-4 text-sm text-white/60">
              contacto@tesoneiraasesoria.gal
            </p>
          </div>

          {/* Enlaces rápidos */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-accent-light">
              Enlaces rápidos
            </h4>
            <ul className="mt-4 space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href + link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-accent-light">
              Información legal
            </h4>
            <ul className="mt-4 space-y-2">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Localización */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-accent-light">
              Onde estamos
            </h4>
            <p className="mt-4 text-sm text-white/70">
              Vimianzo, Galicia
              <br />
              Costa da Morte
              <br />
              Atención online
            </p>
          </div>
        </div>

        {/* Aviso obrigatorio */}
        <div className="mt-10 border-t border-white/10 pt-8">
          <p className="text-center text-xs leading-relaxed text-white/50 sm:text-sm">
            Proxecto académico desenvolvido para un TFM. Esta web é unha simulación e non
            representa unha asesoría real.
          </p>
          <p className="mt-2 text-center text-xs text-white/40">
            © {new Date().getFullYear()} Tesoneira Asesoría · Proxecto académico
          </p>
        </div>
      </div>
    </footer>
  );
}
